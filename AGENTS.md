# Instructions for AI coding agents

## Authority and continuity

- This repository is the source of truth. Chat history, local ZIP files, and assistant recollections are not authoritative.
- Read `README.md`, `docs/PROJECT_STATE.md`, `docs/ARCHITECTURE.md`, and the relevant curriculum/roadmap document before making changes.
- The single maintained branch is `main`. Do not create additional branches unless the repository owner explicitly authorizes it.
- Never reset, force-push, or overwrite uncommitted user work. Inspect `git status` before editing.
- Do not deploy or alter the user's existing Cloudflare website, routes, DNS, or custom domains.

## Product constraints

- Teach Rioplatense Spanish for everyday Buenos Aires use.
- Use `vos` forms and voseo imperatives consistently. Do not introduce `tú` or `vosotros` as target forms for this course.
- Explanations and instructions are in English; target-language examples are in Spanish.
- Keep the curriculum sequential. Introduce grammar and every required vocabulary item before using it in an exercise.
- Do not use AI to evaluate answers in the offline core. The deterministic answer checker must remain functional without network access.
- Never claim that audio, images, AI, sync, or offline behavior exists unless implemented and tested.

## Engineering rules

- Keep the app client-side and offline-first unless the owner approves a backend.
- Do not add API keys, secrets, tokens, personal account data, or `.dev.vars` to Git.
- Keep dependencies pinned to exact versions. Commit `package-lock.json` when generated.
- Run `npm test` and `npm run build` before considering a change complete. If the environment blocks dependency installation, state that limitation and do not claim the build passed.
- When changing generated bundles or PWA caching, update and test the service-worker precache behavior.
- Add or update automated tests for answer checking and curriculum invariants.

## Documentation and handoff

- Update `docs/PROJECT_STATE.md` at the end of every substantial work session. Include current commit/branch when known, completed changes, exact test results, outstanding blockers, and the next task.
- Update `docs/ROADMAP.md` when scope changes.
- Record durable architecture decisions in `docs/ARCHITECTURE.md`.
- Do not state a task is done unless the relevant files, tests, and actual external actions have been verified.
