# DoomCount development checklist

Work in order unless a dependency can be resolved independently. Use [AGENTS.md](AGENTS.md) for branch and commit rules and [PRD.md](PRD.md) for acceptance criteria.

## Planning

- [x] Initialize Git and capture product requirements.
- [x] Document the contribution workflow, progress log and development checklist.
- [x] Configure a Git remote and verify PR access before publishing the first feature branch.

## V0 — Prove the tracker

- [x] 01a. Configure Expo, strict TypeScript, Android development client, ignore rules, lockfile, setup guide and automated checks.
- [x] 01b. Verify the EAS cloud development APK completes successfully.
- [x] 01c. Launch on a physical phone and verify the home screen using README.md.
- [x] 02a. Add a local Kotlin Expo module and verify Android autolinking.
- [x] 02b. Add consent and connection diagnostics and verify the EAS development build.
- [x] 02c. Test decline, grant, service status and revocation on a physical phone.
- [x] 03a. Implement an opt-in structural probe, temporary diagnostics and synthetic 500 ms boundary tests.
- [ ] 03b. Owner builds a compatible APK, then checks the Step 03 phone matrix. Probe Instagram viewer entry, transitions and exits from Reels, Explore and DMs. Distinguish comments, feed and chat without recording content. Document supported signals and limitations.
- [ ] 04. Implement and unit-test the native counter and session timer with a fake clock. Cover 499/500 ms, duplicates, loops, rapid skips, interruptions, five-minute gaps and midnight.
- [ ] 05. Persist local aggregates, sessions and coverage in SQLite. Verify offline recovery, process death, reboot and gaps without double counting.
- [ ] 06. Test a dismissible milestone pill and fallback. Check that Instagram touches still work and declining permission leaves tracking usable.
- [ ] 07. Run the PRD device matrix on Android 15, 16 and 17. Record accuracy, timing, battery observations and supported surfaces. Review Google Play feasibility and decide whether to proceed, narrow scope or revisit detection.

## V1 — Build and launch the Instagram MVP

- [ ] 08. Build the visual system, navigation, guest onboarding, privacy controls and tracking status. Verify accessibility and reduced motion.
- [ ] 09. Connect the dashboard, history, personal targets, streaks, basic medal showcase and configurable reminders to local data. Verify offline use.
- [ ] 10. Set up Supabase migrations, access policies and account flows for Google and email/password. Test recovery, guest import, account deletion and isolation between accounts.
- [ ] 11. Sync aggregates with retries and deduplication. Test offline reconciliation, device changes, pending states and coverage gaps.
- [ ] 12. Build usernames, profiles, friend requests, invite links, private groups and moderation controls. Test membership permissions.
- [ ] 13. Implement daily, weekly and lifetime rankings plus head-to-head comparisons. Test ties, reset times, late joins, verified zeros and incomplete periods.
- [ ] 14. Run a closed beta. Recheck detection, privacy, accessibility, battery use, sync and ranking accuracy. Fix release blockers and establish baseline metrics.
- [ ] 15. Prepare signed builds, privacy policy, store listing, permission disclosures, declaration video and Data safety responses. Complete review and stage the public rollout.

## V1.5 — Expand social features

- [ ] 16. Add opt-in global rankings, advanced filters, abuse controls, rate-limited friend nudges and quiet hours.
- [ ] 17. Add challenges, XP, levels, collectible rarities and interactive 3D trophies with static fallbacks.
- [ ] 18. Add weekly recap cards, sharing previews, deeper personal statistics and a home-screen widget.

## V2 — Add platforms

- [ ] 19. Implement and independently validate a YouTube Shorts detector.
- [ ] 20. Implement and independently validate a Facebook Reels detector.
- [ ] 21. Add platform filters and combined totals. Verify platform-specific coverage and cross-platform competition fairness.
