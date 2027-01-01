// Aptitude test: 28 multiple-choice puzzles in seven areas, getting harder within each area.
const AT={
en:{title:"Aptitude & IQ Practice",titleD:"28 puzzles in seven areas, about 12 minutes",intro:"You have 45 seconds for each puzzle. Work alone, without a calculator.",note:"This is a practice score made for learning and fun. It is NOT a real IQ: this test has not been compared with large groups of people. Only a qualified professional can measure IQ.",est:"IQ-style practice score",
cat:{ser:"Number series",num:"Number reasoning",log:"Logic",mat:"Visual patterns",spa:"Shape rotation",ver:"Word relations",mem:"Memory"},
qser:"What comes next?",qnum:"Find the missing number",qavg:"What is the average?",tall:"{0} is taller than {1}.",qtall:"Who is the tallest?",qshort:"Who is the shortest?",qmat:"Which piece completes the grid?",qspa:"Which one is the same shape, only turned (not flipped)?",qver:"Complete the pair",qmem:"Remember these digits",qsame:"Which did you see?",qrev:"Which shows them in reverse order?",
words:[["Bird","fly","Fish","swim","run","sing","sleep"],["Eye","see","Ear","hear","smell","taste","walk"],["Day","sun","Night","moon","rain","tree","road"],["Cow","calf","Sheep","lamb","puppy","chick","kitten"],["Teacher","school","Doctor","hospital","farm","market","river"],["Hand","glove","Foot","shoe","hat","ring","belt"],["Hot","cold","Big","small","tall","heavy","fast"],["Book","read","Song","sing","eat","dig","sew"]]},
am:{title:"የብቃትና የIQ ልምምድ",titleD:"በሰባት ዘርፎች 28 ጥያቄዎች፣ 12 ደቂቃ ያህል",intro:"ለእያንዳንዱ ጥያቄ 45 ሰከንድ አለህ። ያለ ካልኩሌተር ራስህ ሥራ።",note:"ይህ ለመማርና ለመዝናናት የተዘጋጀ የልምምድ ውጤት ነው። እውነተኛ IQ አይደለም፤ ይህ ፈተና ከብዙ ሰዎች ጋር ተነጻጽሮ አልተረጋገጠም። IQ መለካት የሚችለው ብቁ ባለሙያ ብቻ ነው።",est:"IQ-መሰል የልምምድ ውጤት",
cat:{ser:"የቁጥር ቅደም ተከተል",num:"የቁጥር አመክንዮ",log:"ሎጂክ",mat:"የምስል ንድፎች",spa:"የቅርጽ መሽከርከር",ver:"የቃላት ዝምድና",mem:"ትውስታ"},
qser:"ቀጣዩ ምንድነው?",qnum:"የጎደለውን ቁጥር ፈልግ",qavg:"አማካዩ ስንት ነው?",tall:"{0} ከ{1} ይረዝማል።",qtall:"ከሁሉ ረጅሙ ማነው?",qshort:"ከሁሉ አጭሩ ማነው?",qmat:"ሰንጠረዡን የሚያሟላው የትኛው ነው?",qspa:"ሳይገለበጥ በመዞር ብቻ ተመሳሳይ የሚሆነው የትኛው ነው?",qver:"ጥንዱን አሟላ",qmem:"እነዚህን አሃዞች አስታውስ",qsame:"ያየኸው የትኛው ነው?",qrev:"በተቃራኒ ቅደም ተከተል የሚያሳየው የትኛው ነው?",
words:[["ወፍ","መብረር","ዓሣ","መዋኘት","መሮጥ","መዝፈን","መተኛት"],["ዓይን","ማየት","ጆሮ","መስማት","ማሽተት","መቅመስ","መራመድ"],["ቀን","ፀሐይ","ሌሊት","ጨረቃ","ዝናብ","ዛፍ","መንገድ"],["ላም","ጥጃ","በግ","ግልገል","ቡችላ","ጫጩት","ውርንጭላ"],["አስተማሪ","ትምህርት ቤት","ሐኪም","ሆስፒታል","እርሻ","ገበያ","ወንዝ"],["እጅ","ጓንት","እግር","ጫማ","ኮፍያ","ቀለበት","ቀበቶ"],["ሙቅ","ቀዝቃዛ","ትልቅ","ትንሽ","ረጅም","ከባድ","ፈጣን"],["መጽሐፍ","ማንበብ","ዘፈን","መዝፈን","መብላት","መቆፈር","መስፋት"]]},
om:{title:"Shaakala Dandeettii fi IQ",titleD:"Damee torba keessatti gaaffilee 28, daqiiqaa 12 ga'a",intro:"Gaaffii tokkoof sekondii 45 qabda. Kaalkuleetara malee ofii kee hojjedhu.",note:"Kun qabxii shaakalaa barachuu fi bashannanaaf qophaa'e dha. IQ dhugaa MITI: qormaanni kun gareewwan namoota baay'ee wajjin wal bira qabamee hin mirkanoofne. IQ safaruu kan danda'u ogeessa qofa.",est:"Qabxii shaakalaa akka IQ",
cat:{ser:"Tartiiba lakkoofsaa",num:"Sababa lakkoofsaa",log:"Loojikii",mat:"Paaternii fakkii",spa:"Naanna'uu bocaa",ver:"Walitti dhufeenya jechootaa",mem:"Yaadannoo"},
qser:"Itti aanee maaltu dhufa?",qnum:"Lakkoofsa hir'ate barbaadi",qavg:"Giddugalli isaa meeqa?",tall:"{0}n {1} caalaa dheeraa dha.",qtall:"Eenyutu hunda caalaa dheeraa?",qshort:"Eenyutu hunda caalaa gabaabaa?",qmat:"Gabatee kana kan guutu isa kami?",qspa:"Osoo hin garagalin, naanna'uu qofaan kan wal fakkaatu isa kami?",qver:"Cimdii guuti",qmem:"Lakkoofsota kana yaadadhu",qsame:"Isa kam argite?",qrev:"Tartiiba faallaatiin kan agarsiisu isa kami?",
words:[["Simbirroo","balali'uu","Qurxummii","daakuu","fiiguu","sirbuu","rafuu"],["Ija","arguu","Gurra","dhaga'uu","fuunfachuu","dhandhamuu","deemuu"],["Guyyaa","aduu","Halkan","ji'a","rooba","muka","karaa"],["Sa'a","jabbii","Hoolaa","ilmoo hoolaa","buchii saree","lukkuu xiqqoo","ilmoo adurree"],["Barsiisaa","mana barumsaa","Doktara","hospitaala","oyiruu","gabaa","laga"],["Harka","guwaantii","Miila","kophee","kofiyyaa","amartii","sabbata"],["Ho'aa","qabbanaa'aa","Guddaa","xiqqaa","dheeraa","ulfaataa","saffisaa"],["Kitaaba","dubbisuu","Sirba","sirbuu","nyaachuu","qotuu","hodhuu"]]}};

