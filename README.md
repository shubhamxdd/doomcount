# DoomCount

Android-first Instagram reel counter. This development build tests the Android Accessibility Service connection only. No reels are counted. No login or Instagram account is needed.

## Setup

Use Node 26 and npm 11. Run `npm ci` after cloning. No environment file is needed. Keep local configuration in ignored .env files and never put secrets in EXPO_PUBLIC variables.

## Launch on a phone

1. Open [DoomCount builds](https://expo.dev/accounts/dedlmao40/projects/doomcount/builds) on Android. Choose a finished development build from feat/android-tracking, download its APK and install it. If Android prompts, allow installation for that browser only for this install, then turn that permission back off.
2. Connect the phone and computer to the same trusted Wi-Fi network. From this folder run `npm start` and keep Metro running.
3. Open DoomCount and scan the terminal QR code in the development client or select the detected server. If needed, enter the Metro URL manually. No USB debugging or Expo Go is required.
4. Check for **Service check**. If you see **Update needed**, install the new development APK. The Step 01 APK lacks the Kotlin module.

## Step 02 phone test

Start with the DoomCount service off. Leave other accessibility services unchanged.

1. Expect **Service off**. Tap **Not now**. No settings screen should open. Tap **Review access** to return to the disclosure.
2. Choose **Agree and open settings**. Return without enabling anything. The status should remain off.
3. If comfortable granting access, open settings again and enable only DoomCount. Return to the app. Expect **Connected** after Android binds the service. The status may briefly show **Waiting for Android**.
4. Background and reopen the app. Confirm it still reports the connection. Tap **Manage access**, turn DoomCount off and return. Expect **Service off** without restarting Metro.
5. Record phone model, Android version and the outcomes in [progress.md](progress.md). If Android restricts access, leave the restriction in place and record the message. Keep the service off after testing.

**Reel counting off** should remain visible throughout. The service requests no event types, window retrieval or gestures. It checks only its connection. Enabling future event processing requires a new disclosure and consent.

## Cloud builds

Reuse the installed client with Metro whenever possible. Only submit a build when necessary and with explicit owner approval for that specific build, including retries. For an approved build, use EAS CLI 27.4.1 or newer with access to @dedlmao40/doomcount. Check `eas whoami` before running `npm run android` to submit a new cloud development APK. This uses build quota. Signing credentials stay on EAS.

The development package ID is `com.doomcount.app`. Confirm it before store registration. Keep native code in local Expo modules or config plugins. The root android directory is ignored and generated in the cloud.

## Checks

- `npm run check` runs strict TypeScript, ESLint, Prettier, simulated status tests and Expo dependency checks.
- GitHub Actions runs those checks and exports the production Android JS bundle on pull requests and main. APK compilation runs separately on EAS.

Routes live in src/app. See [PRD.md](PRD.md) for the measurement contract, [todo.md](todo.md) for milestones and [AGENTS.md](AGENTS.md) for contribution rules.
