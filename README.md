# DoomCount

Android-first Instagram reel counter. This Expo development build currently shows a single screen explaining that tracking is unavailable. No Instagram access, permissions for tracking, sign-in or server configuration are needed.

## Local setup

Use Node 26 with npm 11, JDK 21 and an Android SDK with platform tools, build tools and the Android 37 platform. Set ANDROID_HOME and JAVA_HOME and put the SDK's platform-tools directory on PATH. Install dependencies with `npm ci`. No environment file is needed. Keep future local values in ignored .env files and never put secrets in EXPO_PUBLIC variables.

## Launch on a phone

1. Enable USB debugging on a test phone and approve this computer. Confirm `adb devices -l` shows the phone as **device**.
2. Run `npm run android -- --device` and choose the phone. The first build downloads native dependencies and starts Metro. Use the development client because native modules require a custom build.
3. Check for **DOOMCOUNT / V0**, the “Your thumb is off duty.” headline and the tracking unavailable message. Background and reopen the app. Record the phone model, OS version and outcome in [progress.md](progress.md).
4. On subsequent runs, use `npm start` and open DoomCount. If Metro is unreachable over USB, try `adb reverse tcp:8081 tcp:8081`.

The development package ID is `com.doomcount.app`. Confirm the final ID before store registration. Expo generates the ignored android directory. Keep native changes in local Expo modules or config plugins. Regenerate native configuration with `npx expo prebuild --platform android` and rebuild after native changes.

## Checks

- `npm run check` runs strict TypeScript, ESLint, Prettier and Expo dependency checks.
- `npm run bundle:android` exports the production JS bundle into dist. This does not install an APK.
- To build a debug APK without a device, run `npx expo prebuild --platform android` followed by `(cd android && ./gradlew :app:assembleDebug)`. The output is under android/app/build/outputs/apk/debug.
- GitHub Actions runs the first two checks on pull requests and main. Physical device validation remains manual.

Routes live in src/app. See [PRD.md](PRD.md) for the measurement contract, [todo.md](todo.md) for milestones and [AGENTS.md](AGENTS.md) for contribution rules.
