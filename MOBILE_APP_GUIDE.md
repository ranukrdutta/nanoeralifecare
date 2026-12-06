# Mobile app guide

## Approach
Use **Capacitor** to wrap the existing React/Vite build. The code is reused; no rewrite. Capacitor suits this app (standard web app, Supabase backend). Limits: it is still a web view, so camera, location, push and secure storage need Capacitor plugins that are **not yet written into the app**.

## What exists
`mobile/package.json` and `mobile/capacitor.config.ts` only. **No Android or iOS project has been generated**: that needs `npm install`, which could not be run here. Plugin versions are unverified.

## Generate and run (on your machine)
```bash
npm ci && npm run build
cd mobile && npm install
npx cap add android      # needs Android Studio + JDK
npx cap add ios          # macOS + Xcode only
npm run sync
npx cap open android     # or ios
```
## Still to implement before an honest "mobile app"
Location (Geolocation plugin + permission text), camera/document upload (blocked until malware scanning exists), `tel:` links (already web links), push notifications (needs Firebase/APNs credentials and backend), deep links (Android intent filters, iOS associated domains), offline/network-error screens that never cache private data, secure token storage, accessibility testing.
## Release
Android: Android Studio > Build > Generate Signed Bundle (AAB); create your own keystore and keep it private. iOS: Xcode > Archive, Apple Developer account, App Store Connect. Both require store review and a legal privacy policy. Apple may question a thin web wrapper; add real native-feeling features.
