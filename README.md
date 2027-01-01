# Mind Summit

A polished, offline-friendly brain-challenge game for number, pattern, memory and everyday-maths puzzles. Available in English, Amharic and Afaan Oromoo.

## Game modes

- **Daily Climb:** the same 10 puzzles for everyone on the same date and level
- **Beat the Rival:** compete against a computer score
- **Friend Duel:** two players, one device, same puzzles
- **Calm Practice:** no timer
- **Aptitude & IQ Practice:** 28 puzzles in seven areas, with an IQ-style practice score. It is not a real IQ measurement.

Levels: Explorer, Thinker, Master.

## Features

- Ranks, XP and daily streaks
- Accuracy for each skill, with practice for the weakest one
- Challenge codes so a friend plays the same puzzles and tries to beat your score
- A review of missed number questions after a game
- Responsive layout with dark/light themes, keyboard focus states and reduced-motion support
- Works offline and can be installed to the home screen on a secure GitHub Pages site

## Run it

Open `www/index.html` in any modern web browser. The web game is also bundled into the Android and iOS apps, and runs offline without a server.

## Build mobile apps

Requires Node.js 22 or later, Android Studio for Android builds, and macOS with Xcode for iOS builds.

1. Run `npm ci`.
2. Run `npx cap sync`.
3. Open Android Studio with `npm run open:android`, or open the generated `ios/App/App.xcodeproj` in Xcode.
4. Use Android Studio or Xcode to build and sign a release for the relevant app store.

To build test packages in GitHub, open **Actions → Build mobile apps**, select `both`, and run the workflow. It creates an Android debug APK for testing and an iOS Simulator build. The iOS Simulator build is not installable on a physical iPhone.

App identifier: `com.gizachewl.mindsummit`. Choose the final identifier before publishing; app stores do not allow changing it after release. Android signing keys and Apple developer signing/provisioning are private credentials and must be configured by the app owner.

For store distribution, generate a signed Android App Bundle (`.aab`) with your private keystore in Android Studio, and archive/sign/upload the iOS app from Xcode with your Apple Developer team and provisioning. Google Play and App Store distribution require developer accounts and signed release builds; this repository does not include store credentials. Never commit signing keys, certificates, or passwords.

## Publish with GitHub Pages

1. In this repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Open **Actions**, select **Deploy to GitHub Pages**, and run the workflow on `main`.
4. After deployment, GitHub shows the game URL in **Settings → Pages**.

Publishing is manual so a regular code push does not deploy unexpectedly. GitHub Pages access for private repositories depends on your GitHub plan; to publish a public site, make the repository public before enabling Pages.

## Privacy

No accounts, ads or tracking. Language, level, best scores and progress are saved only in the player's browser. If you run the optional ranking server, it also stores a generated player name, a random ID and daily scores.

## World ranking (optional, needs a server)

GitHub Pages and the mobile apps don't include the ranking. To use it on the web, run the server on a host such as Render with build command `cd server && npm install`, start command `node server/server.js` and the environment variable `MONGODB_URI`. Never commit that connection string.
