# DoomCount progress

**Current stage** — V0 step 03 on feat/instagram-detector. [PR #1](https://github.com/shubhamxdd/doomcount/pull/1) merged into main at 8ddf600.

**Next step** — Validate the Instagram probe after the owner manually builds a compatible development APK. See [todo.md](todo.md).

**Open dependencies** — Cross-device behavior, detection accuracy, overlay behavior and Play distribution remain unverified.

## Completed milestones

### Instagram probe

- Implemented an opt-in five-minute diagnostic run, structural viewer and comment checks, pager index changes and temporary estimated views. Metro displays an upgrade message for older clients.
- Standalone JVM tests passed for 499/500 ms, repeats, interrupted visibility and ambiguous scrolls. No Android build submitted. The service configuration and candidate IDs still need [phone validation](README.md#step-03-phone-test). No accuracy claim yet.
- The owner runs each necessary EAS build manually. Reuse the same development client for compatible changes.

### Android service diagnostics

- Added the local Kotlin module and Android service. Expo autolinking resolves DoomTracker. The service requests no events, window access or gesture control. Only enabled and connected flags cross the bridge.
- Added optional access disclosure, decline and settings flows with foreground status refresh. Simulated tests passed for denial, stale connection after revocation, waiting and connected states. The owner confirmed the [Step 02 phone test](https://github.com/shubhamxdd/doomcount/blob/eae250e/README.md#step-02-phone-test) worked as expected. Phone model and Android version were not reported.
- [Step 02 EAS build](https://expo.dev/accounts/dedlmao40/projects/doomcount/builds/cdb37323-c82a-43bf-8972-bf8ef618a457) succeeded for native commit 853277d. Gradle recorded DoomTracker compilation and packaging. Load the UI from Metro on feat/android-tracking. GitHub Actions passed for 133d0e4 on [PR #2](https://github.com/shubhamxdd/doomcount/pull/2).

### Expo foundation

- Connected [origin](https://github.com/shubhamxdd/doomcount) and published the initial planning commit to main.
- Added an Android-only Expo SDK 58 development client, Router home screen, strict TypeScript, npm lockfile, lint and formatting checks, setup instructions and GitHub Actions workflow.
- Verified dependency compatibility, TypeScript, ESLint, Prettier, Android prebuild and production JS export locally. The initial GitHub Actions check passed. Local Gradle compilation was stopped at the owner’s request.
- Linked @dedlmao40/doomcount and submitted the [development APK](https://expo.dev/accounts/dedlmao40/projects/doomcount/builds/c6a60207-b93d-459f-875e-3e8a1a0b33c6) to EAS. The first build failed compiling Worklets 0.15.0 against Expo Modules Core. Pinned Worklets 0.13.3 and Reanimated 4.7.1 to match Expo SDK 58. Dependency tree and npm run check passed.
- [EAS development build for 5ddea4f](https://expo.dev/accounts/dedlmao40/projects/doomcount/builds/a18b10cc-baa2-4979-a626-7e780e84d0b0) finished successfully and produced an APK. GitHub Actions passed on that commit. The owner confirmed the expected home screen on a physical phone. Model and OS version were not reported.
- No tracking logic or user data collection is present.

### Repository and product planning

- Initialized Git on main and documented the development workflow in [AGENTS.md](AGENTS.md).
- Defined an Android-first Instagram MVP with guest access, a 500 ms view threshold, five-minute session timeout and lowest verified count winning.
- Selected Expo development builds with a native Kotlin tracker. Documented the proposed storage, sync, social features and privacy boundaries.
- Defined the V0 physical-device test plan for Android 15, 16 and 17 and separated later features from launch requirements.

**Verification at planning stage** — Documentation only.

## Decision record

- PR #2 merged at eae250e. Synthetic Kotlin tests passed for the revised threshold, duplicate events and interruptions.
- Reels qualify after 500 ms of continuous visibility. A shorter skip still contributes to viewer time.

- Validate Instagram detection before investing in the social backend. Record unsupported viewer entry points explicitly.
- Keep reminders optional and non-blocking. Avoid collecting watched content.
- Treat a tracking gap as incomplete coverage. General Instagram screen time cannot determine reel count.
