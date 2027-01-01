# DoomCount

Android-first Instagram reel counter. This Expo development build currently shows a single screen explaining that tracking is unavailable. No Instagram access, permissions for tracking, sign-in or server configuration are needed.

## Setup

Use Node 26 and npm 11. Run `npm ci` after cloning. No environment file is needed. Keep local configuration in ignored .env files and never put secrets in EXPO_PUBLIC variables.

## Launch on a phone

1. Open [DoomCount builds](https://expo.dev/accounts/dedlmao40/projects/doomcount/builds) on Android. Choose a finished development build, download its APK and install it. If Android prompts, allow installation for that browser only for this install, then turn that permission back off.
2. Connect the phone and computer to the same trusted Wi-Fi network. From this folder run `npm start` and keep Metro running.
3. Open DoomCount and scan the terminal QR code in the development client or select the detected server. If needed, enter the Metro URL manually. No USB debugging or Expo Go is required.
4. Check for **DOOMCOUNT / V0**, the “Your thumb is off duty.” headline and the tracking unavailable message. Background and reopen DoomCount. Record the phone model, Android version and outcome in [progress.md](progress.md).

## Cloud builds

Reuse the installed client for JavaScript changes. After native dependency, permission or plugin changes, use EAS CLI 27.4.1 or newer with access to @dedlmao40/doomcount. Check `eas whoami` before running `npm run android` to submit a new cloud development APK. This uses build quota. Signing credentials stay on EAS.

The development package ID is `com.doomcount.app`. Confirm it before store registration. Keep native code in local Expo modules or config plugins. The root android directory is ignored and generated in the cloud.

## Checks

- `npm run check` runs strict TypeScript, ESLint, Prettier and Expo dependency checks.
- GitHub Actions runs those checks and exports the production Android JS bundle on pull requests and main. APK compilation runs separately on EAS.

Routes live in src/app. See [PRD.md](PRD.md) for the measurement contract, [todo.md](todo.md) for milestones and [AGENTS.md](AGENTS.md) for contribution rules.
