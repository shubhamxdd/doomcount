# Working on DoomCount

## Start each task

- Read this file, progress.md, todo.md and the relevant sections of PRD.md. Check the current branch, status and existing changes before editing.
- Follow the user's current instructions. Treat PRD.md as the product specification. Record approved changes there. Keep experimental assumptions clearly labeled.
- Work on the requested scope. Keep unrelated edits, refactors and dependency upgrades out of the change. Preserve existing user work.

## Git and pull requests

- Start every major feature on a new branch from up-to-date main, using names such as feat/instagram-detector. Use fix/, docs/ or chore/ for other focused branches. A new user-facing capability, native service, data model or substantial architecture change counts as major.
- Commit every meaningful unit of completed work, including documentation, tests and fixes. Keep commits coherent and use concise Conventional Commit subjects such as "feat(tracking): count qualifying views". Stage specific files or hunks and review the staged diff before committing. Never include unrelated changes.
- Merge major features into main only through a pull request targeting main. Never push a major feature directly to main or merge it locally to bypass review. Use a draft PR for unfinished validation. If no remote is available, keep commits on the feature branch and report the missing setup.
- Include the purpose, scope, checks run, outstanding risks and relevant screenshots or device results in each PR. For tracking changes, include Android and Instagram versions and measured accuracy when available. Exclude personal content.
- Resolve review feedback and required checks before merging. Respect repository protections and publication permissions. Avoid rewriting shared history or discarding local work.

## Keep records current

- Update progress.md for meaningful milestones, decisions, verification results and blockers. Keep the current state and next step near the top.
- Maintain todo.md as an ordered checklist. Check items only after their acceptance criteria pass. Record remaining validation separately from implementation.
- Include relevant documentation updates in the same commit as the change. Keep durable product requirements in PRD.md and working instructions here.

## Engineering and privacy

- Build Android binaries only on EAS cloud. Do not run local Gradle builds, expo run:android or EAS local builds. Use Metro for phone testing and CI for production JS exports. Reuse the installed Expo development APK with Metro for JS, TypeScript and UI changes.
- Never build an APK automatically at a step boundary or for a PR. Batch native changes where practical. Only request a new build when the existing client cannot support the required test or deliverable. Explain why and obtain explicit user approval before each build, including retries and commands such as npm run android. Approval applies only to that build.
- The owner runs EAS builds manually. Ask each time and provide the exact command. Leave submission to the owner unless explicitly asked to run that particular build.
- Use Expo development builds, strict TypeScript and Kotlin for Android tracking. Keep timing, persistence and detection independent of the React Native UI lifecycle. Isolate platform-specific detectors from shared counting rules.
- Keep changes small and testable. Prefer existing project tools and dependencies. Commit the dependency lockfile. Document new setup steps, permissions and database migrations.
- Request the minimum permissions needed. Handle denial, revocation, offline operation and process restarts. Reminders must be dismissible and never block scrolling.
- Never persist, upload or log raw accessibility events, screen contents, messages, captions, creator IDs or reel URLs. Use synthetic fixtures and aggregate diagnostics. Keep secrets, signing keys, local configuration and build outputs out of Git.
- Enforce access rules on the server. Avoid treating missing coverage as zero or general Instagram usage as reel views.
- Keep humor playful in product copy. Use plain language for consent, privacy, errors and tracking status. Respect reduced motion and accessibility settings.

## Verify and hand off

- Add regression tests for bug fixes and deterministic tests for counting, timing, eligibility and sync. Run relevant formatting, lint, type, unit and build checks when configured. For documentation, check links, consistency and whitespace.
- Validate Android behavior on real devices using PRD.md section 9. Distinguish simulated results from device measurements. Report skipped or failing checks and the reason.
- Finish with a concise summary of changes, verification, commit or PR status and remaining work. Never claim a test, merge or release occurred without evidence.
