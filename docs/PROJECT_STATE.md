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
- English explanations, Argentine voseo examples, conjugation tables, vocabulary cards, translation exercises, deterministic answer checking, and correction explanations.
- Progress and recent mistakes stored locally in IndexedDB, with localStorage fallback.
- PWA manifest and custom service worker with generated precache manifest.
- Cloudflare Wrangler configuration for an isolated Worker named rioplatense-spanish, without custom-domain routes.
- Exact dependency versions and npm install-script approvals for esbuild and workerd are recorded in package files.

## Current UI

- Rebuilt `src/styles.css` as one visual system instead of layering overrides over legacy styles.
- Bright, restrained palette: very light green-grey canvas, white surfaces, dark readable text, deep green primary actions, and pale green/blue/sand/clay supporting tints.
- Simplified navigation markup: removed redundant breadcrumb text, placeholder profile avatar, and footer marketing copy.
- Desktop uses a centered content column beside a light navigation rail; mobile uses a dismissible navigation drawer.
- The Rule → Words → Practice lesson path and all existing lesson interactions remain in place.
- Vocabulary cards use responsive aspect ratios with minimum heights: 1.28:1 desktop, 1.18:1 tablet, and 1.08:1 narrow mobile.
- Typography uses only local system fonts. No external font/CDN request was added, preserving offline rendering.
- Representative palette contrast pairs were checked against the 4.5:1 WCAG AA normal-text threshold; rendered-page accessibility still requires browser QA.
- Design decisions and acceptance checks are documented in `docs/UI_RESEARCH.md` and `docs/ARCHITECTURE.md`.

## Verification status

- The prior code baseline passed `npm.cmd test` (8 tests) and `npm.cmd run build` before this visual rebuild.
- The current UI rebuild has not yet been tested in the owner's local environment or visually inspected in a browser.
- GitHub Actions CI is configured to run `npm run check` on pushes to `main`; inspect the run for the current head before claiming test success.
- No production deployment has been performed.

## Known limitations

- No AI tutor or Gemini integration.
- No generated illustrations or audio.
- No accounts, cloud database, or cross-device synchronization.
- Offline behavior still needs testing against the production preview on desktop and mobile.
- Full rendered accessibility and layout checks remain outstanding.

## Immediate next steps

1. Pull the latest main and run `npm.cmd ci` followed by `npm.cmd check`.
2. Inspect the home screen, Rule, Words, Practice, Vocabulary, and Progress views at 1280px desktop, tablet, and 390px mobile widths.
3. Check for clipping, horizontal scrolling, focus states, contrast, and consistent vocabulary-card proportions.
4. Test PWA installation and offline behavior using `npm.cmd run preview`.
5. Only after the core experience is validated, proceed with review scheduling, audio, and A1 curriculum expansion.
