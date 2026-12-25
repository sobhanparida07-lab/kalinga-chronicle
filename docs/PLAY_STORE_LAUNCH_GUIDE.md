# Google Play Store Launch Guide — Kalinga Chronicle

Your project already ships a verified, offline-first **Android APK (`v4.0.0`)** and a live **PWA website** (`https://sobhanparida07-lab.github.io/kalinga-chronicle/`). When you are ready to publish on the **Google Play Store**, follow these exact steps:

## 1. Create a Google Play Developer Account
- Register at `https://play.google.com/console` (one-time **$25 USD** developer fee).

## 2. Generate a Permanent Upload Keystore (Keep Safe!)
Store this file **outside Git** (never commit a production keystore or passwords):
```bash
keytool -genkey -v -keystore kalinga-upload.jks -keyalg RSA -keysize 2048 -validity 10000 -alias kalinga-upload
```

## 3. Build a Signed Android App Bundle (`.aab`)
Google Play requires **`.aab`** format (not `.apk`) for new apps, targeting **API 34+ / 35** (current Play policy). You have two clean options:
- **Option A — Trusted Web Activity (Bubblewrap CLI):** Wraps your live GitHub Pages PWA (`manifest.webmanifest` + `sw.js`) cleanly in a native Play-ready `.aab` with instant web updates.
- **Option B — Native Gradle Project:** Upgrade `android/` to Gradle + AGP compiling `MainActivity.java` with bundled `assets/www/` for 100% offline-first operation.

## 4. Required Play Console Store Assets
- **App Name:** Kalinga Chronicle: Odisha History
- **Short Description (80 chars):** Explore Kalinga’s wars, Paika heroes, Konark, maritime trade, maps & quiz.
- **Icon:** `512 × 512 px` PNG (Konark golden wheel emblem)
- **Feature Graphic:** `1024 × 500 px` PNG (`hero-kalinga.jpg` cropped cleanly)
- **Screenshots:** 2–8 phone screenshots (`Home`, `9-Reign Atlas`, `Quiz`, `Stories`, `Ancient Tech EN/OR/HI`)
- **Privacy Policy URL:** Host a simple `privacy.html` confirming **zero personal data collection** (scores and language preferences stay locally on-device via `localStorage`).

## 5. Upload & Roll Out
Upload your signed `.aab` to **Internal Testing → Closed Testing → Production** (new personal Play accounts complete Google’s required closed-testing window before public launch).
