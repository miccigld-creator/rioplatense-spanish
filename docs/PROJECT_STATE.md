# Project state and new-conversation handoff

**Updated:** 2026-12-17  
**Application version:** 0.1.0  
**Canonical branch:** `main` (single-branch policy)  
**Repository status:** local Git repository initialized on `main` with one root commit; GitHub remote not yet created/connected.

## Start here in a new conversation

The project is a beginner English-to-Rioplatense-Spanish PWA. Treat this Git repository as the sole source of truth. Read this file, `AGENTS.md`, `README.md`, and the relevant docs before proposing or applying changes. Do not use old chat history as a substitute for inspecting the current code.

User's project constraints:

- Target dialect: everyday Buenos Aires / Rioplatense Spanish.
- Use voseo: `vos`, `sos`, `tenés`, `estás`, `podés`, `decime`.
- Teaching instructions and grammar explanations: English.
- Learning sequence: grammar first, then complete vocabulary, examples, then exercises. Never test an unintroduced word or grammar concept.
- GitHub is intended to be the source of truth.
- Maintain one branch only: `main`.
- Do not attach this app to the user's existing Cloudflare website, domain, DNS, or routes. The app's isolated Worker name is `rioplatense-spanish`.

## Current implemented scope

- React + TypeScript + Vite single-page app.
- Five lessons: personal pronouns, SER, ESTAR, IR, TENER.
- English explanations, Argentine voseo examples, conjugation tables, vocabulary cards, translation exercises, authored accepted answers, and feedback explanations.
- Answer normalization ignores capitalization, punctuation, and accent differences; it does not ignore word order or conjugation.
- Progress and recent mistakes stored locally in IndexedDB, with localStorage fallback.
- PWA manifest and custom service worker.
- Vite build plugin emits a precache manifest so the built JavaScript and CSS can be cached during service-worker installation.
- Automated tests for answer checking and curriculum structure.
- Cloudflare Wrangler config for a separate Worker without custom-domain routes.

## Verified in this work session

- `npm test`: **8 tests passed, 0 failed**.
- `npm install`: **not completed**. The package registry request failed with DNS `EAI_AGAIN` and the command timed out in this environment. No `package-lock.json` was generated.
- `npm run build`: **not run successfully** because dependencies could not be installed. Do not describe the production build as verified.
- GitHub: connected account identified as `miccigld-creator`. The available GitHub connection can list repositories and read/write repository contents, but it does not expose a create-repository operation. No repository named `rioplatense-spanish` was present in the accessible repository list.

## Bootstrap tasks still required

1. Create a new **private, empty** GitHub repository named `rioplatense-spanish` under `miccigld-creator`. Do not add a README, license, or `.gitignore` on GitHub; those files already exist locally. Keep the default branch `main` and do not create other branches.
2. Add the GitHub remote and push the prepared local `main` branch.
3. On a machine with npm registry access, run `npm install`, verify `npm test` and `npm run build`, then commit the generated `package-lock.json` to `main`.
4. Check the GitHub Actions CI run. It currently uses `npm install` because the bootstrap lockfile does not exist yet; after `package-lock.json` is committed, change CI and setup docs to use `npm ci`.
5. Only after build and CI pass, test PWA install/offline behavior against `npm run preview`.

## Known limitations / not implemented

- No AI tutor or Gemini integration.
- No audio, speech recognition, generated illustrations, accounts, cloud database, or cross-device synchronization.
- No production deployment has been performed.
- No custom domain or subdomain is configured.
- The production build has not yet been verified in this environment because npm dependency installation was blocked.
- Vocabulary uses small symbols/emojis; generated image assets are not yet included.

## Immediate next task

Complete GitHub repository bootstrap and commit the package lockfile. Then run the first clean build, fix any compiler/runtime issues, and validate installation plus offline mode. Do not add new lessons until the foundation build and PWA behavior are verified.
