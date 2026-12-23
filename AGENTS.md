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

## Design and content rules

- Read docs/DESIGN_SYSTEM.md before changing UI or lesson copy. Before authoring or changing lessons, also read docs/CURRICULUM_ARCHITECTURE.md, docs/TEACHING_STANDARDS.md, and docs/CURRICULUM_SCHEMA.md.
- Use src/design-tokens.css as the source of truth for color, typography, spacing, shape, motion, and layout tokens. Do not add one-off hex colors or component-specific font stacks.
- Use explicit [[term]] markers only when a target pronoun is being taught as a term. Ordinary instructional “you” and “I” remain plain copy.
- Keep recognition choices and accepted answers unmarked; display renderers style them without changing answer-check values.
- Do not duplicate a table mapping in an examples section. Examples must add new contextual information.

## Story and art-direction continuity

- Before creating or revising story beats, character content, map labels, world locations, magical objects, or generated illustrations for El Mapa del Reverso, read `docs/art-direction/WORLD_BIBLE.md` and inspect the committed reference images it names.
- For Rulo, also read `docs/art-direction/characters/rulo/CHARACTER_BIBLE.md` and use `reference/Rulo.png` as the primary image reference; `Rulo-preview.jpg` is a compressed review copy. The dedicated character sheet overrides conflicting Rulo sketches or descriptions on the general style board.
- Treat the world bible and character bibles as continuity authorities for the hidden-world layer. Preserve its distinction from the existing everyday Buenos Aires lesson story and do not invent unrecorded canon.
- Update the relevant bible when the owner approves a new character, location, visual rule, or world mechanic.

## Engineering rules

- Keep the app client-side and offline-first unless the owner approves a backend.
- Do not add API keys, secrets, tokens, personal account data, or `.dev.vars` to Git.
- Keep dependencies pinned to exact versions. Commit `package-lock.json` when generated.
- Run `npm.cmd run check` locally before considering a change complete. If dependency installation or local verification is unavailable, state that limitation and do not claim the build passed.
- Do not add GitHub Actions, CI workflows, or paid Git automation. Verification is manual and local unless the owner explicitly changes this constraint.
- When changing generated bundles or PWA caching, update and test the service-worker precache behavior.
- Add or update automated tests for answer checking and curriculum invariants. The whole-course validator must be exercised by the ordinary test suite; do not substitute manual lesson-by-lesson checks.

## Documentation and handoff

- Update `docs/PROJECT_STATE.md` at the end of every substantial work session. Include current commit/branch when known, completed changes, exact test results, outstanding blockers, and the next task.
- Update `docs/ROADMAP.md` when scope changes.
- Record durable architecture decisions in `docs/ARCHITECTURE.md`.
- Do not state a task is done unless the relevant files, tests, and actual external actions have been verified.
