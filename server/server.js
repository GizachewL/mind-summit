// Serves the game and a daily leaderboard. Scores are calculated here, not trusted from the browser.
const http=require("http"),fs=require("fs"),path=require("path"),crypto=require("crypto"),vm=require("vm");

// Use the same puzzle generator as the game, so there is only one copy of it.
const WEB=path.join(__dirname,"..","www");
const page=fs.readFileSync(path.join(WEB,"index.html"),"utf8");
const engine=page.slice(page.indexOf("function rng("),page.indexOf("let online=false"));
const {rng,makeQ}=vm.runInNewContext(engine+";({rng,makeQ})");

const FILES={"/":["index.html","text/html"],"/index.html":["index.html","text/html"],"/sw.js":["sw.js","text/javascript"],"/aptitude.js":["aptitude.js","text/javascript"],
 "/manifest.webmanifest":["manifest.webmanifest","application/manifest+json"],"/icon-192.png":["icon-192.png","image/png"],"/icon-512.png":["icon-512.png","image/png"]};

async function openStore(){
 if(process.env.MONGODB_URI){
  const {MongoClient}=require("mongodb");const client=new MongoClient(process.env.MONGODB_URI);await client.connect();
  const c=client.db("mindsummit").collection("scores");await c.createIndex({date:1,level:1,score:-1});
  return{has:async id=>!!await c.findOne({_id:id}),
   add:async doc=>{try{await c.insertOne(doc)}catch(e){if(e.code!==11000)throw e}},
   top:(date,level)=>c.find({date,level}).sort({score:-1,at:1}).limit(20).toArray()};
 }
 if(!process.env.ALLOW_MEMORY)throw new Error("Set MONGODB_URI (or ALLOW_MEMORY=1 for local testing only)");
 const m=new Map();
 return{has:async id=>m.has(id),add:async d=>{if(!m.has(d._id))m.set(d._id,d)},
  top:async(date,level)=>[...m.values()].filter(d=>d.date===date&&d.level===level).sort((a,b)=>b.score-a.score||a.at-b.at).slice(0,20)};
}

// Names are generated, so nobody can post a real name or an offensive one.
const A=["Swift","Bright","Calm","Bold","Clever","Kind","Quick","Wise"],B=["Lion","Eagle","Ibex","Fox","Dolphin","Falcon","Gazelle","Owl"];
const nameOf=p=>{const h=crypto.createHash("sha256").update(p).digest();return`${A[h[0]%8]} ${B[h[1]%8]} ${h.readUInt16BE(2)%9000+1000}`};
const today=()=>new Date(Date.now()+3*3600e3).toISOString().slice(0,10); // the day changes at midnight, East Africa Time
const secret=process.env.SEED_SECRET||crypto.createHash("sha256").update("seed:"+(process.env.MONGODB_URI||"local")).digest("hex");
const sessions=new Map(),hits=new Map();
setInterval(()=>{hits.clear();for(const[k,v]of sessions)if(Date.now()-v.at>1800e3)sessions.delete(k)},60e3).unref();

function mark(s,log){
 const r=rng(s.seed);let score=0,ok=0,streak=0;
 for(let i=0;i<10;i++){
  const q=makeQ(r,i,s.level),x=log[i]||{},ms=Math.min(20000,Math.max(500,Number(x.ms)||20000));
  const right=q.kind==="mem"?Array.isArray(x.cells)&&x.cells.length===q.cells.length&&q.cells.every(c=>x.cells.includes(c)):x.a===q.a;
  if(right&&ms<20000){streak++;ok++;score+=Math.round((100+100*(1-ms/20000)+10*Math.min(streak-1,5))*(1+s.level*.5))}else streak=0;
 }
 return{score,ok};
}
const validPlayer=p=>typeof p==="string"&&/^[0-9a-f]{32}$/.test(p);
const validLevel=l=>l===0||l===1||l===2;

async function main(){
 const store=await openStore();
 http.createServer(async(req,res)=>{
  const send=(code,body,type="application/json")=>{res.writeHead(code,{"Content-Type":type,"X-Content-Type-Options":"nosniff"});res.end(type==="application/json"?JSON.stringify(body):body)};
  try{
   const url=new URL(req.url,"http://x");
   if(req.method==="GET"&&FILES[url.pathname]){const[f,type]=FILES[url.pathname];return send(200,fs.readFileSync(path.join(WEB,f)),type)}
   if(url.pathname==="/api/health")return send(200,{ok:true});
   // The last address is the one added by the host's proxy.
   const ip=String(req.headers["x-forwarded-for"]||req.socket.remoteAddress).split(",").pop().trim();
   hits.set(ip,(hits.get(ip)||0)+1);if(hits.get(ip)>120)return send(429,{error:"slow down"});
   if(req.method==="GET"&&url.pathname==="/api/top"){
    const level=Number(url.searchParams.get("level")),player=url.searchParams.get("player");
    if(!validLevel(level)||!validPlayer(player))return send(400,{error:"bad request"});
    const rows=await store.top(today(),level),id=`${today()}|${level}|${player}`;
    return send(200,{name:nameOf(player),top:rows.map(d=>({name:d.name,score:d.score,me:d._id===id}))});
   }
   if(req.method!=="POST")return send(404,{error:"not found"});
   let raw="";for await(const chunk of req){raw+=chunk;if(raw.length>10000)return send(413,{error:"too large"})}
   let body;try{body=JSON.parse(raw)||{}}catch{return send(400,{error:"bad request"})}
   if(url.pathname==="/api/start"){
    const{level,player}=body;if(!validLevel(level)||!validPlayer(player))return send(400,{error:"bad request"});
    const date=today();if(await store.has(`${date}|${level}|${player}`))return send(200,{played:true});
    if(sessions.size>20000)return send(503,{error:"busy"});
    const seed=crypto.createHmac("sha256",secret).update(`${date}|${level}`).digest("hex").slice(0,12),session=crypto.randomUUID();
    sessions.set(session,{player,level,seed,date,at:Date.now()});return send(200,{session,seed});
   }
   if(url.pathname==="/api/finish"){
    const s=sessions.get(body.session);if(!s||!Array.isArray(body.log))return send(400,{error:"unknown game"});
    sessions.delete(body.session);
    // The claimed answer times cannot add up to more than the time the game really took.
    const claimed=body.log.slice(0,10).reduce((n,x)=>n+(Number(x?.ms)||0),0),elapsed=Date.now()-s.at;
    if(claimed>elapsed+3000||elapsed<8000)return send(400,{error:"timing"});
    const result=mark(s,body.log);
    await store.add({_id:`${s.date}|${s.level}|${s.player}`,date:s.date,level:s.level,name:nameOf(s.player),at:Date.now(),...result});
    return send(200,result);
   }
   send(404,{error:"not found"});
  }catch(e){console.error(e);if(!res.headersSent)send(500,{error:"server error"})}
 }).listen(process.env.PORT||3000,()=>console.log("Mind Summit is running"));
}
main().catch(e=>{console.error(e.message);process.exit(1)});