function buildTest(r){
 const n=(a,b)=>a+Math.floor(r()*(b-a+1));
 const mix=a=>{a=[...a];for(let k=a.length-1;k>0;k--){const j=n(0,k);[a[k],a[j]]=[a[j],a[k]]}return a};
 const choose=(right,wrong)=>{const opts=mix([right,...wrong]);return{opts,a:opts.indexOf(right)}};
 const near=a=>{const s=new Set();while(s.size<3){const c=a+(r()<.5?-1:1)*n(1,6);if(c>=0&&c!==a)s.add(c)}return choose(a,[...s])};
 const words=mix([0,1,2,3,4,5,6,7]);
 const names=["Abebe","Chaltu","Dawit","Hana","Lensa","Samuel"];
 const turn=g=>g.map((_,i)=>g[(2-i%3)*3+Math.floor(i/3)]),flip=g=>g.map((_,i)=>g[Math.floor(i/3)*3+2-i%3]);
 const spins=g=>[g,turn(g),turn(turn(g)),turn(turn(turn(g)))];
 const Q=[];
 [0,1,1,2].forEach((d,k)=>{
  let seq;const s=n(1,9),st=n(2,6);
  if(d===0)seq=[0,1,2,3,4].map(i=>s+i*st);
  else if(d===1){let x=s;seq=[x];for(let i=1;i<5;i++)seq.push(x=x*2+(k-1))}
  else seq=[s,40,s+st,37,s+2*st,34,s+3*st];
  const next=seq.pop();Q.push({cat:"ser",d,ask:"qser",big:seq.join(", ")+", ?",...near(next)});

  if(d===0){const x=n(5,20),y=n(5,20);Q.push({cat:"num",d,ask:"qnum",big:`${x} + ? = ${x+y}`,...near(y)})}
  else if(d===1){const x=n(3,12),y=n(3,12),z=n(2,9);Q.push({cat:"num",d,ask:"qnum",big:`${x} × ? + ${z} = ${x*y+z}`,...near(y)})}
  else{const m=n(12,30),g=n(2,9);Q.push({cat:"num",d,ask:"qavg",big:[m-g,m,m+g,m-2,m+2].join(", "),...near(m)})}

  const p=mix(names).slice(0,d===0?3:4),facts=p.slice(1).map((b,i)=>[p[i],b]),short=d>0&&r()<.5;
  const right=short?p.at(-1):p[0];
  Q.push({cat:"log",d,ask:short?"qshort":"qtall",facts:d===2?mix(facts):facts,...choose(right,mix(names.filter(x=>x!==right&&(d===0||p.includes(x)))).slice(0,3))});

  const shapes=mix(["●","■","▲","◆"]),cell=(row,col)=>{const sh=d===0?shapes[row]:shapes[(row+col*(d===2?2:1))%3];return sh.repeat(col+1)};
  const grid=Array.from({length:9},(_,i)=>i===8?"?":cell(Math.floor(i/3),i%3)),ans=cell(2,2),sh=ans[0],other=shapes.filter(x=>x!==sh);
  Q.push({cat:"mat",d,ask:"qmat",grid,...choose(ans,[sh.repeat(2),other[0].repeat(3),other[1].repeat(3)])});

  let g;do{const on=new Set(mix([0,1,2,3,4,5,6,7,8]).slice(0,d===0?3:d===1?4:5));g=Array.from({length:9},(_,i)=>on.has(i)?1:0)}
  while(new Set([...spins(g),...spins(flip(g))].map(x=>x.join(""))).size<8);
  Q.push({cat:"spa",d,ask:"qspa",shape:g,...choose(spins(g)[n(1,3)],mix(spins(flip(g))).slice(0,3))});

  Q.push({cat:"ver",d,ask:"qver",word:words[k]});

  const digits=mix([1,2,3,4,5,6,7,8,9]).slice(0,d===0?4:d===1?6:5),want=d===2?[...digits].reverse():digits;
  const swaps=mix(digits.slice(1).map((_,i)=>i)).slice(0,3).map(i=>{const c=[...want];[c[i],c[i+1]]=[c[i+1],c[i]];return c.join(" ")});
  Q.push({cat:"mem",d,ask:d===2?"qrev":"qsame",digits:digits.join(" "),...choose(want.join(" "),swaps)});
 });
 // word options are stored as positions so they can be shown in any language
 Q.forEach(q=>{if(q.cat==="ver")Object.assign(q,choose(3,[4,5,6]))});
 return Q.sort((x,y)=>x.d-y.d);
}
// Points are weighted by difficulty and corrected for lucky guesses (1 in 4).
function estimate(Q,right){
 const total=Q.reduce((s,q)=>s+1+q.d,0),got=Q.reduce((s,q,i)=>s+(right[i]?1+q.d:0),0);
 const mid=Math.round(70+60*Math.max(0,(got/total-.25)/.75));
 return{low:mid-8,high:mid+8};
}

