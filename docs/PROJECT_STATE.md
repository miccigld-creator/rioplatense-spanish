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

## Baseline verified by the owner on 2026-12-17

- npm.cmd ci: succeeded.
- npm.cmd test: 8 passed, 0 failed.
- npm.cmd run build: succeeded; TypeScript and Vite production build passed.
- npx.cmd wrangler --version: Wrangler 4.173.1.
- GitHub main is synchronized and the local working tree was clean after the dependency lockfile commit.

## UI redesign in this commit

- Reworked the home screen around the next lesson, a single progress indicator, and the course list.
- Replaced the dense multi-column lesson page with Rule → Words → Practice stages.
- Added a persistent three-step indicator and lesson progress bar.
- Practice hints are collapsed until requested.
- Increased global typography, form size, buttons, navigation, and vocabulary card readability.
- Added docs/UI_RESEARCH.md with competitor references and design decisions.

## Known limitations

- No AI tutor or Gemini integration.
- No generated illustrations or audio.
- No accounts, cloud database, or cross-device synchronization.
- No production deployment has been performed.
- Offline behavior still needs testing against the production preview on desktop and mobile.
- This UI redesign has not yet been visually inspected by the owner at desktop and mobile widths. Request screenshots and fix concrete issues rather than assuming visual quality from code alone.

## Immediate next steps

1. Pull the latest main and run npm.cmd ci, npm.cmd test, and npm.cmd run build.
2. Inspect the redesigned home and all three lesson stages at desktop and mobile widths.
3. Fix any real layout, typography, accessibility, or interaction defects reported from the browser.
4. Test PWA installation and offline behavior using npm.cmd run preview.
5. Only after the core experience is validated, proceed with review scheduling, audio, and A1 curriculum expansion.