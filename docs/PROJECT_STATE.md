# Project state and new-conversation handoff

Updated: 2026-12-17
Application version: 0.1.0
Canonical repository: https://github.com/miccigld-creator/rioplatense-spanish
Canonical branch: main (single-branch policy)
Last verified learning-flow code commit: 0a8200c6d8d3ba843f3b31a315971709903cc5b3

## Start here in a new conversation

Treat GitHub main as the sole source of truth. Read this file, AGENTS.md, README.md, docs/ARCHITECTURE.md, docs/CURRICULUM.md, docs/ROADMAP.md, and docs/UI_RESEARCH.md before changing code. Inspect the current remote head and local git status; never assume a past chat accurately represents the repository.

## Product requirements

- Target dialect: everyday Buenos Aires / Rioplatense Spanish.
- Use voseo: vos, sos, tenés, estás, podés, and natural voseo imperatives.
- Teaching instructions and grammar explanations are in English.
- Introduce grammar and all vocabulary before using them in exercises.
- Keep completed lessons and stages directly accessible. Do not lock past material after completion.
- Default interface copy should be concise and task-focused.
- Maintain one branch only: main, unless the owner explicitly changes this rule.
- Do not attach the app to the user's existing Cloudflare website, domain, DNS, routes, or deployment pipeline.

## Current implemented scope

- React + TypeScript + Vite single-page PWA; five topics remain: personal pronouns, SER, ESTAR, IR, TENER.
- Every topic is divided into three focused objectives. Each objective has a short explanation, contextual examples, and relevant conjugation rows where applicable.
- Each lesson follows Learn → Words → Practice → Test. The mixed Test is separate and has no hints.
- Practice combines three types of retrieval: multiple-choice recognition, typed recall, and contextual application. Existing deterministic answer checking remains offline-capable.
- TENER includes cumulative application prompts that retrieve earlier SER, ESTAR, and IR material.
- Vocabulary is introduced before exercises using the sequential flashcard deck; accepted gender/article variants are checked against the authored alternatives.
- A local spaced-review queue now includes lesson vocabulary, Practice prompts, and Test prompts. The first review is due after one day. Successful reviews advance through 3, 7, 14, 30, and 60-day intervals; a missed answer resets the interval to one day.
- The Review page displays due items as typed-recall prompts. Review due count is visible in the sidebar and the course overview.
- Progress, recent mistakes, current lesson, per-lesson objective/stage checkpoints, and review intervals are stored locally in IndexedDB with a synchronous localStorage recovery mirror. Refresh restores the current lesson checkpoint.
- Completed lessons can be reopened at Learn, Words, Practice, or Test. Reopening Learn starts at the first objective; reopening Words starts the vocabulary deck from the first card.
- PWA manifest and custom service worker with generated precache manifest.
- Cloudflare Wrangler configuration for an isolated Worker named rioplatense-spanish, without custom-domain routes.
- Exact dependency versions and npm install-script approvals for esbuild and workerd are recorded in package files.

## Current UI

- The implemented interface uses a restrained light sage theme: pale neutral canvas, white content surfaces, dark green text, and muted green primary actions. The source tokens and representative contrast ratios are documented in docs/UI_RESEARCH.md.
- Desktop uses a wider centered content canvas beside navigation; mobile uses a dismissible navigation drawer.
- Lesson stepper has four stages and changes to two columns on narrow screens.
- Recognition choices, typed answer fields, feedback, and review cards use the existing form and lesson card components.
- Vocabulary cards use the sequential 3D deck, with English meaning on the front and Spanish on the back; the answer field remains editable after reveal. Keyboard controls: Enter checks; Ctrl+Enter reveals; Enter or ArrowRight advances after check/reveal; ArrowLeft goes back; Space flips the focused card.
- Practice and Review text fields use Enter to submit and Shift+Enter for a new line. Feedback places focus on Continue where applicable.
- Typography uses local system fonts only. No external font/CDN request is required for the core app.
- Representative text/control contrast pairs meet WCAG AA's 4.5:1 normal-text target; full rendered-page accessibility still requires browser QA.

## Verification status

- GitHub Actions CI passed for learning-flow commit 0a8200c6d8d3ba843f3b31a315971709903cc5b3 on 2026-12-17.
- Result: 20 tests passed, 0 failed; TypeScript compilation and Vite production build succeeded.
- CI run: https://github.com/miccigld-creator/rioplatense-spanish/actions/runs/50139549162
- The subsequent commits update documentation only; no source-code changes were made after the verified learning-flow commit at the time of this handoff.
- The owner still needs to pull the update and visually inspect the rendered app at desktop, tablet, and mobile widths.
- No production deployment has been performed.

## Known limitations

- No video-based virtual teacher, recorded explanations, or live tutor. This adopts the instructional sequence and retrieval architecture, not Puzzle English's media or tutoring products.
- The first spaced-review interval is a fixed one-day delay; no learner-performance calibration or adaptive difficulty model is implemented.
- Review prompts are authored vocabulary and exercise questions, not automatic AI-generated dialogue.
- Vocabulary currently uses authored emoji symbols; generated illustration assets and audio have not yet been added.
- No accounts, cloud database, or cross-device synchronization.
- Offline behavior still needs testing against the production preview on desktop and mobile.
- Full rendered accessibility, focus, and layout checks remain outstanding.

## Immediate next steps

1. Pull the latest main and run `npm.cmd ci` followed by `npm.cmd run check`.
2. Inspect Learn, Words, Practice, Test, Review, Vocabulary, and Progress at 1280px desktop, tablet, and 390px mobile widths.
3. Check clipping, horizontal scrolling, choice selection, keyboard focus, lesson checkpoint restoration, and stage navigation.
4. Test a full lesson completion, then verify review due dates by adjusting test data or using the scheduler unit tests; do not wait for a real day-long interval during QA.
5. Test PWA installation and offline behavior using `npm.cmd run preview`.
6. Expand the curriculum only after validating the learning loop and checking the grammar/examples for natural Buenos Aires usage.
