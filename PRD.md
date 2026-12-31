# DoomCount

**Product requirements · Android · Draft for development**

DoomCount helps friends scroll less by turning short-video use into a friendly competition. Open Instagram as usual, get an occasional reality check while scrolling, then see how your count compares with friends. The lowest verified reel count wins.

The first release targets the official Instagram Android app. The first development milestone is to prove the counter works on real phones. Automatic detection, reminder delivery and Google Play approval are still unverified.

## 1. Product principles

- Give people useful feedback before asking them to create an account.
- Measure reel views and time in the viewer. Keep the rest of their phone use private.
- Make it fun to improve. Reward scrolling less and avoid incentives to watch more.
- Keep the user in control. Reminders never block scrolling or force a cooldown.
- Show missing data honestly. An offline tracker and a verified zero are different results.

The primary audience is people who watch short videos habitually and enjoy comparing progress with friends. The longer-term goal is a public Google Play release. There is no iOS commitment, advertising or paid tier in the launch scope.

## 2. Release plan

| Phase | Deliverable | Exit condition |
|---|---|---|
| V0 – Device prototype | Kotlin detector, Expo development build, local counter, session timer, coverage diagnostics and a reminder experiment | Complete the device tests in section 9 and decide which viewing surfaces can be supported |
| V1 – Public MVP | Instagram, guest mode, accounts, dashboard, personal goals, milestone reminders, friends, private groups, comparisons, basic achievements, daily, weekly and lifetime standings | Tracking, privacy, sync, competition and distribution checks pass |
| V1.5 – Social expansion | Opt-in global rankings, custom filters, challenges, XP, interactive 3D trophies, nudges, weekly recaps and widget | Validate fair rankings, abuse controls and performance on lower-end phones |
| V2 – More platforms | YouTube Shorts and Facebook Reels, platform filters and deeper analytics | Validate each detector independently before combining totals |

This sequence keeps the first build manageable for a solo developer. Future features have a place in the design without becoming dependencies for the counter.

## 3. First use and accounts

1. Show a short explanation of what gets counted, how the tracker works and what stays private. Offer **Try as guest** first.
2. Explain each Android permission immediately before requesting it. Let users decline, explore the app and enable tracking later. Show a clear inactive state until tracking works.
3. Offer an optional daily reel target and reminder preferences. Show a simple way to check whether tracking is active.
4. After the first recorded session, show the local summary. Offer a dismissible sign-in prompt when users want backup or social features.
5. Support Google sign-in and email/password with verification and password recovery. Let users choose a unique username, display name and avatar.
6. Offer to import guest data once, with explicit consent. Preserve local history if sign-in or sync fails. Keep pre-enrollment history personal to avoid retroactive competition entries.

Guests can track offline, set goals, receive reminders and see their own history. An account is required for syncing, joining groups or sharing results.

## 4. Measurement contract

A view measures time on a reel in a supported viewer. It cannot prove attention or identify a unique video.

| Situation | Expected result |
|---|---|
| First reel opens without a swipe | Start timing as soon as a supported reel is visible |
| Viewer advances after 999 ms | Add no view and retain the elapsed viewer time |
| Same reel remains visible for 1,000 ms | Add exactly one view |
| Playback loops or pauses and resumes | Keep the existing view, with no extra count |
| Several scroll events fire during one transition | Start one candidate for the newly settled reel |
| User watches A, then B, then A again for a second each | Count three viewing occurrences |
| Reel opens from Explore or a DM | Apply the same rules once a supported viewer opens |
| User scrolls comments, a chat, a profile or ordinary feed posts | Add no views |
| Phone locks, screen turns off or Instagram loses foreground | Stop accruing time immediately |

**Counting.** Require one continuous second of qualifying visibility. Discard an unfinished candidate when the user leaves. Preserve an already counted item across temporary interruptions when continuity is observable. Never infer a new reel from a swipe alone. If the detector loses certainty, flag the gap instead of manufacturing views.

**Time.** Count active viewer time independently of the one-second threshold, including rapid skips. Exclude periods when another surface covers the viewer. For V0, include pauses while the reel remains visible. Label the metric “Time in Reels” because exact playback state may be unavailable.

**Sessions.** Start a session at the first qualifying view and include preceding rapid skips from that visit in its duration. If no view qualifies, retain the viewer time in daily totals. Stop the timer on exit. Resume the session if the user returns before five minutes of inactivity. At five minutes, close it at the last active instant. Never include the inactive gap.

**Boundaries.** Use monotonic elapsed time for durations. Split time at reporting boundaries and assign each view to the instant it qualifies. A midnight rollover cannot count the same visible reel twice.

