# DoomCount progress

**Current stage** — Planning complete. V0 device prototype has not started.

**Next step** — Create the project setup branch, scaffold an Expo development build and verify it on one physical Android phone. Follow [the checklist](todo.md) and [product requirements](PRD.md).

**Open dependencies** — No Git remote is configured yet. Local development can proceed. Publishing a branch and opening the first PR require a repository host and remote. Android detection accuracy, overlay behavior and Play distribution remain unverified.

## Completed milestones

### Repository and product planning

- Initialized Git on main and documented the development workflow in [AGENTS.md](AGENTS.md).
- Defined an Android-first Instagram MVP with guest access, a one-second view threshold, five-minute session timeout and lowest verified count winning.
- Selected Expo development builds with a native Kotlin tracker. Documented the proposed storage, sync, social features and privacy boundaries.
- Defined the V0 physical-device test plan for Android 15, 16 and 17 and separated later features from launch requirements.

**Verification** — Documentation only. No app, test suite, device measurements or release artifacts exist yet.

## Decision record

- Validate Instagram detection before investing in the social backend. Record unsupported viewer entry points explicitly.
- Keep reminders optional and non-blocking. Avoid collecting watched content.
- Treat a tracking gap as incomplete coverage. General Instagram screen time cannot determine reel count.
