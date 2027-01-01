# DoomCount progress

**Current stage** — V0 step 01. The Android Expo foundation is implemented on chore/expo-foundation.

**Next step** — Follow [the phone test](README.md#launch-on-a-phone) and record the device, Android version and result here. Then move to the Kotlin tracking module in [todo.md](todo.md).

**Open dependencies** — Physical launch is deferred until a phone is available. Detection accuracy, overlay behavior and Play distribution remain unverified.

## Completed milestones

### Expo foundation

- Connected [origin](https://github.com/shubhamxdd/doomcount) and published the initial planning commit to main.
- Added an Android-only Expo SDK 58 development client, Router home screen, strict TypeScript, npm lockfile, lint and formatting checks, setup instructions and GitHub Actions workflow.
- Verified dependency compatibility, TypeScript, ESLint, Prettier, Android prebuild and production JS export locally. The initial GitHub Actions check passed. Local Gradle compilation was stopped at the owner’s request.
- Linked @dedlmao40/doomcount and submitted the [development APK](https://expo.dev/accounts/dedlmao40/projects/doomcount/builds/c6a60207-b93d-459f-875e-3e8a1a0b33c6) to EAS. The first build failed compiling Worklets 0.15.0 against Expo Modules Core. Pinned Worklets 0.13.3 and Reanimated 4.7.1 to match Expo SDK 58. Dependency tree and npm run check passed.
- [EAS development build for 5ddea4f](https://expo.dev/accounts/dedlmao40/projects/doomcount/builds/a18b10cc-baa2-4979-a626-7e780e84d0b0) finished successfully and produced an APK. GitHub Actions passed on that commit. Phone launch remains unverified.
- No tracking logic or user data collection is present.

### Repository and product planning

- Initialized Git on main and documented the development workflow in [AGENTS.md](AGENTS.md).
- Defined an Android-first Instagram MVP with guest access, a one-second view threshold, five-minute session timeout and lowest verified count winning.
- Selected Expo development builds with a native Kotlin tracker. Documented the proposed storage, sync, social features and privacy boundaries.
- Defined the V0 physical-device test plan for Android 15, 16 and 17 and separated later features from launch requirements.

**Verification at planning stage** — Documentation only.

## Decision record

- Validate Instagram detection before investing in the social backend. Record unsupported viewer entry points explicitly.
- Keep reminders optional and non-blocking. Avoid collecting watched content.
- Treat a tracking gap as incomplete coverage. General Instagram screen time cannot determine reel count.
