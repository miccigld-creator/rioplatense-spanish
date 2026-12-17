# Project state and new-conversation handoff

Updated: 2026-12-17
Application version: 0.1.0
Canonical repository: https://github.com/miccigld-creator/rioplatense-spanish
Canonical branch: main (single-branch policy)

## Start here in a new conversation

Treat GitHub main as the sole source of truth. Read this file, AGENTS.md, README.md, docs/ARCHITECTURE.md, docs/CURRICULUM.md, docs/ROADMAP.md, and docs/UI_RESEARCH.md before changing code. Inspect the current remote head and local git status; never assume a past chat accurately represents the repository.

## Product requirements

- Target dialect: everyday Buenos Aires / Rioplatense Spanish.
- Use voseo: vos, sos, tenés, estás, podés, and natural voseo imperatives.
- Teaching instructions and grammar explanations are in English.
- Course sequence: rule and examples, then complete vocabulary, then exercises. Never test an unintroduced word or grammar concept.
- Default interface copy should be concise. Prefer a clear task and action over descriptive marketing copy.
- Maintain one branch only: main, unless the owner explicitly changes this rule.
- Do not attach the app to the user's existing Cloudflare website, domain, DNS, routes, or deployment pipeline.

## Current implemented scope

- React + TypeScript + Vite single-page PWA.
- Five lessons: personal pronouns, SER, ESTAR, IR, TENER.
- English explanations, Argentine voseo examples, conjugation tables, sequential 3D vocabulary flashcards, typed word recall, translation exercises, deterministic answer checking, and correction explanations.
- Progress, recent mistakes, current lesson, and per-lesson learning checkpoints are stored locally in IndexedDB with a synchronous localStorage recovery mirror. Refresh restores the latest saved lesson position.
- PWA manifest and custom service worker with generated precache manifest.
- Cloudflare Wrangler configuration for an isolated Worker named rioplatense-spanish, without custom-domain routes.
- Exact dependency versions and npm install-script approvals for esbuild and workerd are recorded in package files.

## Current UI

- The interface uses a monochrome neutral graphite theme: charcoal canvas, graphite navigation and cards, near-white text, and grey secondary text.
- Backgrounds and vocabulary cards are neutral; large surfaces are not tinted green or blue.
- Blue is limited to interactive accents, selection, and progress. Green and warm colors are reserved for genuine success, warning, or error states.
- The main canvas, navigation, top bar, lesson stages, vocabulary cards, progress panels, and form controls use a consistent neutral dark-surface hierarchy.
- Completed lessons can be reopened directly at Rule, Words, or Practice through the stepper; they are not forced to replay the lesson from the beginning.
- The current lesson and per-lesson checkpoints are persisted locally. Refresh resumes the last active lesson at its saved stage, vocabulary card/answer, and practice question/typed answer/feedback. Words advances one vocabulary item at a time: English cue, typed Spanish recall, 3D card flip to reveal the Spanish, then next word. Keyboard controls: Enter checks; Ctrl+Enter reveals; Enter or ArrowRight advances after check/reveal; ArrowLeft goes back; Space flips the focused card. Focus stays in the answer field between words.
- Practice keyboard controls: Enter submits the translation; Shift+Enter inserts a newline. After feedback, Continue receives focus so Enter advances; focus returns to the answer field on the next question or after retry.
- Grammar/conjugation table headers are semantic: SUBJECT PRONOUN / SER FORM (and the corresponding verb form labels for ESTAR, IR, and TENER); the pronoun lesson uses MEANING / PRONOUN.
- The standalone Vocabulary page uses the same sequential deck rather than displaying all words in a grid.
- Desktop uses a wider centered content canvas beside a dark navigation rail; lesson flow supports up to approximately 1,160 px while reading copy remains constrained. Mobile uses a dismissible navigation drawer.
- Vocabulary uses a single responsive 3D flashcard at a time, with English on the front, Spanish on the back, a typed-recall field, and explicit reveal/next controls. The input remains editable after reveal; typing again hides the answer and resets the word for another attempt.
- Typography uses only local system fonts. No external font/CDN request is required, preserving offline rendering.
- Representative text and control contrast pairs were checked against the 4.5:1 WCAG AA normal-text threshold; full rendered-page accessibility still requires browser QA.
- Design decisions and acceptance checks are documented in `docs/UI_RESEARCH.md` and `docs/ARCHITECTURE.md`.

## Verification status

- The lesson navigation, resume checkpoints, and current documentation head passed GitHub Actions CI on 2026-12-17: 12 tests passed, 0 failed; TypeScript compilation and Vite production build succeeded.
- CI run: https://github.com/miccigld-creator/rioplatense-spanish/actions/runs/50136277495
- The owner still needs to pull the update and visually inspect the rendered app at desktop, tablet, and mobile widths.
- No production deployment has been performed.

## Known limitations

- No AI tutor or Gemini integration.
- Vocabulary currently uses its authored emoji symbols; generated illustration assets and audio have not yet been added.
- No accounts, cloud database, or cross-device synchronization.
- Offline behavior still needs testing against the production preview on desktop and mobile.
- Full rendered accessibility and layout checks remain outstanding.

## Immediate next steps

1. Pull the latest main and run `npm.cmd ci` followed by `npm.cmd run check`.
2. Inspect the home screen, Rule, Words, Practice, Vocabulary, and Progress views at 1280px desktop, tablet, and 390px mobile widths.
3. Check for clipping, horizontal scrolling, focus states, contrast, and consistent vocabulary-card proportions.
4. Test PWA installation and offline behavior using `npm.cmd run preview`.
5. Only after the core experience is validated, proceed with review scheduling, audio, and A1 curriculum expansion.