function aptitude(){
 clear();G=null;const A=AT[lang];
 app.replaceChildren(el("h1","",A.title),el("div","card",`<p>${A.intro}</p><p class="dim">${A.note}</p>`),btn(t("start"),()=>{G={mode:"test",qs:buildTest(rng("test-"+Math.random())),i:0,right:[]};testAsk()},"main"),btn(t("home"),home));
}
function figure(g){return`<span class="fig">${g.map(v=>`<i class="${v?"on":""}"></i>`).join("")}</span>`}
function testAsk(){
 clear();const A=AT[lang],q=G.qs[G.i];
 const card=el("div","card question-card",`<div class="dim">${A.cat[q.cat]} · ${A[q.ask]}</div>`),area=el("div","answer-grid");
 const fill=el("i"),bar=el("div","bar");bar.append(fill);fill.style.width="100%";
 app.replaceChildren(btn("← "+t("home"),home,"back-button"),el("p","dim",`${G.i+1}/${G.qs.length}`),bar,card,area);scrollTo(0,0);
 const show=()=>{
  const began=Date.now(),next=ok=>{clear();G.right[G.i]=ok;++G.i<G.qs.length?testAsk():testEnd()};
  timers.push(setInterval(()=>{const left=1-(Date.now()-began)/45000;fill.style.width=Math.max(0,left*100)+"%";if(left<=0)next(false)},200));
  const w=q.word!=null&&A.words[q.word];
  q.opts.forEach((o,i)=>area.append(btn(q.cat==="spa"?figure(o):w?w[o]:String(o),()=>next(i===q.a))));
 };
 if(q.big)card.append(el("div","q",q.big));
 if(q.facts)card.append(el("div","q long",q.facts.map(([a,b])=>A.tall.replace("{0}",a).replace("{1}",b)).join("<br>")));
 if(q.grid)card.append(el("div","matrix",q.grid.map(c=>`<span>${c}</span>`).join("")));
 if(q.shape)card.append(el("div","",figure(q.shape)));
 if(q.word!=null){const w=A.words[q.word];card.append(el("div","q long",`${w[0]} → ${w[1]}<br>${w[2]} → ?`))}
 if(q.digits){const ask=card.firstChild.textContent;card.firstChild.textContent=`${A.cat.mem} · ${A.qmem}`;const d=el("div","q",q.digits);card.append(d);bar.hidden=true;
  timers.push(setTimeout(()=>{d.remove();bar.hidden=false;card.firstChild.textContent=ask;show()},3000+q.d*500));return}
 show();
}
function testEnd(){
 const A=AT[lang],Q=G.qs,R=G.right,e=estimate(Q,R);
 const cats=Object.keys(A.cat).map(c=>{const ids=Q.map((q,i)=>q.cat===c?i:-1).filter(i=>i>=0);return`${A.cat[c]}: <b>${ids.filter(i=>R[i]).length}/${ids.length}</b>`}).join("<br>");
 app.replaceChildren(el("h1","",t("done")),el("div","card",`<p>${A.est}</p><div class="q">${e.low}–${e.high}</div><p class="dim">${A.note}</p>`),el("div","card",`<p>${R.filter(Boolean).length}/${Q.length} ${t("correct")}</p>${cats}`),btn(t("again"),aptitude,"main"),btn(t("home"),home));
}