## 5. Core experience

| Area | What the user can do |
|---|---|
| Home | See today's reel count first, time in Reels, change from yesterday, goal progress, streak, tracking status and friend rank |
| Leaderboard | Switch between friends and private groups, change period, inspect eligibility and open a comparison |
| Stats | Browse daily totals, session count, longest session and trends. Show missing coverage alongside charts |
| Profile | Manage identity, friends, earned medals, trophy showcase, privacy, account and tracking settings |
| Challenges | Add a dedicated tab when challenges ship. Show active goals, deadlines, progress and rewards |

Use a playful modern layout with oversized numbers, expressive type, bright accents, dimensional objects, short animations and optional haptics. Keep the stats easy to read. No mascot for now. Support large text, screen readers, reduced motion and adequate contrast. Never rely on color alone for status.

### Milestone pill

A small temporary pill appears over the viewer at selected milestones. Start with **10 reels** and **10 active minutes** per session as test triggers. Offer other intervals, daily goal reminders, a mute control and an off switch.

- Show the milestone once per threshold per session. Combine simultaneous triggers and suppress repeated interruptions.
- Auto-dismiss after a few seconds. Allow dismissal, muting for this session or opening the session summary by choice.
- Keep Instagram controls usable. Do not intercept unrelated touches, auto-navigate, block, or repeatedly prompt for permissions.
- If an overlay is unavailable or declined, offer optional notifications or a summary inside DoomCount. Tracking must work independently.

Default voice is unhinged, meme-heavy and playful. Roast the scrolling habit, never someone's identity, appearance or worth. Keep essential instructions, permission prompts and errors straightforward.

| Moment | Sample copy |
|---|---|
| 10 reels | “Bro opened Instagram to reply to ONE message.” |
| 10 minutes | “That five-minute break just got a sequel.” |
| Daily goal exceeded | “The algorithm has put you on payroll.” |
| Weekly improvement | “Screen time down 32%. The grass remembers you.” |
| Tracking interrupted | “Tracking paused. Today's count is incomplete.” |

## 6. Competition and social rules

- Add friends by username or invite link with mutual acceptance. Support private groups, expiring or revocable invitations, leaving, removal and owner controls.
- Rank eligible users by **fewest reels**. Show time alongside the count. Include daily, weekly and lifetime views. Equal counts share a rank.
- Compare two friends side by side by count, active time, streak and wins over matching periods. Never expose detailed activity timelines.
- Later filters include yesterday, month, custom dates, platform, least time, most improved and longest streak. Allow browsing high usage without awarding XP for it.
- For global rankings, require explicit opt-in. Show only public identity, selected trophies and competitive scores. Keep group membership and private standings within the group.
- Let users block and report accounts. Later, allow preset friend nudges with recipient opt-out, server-enforced limits and quiet hours. Start with one per sender-recipient pair per day. Keep live presence off.

### Fairness

Proposed defaults for development, subject to testing:

- Use local days for personal history. Use a shared timezone per competition, with Monday as the weekly start and UTC for global standings. Display reset times.
- Start competitive eligibility at the next full period after joining. Show partial periods as unranked. A gap from disabled tracking, revoked permissions or an unsupported detector makes the affected period ineligible. Retain personal totals and explain the reason.
- A verified zero requires full coverage. Mark unsynced scores pending until coverage arrives. Offline use with intact local tracking is valid.
- Evaluate optional Android usage access locally to detect Instagram use during gaps. Instagram usage alone cannot establish reel views or prove cheating. Never convert app minutes into views or publish general screen time.
- Show lifetime raw totals with tracked days and start dates. Rank only comparable histories, such as a group with a shared competition start and continuous coverage. For unmatched histories, show totals without declaring a winner.
- Use one active tracking device per account for initial competitions. Reject duplicate sync batches. A phone-based tracker cannot guarantee tamper-proof global scores.

## 7. Progression and sharing

V1 includes streaks for consecutive fully tracked days within a chosen limit, basic medals and a profile showcase with up to three equipped trophies. Incomplete days cannot earn awards. Show the reason a streak stopped.

| Example collectible | Unlock condition |
|---|---|
| Touch Grass | Finish a fully tracked day under 50 reels |
| Brain Recovered | Reduce count by at least 25% across two complete weeks with a nonzero baseline |
| Ice Cold | Meet a personal goal seven days in a row |
| The Unscrollable | Win a completed weekly friend competition |

Later, add XP and levels for goals, improvement and challenge completion. Grant each reward once per qualifying event. Add trophy rarity, locked silhouettes, rotating 3D models and unlock animations with static fallbacks. Daily humorous titles expire and confer no benefits for high consumption.

