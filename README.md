# DoomCount

Android-first Instagram reel counter. Step 03 is an opt-in experiment to find out which structural signals Instagram exposes. The estimate is temporary and may be inaccurate. There is no persistent tracking, session history or sync yet.

## Setup

Use Node 26 and npm 11. Run `npm ci` after cloning. No environment file is needed. Keep local configuration in ignored .env files and never put secrets in EXPO_PUBLIC variables.

## Launch on a phone

1. Open [DoomCount builds](https://expo.dev/accounts/dedlmao40/projects/doomcount/builds) on Android. Choose a finished development build from feat/instagram-detector, download its APK and install it. If Android prompts, allow installation for that browser only for this install, then turn that permission back off.
2. Connect the phone and computer to the same trusted Wi-Fi network. From this folder run `npm start` and keep Metro running.
3. Open DoomCount and scan the terminal QR code in the development client or select the detected server. If needed, enter the Metro URL manually. No USB debugging or Expo Go is required.
4. Look for **Reels lab**. **Update needed** means the installed client lacks the Step 03 native probe. Metro alone cannot add the service configuration or Kotlin code.

## Step 03 phone test

- Follow the access disclosure. Android Accessibility grants broad access to the active window. If comfortable, enable only DoomCount. Returning to the app should show **Connected** and **Test off**. Declining or backing out must leave the test off. If Android restricts access, leave the restriction in place and record the message.
- Tap **Agree and start test** for each run. Each start clears previous results. Use an existing visit to Instagram to try the cases below. Switch back and tap **Stop test** to inspect the totals. Record them before starting again. The probe stops after five minutes or on service disconnect. **Reset results** clears counters without extending the timer. Turn off access after testing.
- Only share aggregate numbers, device model, Android version and Instagram version. Keep messages, names, media, screenshots and accessibility logs private.

| Separate run | What to compare |
|---|---|
| Reels tab | Manually tally a few views lasting clearly over 500 ms. Compare with estimated views, pager changes and indexed events. |
| Fast skip and replay | Skip before 500 ms, then stay on one reel through a loop. Only the latter should qualify once. |
| Comments | Open comments on a counted reel, scroll them, then close. Look for a panel signal and no new views. |
| Feed, profiles and chat | Scroll without opening a reel. Expect zero qualifying views. |
| Explore and DM links | Check each viewer entry separately. The first visible reel should qualify without a swipe. |
| Interruptions | Leave Instagram or lock the phone before qualification. Check that background time does not add a view. Revoke access during a test and confirm it stops. |

### Interpreting the results

The Android service requests Instagram events only during an explicitly started test. During that window it checks the active package before inspecting Instagram layout IDs and bounds. It skips text, captions and usernames. Results are aggregate counters held in process memory. The service never performs gestures.

The viewer and pager IDs are hypotheses. A large, visible viewer or pager is required. A video by itself is insufficient. No signals despite Instagram samples suggests an unmatched layout. Scrolls without indexed events indicate that the pager source or index was unavailable. The first valid position establishes a baseline and can miss a transition. A changed position starts a new candidate. Comments and unreadable windows interrupt qualification. Missing panel markers, partial swipes and rapid switches between samples can skew results. This is a visibility estimate, not proof of playback.

## Standalone probe tests

With a Kotlin CLI available, run the pure JVM tests without building Android.

```sh
kotlinc modules/doom-tracker/android/src/main/java/expo/modules/doomtracker/ViewerProbe.kt tests/kotlin/ViewerProbeTest.kt -include-runtime -d /tmp/doom-probe-tests.jar
java -jar /tmp/doom-probe-tests.jar
```

## Cloud builds

Reuse the installed client with Metro whenever possible. Only submit a build when necessary and with explicit owner approval for that specific build, including retries. The owner runs the build manually. Use EAS CLI 27.4.1 or newer with access to @dedlmao40/doomcount. Check `eas whoami` before running `npm run android` to submit a new cloud development APK. This uses build quota. Signing credentials stay on EAS.

The development package ID is `com.doomcount.app`. Confirm it before store registration. Keep native code in local Expo modules or config plugins. The root android directory is ignored and generated in the cloud.

## Checks

- `npm run check` runs strict TypeScript, ESLint, Prettier, simulated status tests and Expo dependency checks.
- GitHub Actions runs those checks and exports the production Android JS bundle on pull requests and main. APK compilation runs separately on EAS.

Routes live in src/app. See [PRD.md](PRD.md) for the measurement contract, [todo.md](todo.md) for milestones and [AGENTS.md](AGENTS.md) for contribution rules.
