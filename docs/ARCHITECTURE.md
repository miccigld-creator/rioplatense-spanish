# Architecture

## Overview

The MVP is a client-side React single-page application built with Vite and TypeScript. It has no application server, authentication, API, or external model dependency. This is deliberate: core lessons and practice should continue working without a network connection.

## Runtime components

- `src/App.tsx` — navigation, lesson display, card interactions, exercise workflow, and progress reporting.
- `src/data.ts` — authored curriculum data. Content is code-reviewed and bundled with the app.
- `src/answer-check.ts` — deterministic normalization and exact matching against authored acceptable answers.
- `src/storage.ts` — IndexedDB persistence with localStorage fallback.
- `src/main.tsx` — app bootstrap and production-only service-worker registration.
- `public/manifest.webmanifest` — install metadata.
- `public/sw.js` — cache-first offline app shell and assets.
- `vite.config.ts` — creates `precache-manifest.json` from the final Vite output.

## Data flow

1. App startup reads saved progress from IndexedDB.
2. The curriculum is loaded from the bundled `lessons` array.
3. The student reads grammar notes and examples, then reveals lesson vocabulary cards.
4. A submitted answer is normalized and compared with that exercise's authored accepted-answer list.
5. Attempts, correct count, completed lesson IDs, and recent mistakes are written locally.

No student answer is sent to a server in this version.

## Offline lifecycle

- Vite emits hashed JS/CSS assets during the production build.
- The custom Vite plugin writes their public paths to `precache-manifest.json`.
- On service-worker installation, `public/sw.js` downloads that manifest and caches the application shell plus all emitted build assets.
- On activation, older caches owned by this app are removed. Other cache namespaces are left untouched.
- Same-origin GET requests use the cache first. A navigation request falls back to `/index.html` when the network is unavailable.

The offline guarantee applies to a successful production build and successful service-worker installation. Test this using a production preview or deployed Worker, not Vite's development server.

## Persistence

IndexedDB database: `rioplatense-learning`  
Object store: `app-state`  
Key: `progress`

The fallback key in localStorage is also `progress`. Data is device- and browser-specific. There is no migration/sync service yet.

## Hosting boundary

`wrangler.jsonc` defines a separate Worker named `rioplatense-spanish` and serves `dist/` as static assets. It does not define custom-domain routes, DNS records, or bindings to the user's existing website. Deploying this app is a separate operation and should not modify other Cloudflare projects.

## Future extension points

- Audio: add local audio files or a deliberately selected offline-capable playback strategy.
- AI tutor: add a Worker API proxy, store provider credentials as Worker secrets, apply rate limits, and keep deterministic exercise checking available offline.
- Sync: add authentication and a remote data model only after local persistence has stable schemas and migration handling.

## Visual system

- `src/styles.css` owns the visual tokens, typography, responsive layouts, and component styles.
- The current theme uses a monochrome neutral charcoal/graphite canvas and surfaces, near-white main text, and grey secondary text. Large backgrounds and vocabulary cards are not green- or blue-tinted. Blue is reserved for interactive accents; green is reserved for success/completion states.
- Contrast targets are documented in `docs/UI_RESEARCH.md`; verify the rendered interface, not only individual token pairs.
- The app uses local system fonts only; the offline-first shell must not depend on a font CDN.
- Vocabulary cards use responsive aspect ratios and minimum heights to keep card proportions usable across desktop, tablet, and phone widths.
- Layout changes must preserve focus visibility, touch target sizes, reduced-motion preferences, and readable foreground/background contrast.