Future challenges include daily caps, no late-night reels and percentage reductions. Weekly recap cards show totals, time, improvement and optional rank with a preview before sharing. A home-screen widget can show count, trend, streak and rank. Advanced personal stats can include hourly heatmaps, peak days, average session length and clearly labeled estimates of thumb travel.

## 8. Technical direction and data boundaries

| Component | Proposed implementation |
|---|---|
| App | React Native, Expo development builds, TypeScript and Reanimated |
| Detection | Native Kotlin Android service with a local Expo module. Keep timing and persistence independent of the JavaScript UI lifecycle |
| Storage | SQLite for offline counters, session summaries, tracking coverage and pending sync |
| Backend | Supabase Auth and PostgreSQL with row-level security, scoped leaderboard queries and idempotent writes |
| Client data | TanStack Query and Expo Notifications where supported |
| Collectibles | Evaluate React Three Fiber, Expo GL and optimized GLB assets after V1 |

Compile Android binaries on EAS cloud. Use a development APK with Metro for device tests. Expo Go cannot load the custom tracking module. Prototype an Android AccessibilityService scoped to Instagram and inspect whether structural events distinguish viewer entry, settled item changes and exit. Scroll events alone are insufficient. Keep detector logic separate by platform so an Instagram change cannot corrupt other counts.

**On device** keep transient detection state, aggregate viewer durations, session summaries, coverage intervals and local preferences. Never record screenshots, captions, messages, reel URLs, creator identities, raw accessibility event payloads or screen contents in logs, analytics or storage.

**On the server** store account and social records, period aggregates by platform, coverage status, sync metadata and earned rewards. Sync only the aggregates needed for supported reporting windows. Keep precise viewing histories and optional usage checks local. Enforce visibility on the server and test with unrelated accounts. Provide controls to pause tracking, clear local data and delete an account and associated data.

**Distribution** requires a clear explanation and affirmative consent before enabling sensitive access. Evaluate narrower APIs first. Prepare the Google Play accessibility declaration, demonstration video, privacy policy and accurate Data safety disclosures. Confirm the permitted reminder mechanism independently. Revisit scope if reliable detection or policy compliance cannot be demonstrated.

Implementation references include [Expo native code](https://docs.expo.dev/workflow/customizing/), [Android accessibility events](https://developer.android.com/reference/android/view/accessibility/AccessibilityEvent), [Android usage statistics](https://developer.android.com/reference/android/app/usage/UsageStatsManager) and [Google Play AccessibilityService policy](https://support.google.com/googleplay/android-developer/answer/10964491).

## 9. Validation and launch criteria

### V0 device experiment

Test physical devices running Android 15, 16 and 17. Record device model, OS build, Instagram version, entry surface, manual counts, observed counts, missed views, false positives and timer error. Use scripted test actions and aggregate diagnostics only.

1. Run the measurement table on each device. Test the one-second boundary with a simulated clock in unit tests.
2. Manually tally at least 100 qualifying views per device across the Reels tab, Explore and DM entry. Mix fast swipes, loops, reverse swipes and pauses. Report each surface separately.
3. Exercise comments, chat, ordinary feed scrolling, lock, app switching, background process loss, reboot, service revocation, offline use and restoration.
4. Verify five-minute session boundaries, midnight rollover, duplicate events, stale signals, battery impact and pill dismissal without touch interference.
5. Compare against proposed initial targets of at least 95% precision and recall per supported surface, zero false counts in scripted non-viewer tests and at most 5% time error over a ten-minute controlled session. These are targets, not measured results.

If a surface fails, investigate before claiming support. If the core viewer cannot be distinguished reliably, revisit the product scope before building the social backend.

### V1 release checks

- A guest can complete a full session offline and recover totals after restart. Signing in and retrying sync cannot double counts.
- Friends see consistent standings, tied ranks, reset times and incomplete periods. Unrelated users cannot read private records.
- Permission denial, tracker interruptions and lost connectivity produce accurate states. No reminders block the underlying app.
- Verify account deletion, notification opt-out, accessible layouts and absence of sensitive content in diagnostic output.
- Complete distribution review before public rollout.

### Product success

Track the median change in daily reel count between each user's first complete week and later complete weeks, with viewer time as a guardrail against longer sessions. Monitor tracking coverage and reminder opt-outs alongside improvement so missing data cannot look like success. Secondary indicators include first successful session, friend connections, challenge completion and weekly return rate. Establish baselines during beta before setting growth targets.
