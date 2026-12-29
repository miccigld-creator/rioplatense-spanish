# Rioplatense Spanish

An installable, offline-capable beginner Spanish learning app for everyday Buenos Aires Spanish. The teaching language is English; the target language is Rioplatense Spanish with consistent **voseo**.

> **Project status:** MVP foundation with eleven authored beginner lessons. The app has local progress storage, deterministic answer checking, PWA installation metadata, and a generated offline precache manifest. AI tutoring, accounts, cloud synchronization, audio, and production deployment are not included.

## Learning approach

The course uses a structured retrieval loop rather than a single explanation followed by translation drills:

1. Focused learning objectives, each with a short explanation, relevant table rows, and examples.
2. Vocabulary introduced one word at a time before it appears in exercises.
3. Practice that alternates recognition, typed recall, and contextual application.
4. A separate mixed test with optional progressive clues. Clue-assisted and unaided results are tracked separately.
5. Spaced review: first review after one day, then 3, 7, 14, 30, and 60-day intervals after successful retrieval. A missed review resets the next interval to one day.

The course currently contains eleven connected beginner topics:

1. Personal pronouns — including `vos` and `ustedes`.
2. `SER` — singular/plural forms, identity, and profession.
3. `ESTAR` — singular/plural forms, location, and states.
4. `IR` — movement, destinations (`ir + a`), and `al`.
5. `TENER` — possession and expressions such as `tener hambre`, plus cumulative review of earlier verbs.
6. Articles and nouns — grammatical gender, definite and indefinite articles, and plural forms.
7. Adjective agreement — gender and number agreement in descriptions.
8. Questions and negation — yes/no questions, question words, and negative statements.
9. Regular `-AR` verbs — present-tense endings with Buenos Aires voseo.
10. Regular `-ER` and `-IR` verbs — present-tense endings and their different nosotros forms.
11. Everyday irregular verbs — common forms of `hacer`, `querer`, and `poder`.

Lesson completion schedules vocabulary cards plus practice and test prompts for retrieval. Due prompts appear in the Review screen and are answered with typed recall. The schedule is stored locally and works offline.

## Requirements

- Node.js **22.12.0 or newer** (Node 22 LTS recommended).
- npm 10 or newer.
- Internet access for the initial dependency installation. The learning experience itself does not require an internet connection after the PWA has been installed and its first successful online load has completed.

## Run locally — Windows PowerShell

```powershell
Set-Location C:\Projects\rioplatense-spanish
npm.cmd ci
npm.cmd run check
npm.cmd run dev
```

Open the local URL printed by Vite. `npm run dev` is the hot-reload development server. Service-worker/offline behavior should be checked against the production build, not the Vite development server.

To preview the production build locally after `npm.cmd run check`:

```powershell
npm.cmd run preview
```

`package-lock.json` is committed. Use `npm ci` for clean, reproducible installs. No automated CI workflow is enabled; run tests and the production build locally with `npm run check`. New lessons default to a validated `standard-staged` content contract; the 100 published A1 lessons remain on the legacy contract until migrated. See `docs/CURRICULUM_SCHEMA.md` for the canonical story and translation registry rules.

## Commands

| Command | Purpose |
|---|---|
| `npm.cmd run dev` | Start local Vite development server |
| `npm.cmd run test` | Run Node.js unit and curriculum tests |
| `npm.cmd run build` | Type-check and create the production build in `dist/` |
| `npm.cmd run check` | Run tests, then the production build |
| `npm.cmd run preview` | Serve the production build locally |
| `npm.cmd run deploy` | Build and deploy the configured Worker with Wrangler |

## Offline behavior

The production build generates `precache-manifest.json` containing the built HTML, JavaScript, CSS, manifest, and icon assets. The service worker downloads those files during installation and serves them from Cache Storage when offline. Progress is stored locally using IndexedDB, with localStorage as a fallback.

Limitations:

- Progress is local to the browser and device. There is no account or cross-device synchronization.
- Clearing site data removes local progress.
- AI features, remote audio, and any future network-backed functions will require connectivity unless they are explicitly designed for offline use.
- Test offline support using a production preview or deployed Worker after the service worker has installed successfully.

## Technology

- React 19 + TypeScript
- Vite 8
- Lucide React icons
- Node's built-in test runner
- PWA manifest + custom service worker + Cache Storage
- IndexedDB with localStorage fallback
- Cloudflare Workers Static Assets via Wrangler

## Project structure

```text
.
├── docs/                     # Architecture, curriculum, state, roadmap
├── public/                   # PWA icon, manifest, service worker
├── src/
│   ├── App.tsx               # Application UI and learning flow
│   ├── answer-check.ts       # Deterministic answer normalization/checking
│   ├── data.ts               # Lesson content, vocabulary, exercises with stable IDs
│   ├── curriculum.ts         # CEFR levels, chapters, units, concepts and lesson plans
│   ├── course-story.ts       # One canonical, ordered A1 story timeline and cast registry
│   ├── translation-registry.ts # Stable contextual English meanings for Spanish words and phrases
│   ├── exercise-clues.ts     # Progressive clues and practice clue scaffolds
│   ├── curriculum-validation.ts # Whole-course story, teaching-contract and sequencing validator
│   ├── CourseOutline.tsx     # Hierarchical course navigation
│   ├── ipa.ts                # Contextual Buenos Aires phonetic IPA engine for taught vocabulary/forms
│   ├── main.tsx              # Application entry point and SW registration
│   ├── design-tokens.css     # Semantic visual design tokens and theme
│   ├── storage.ts            # Local progress persistence
│   └── styles.css            # Responsive application styles
├── tests/                    # Unit and curriculum tests
├── AGENTS.md                 # Instructions for future coding sessions
├── CONTRIBUTING.md
├── package.json
└── wrangler.jsonc            # Isolated Worker configuration
```

## Source of truth and branch policy

GitHub is the intended source of truth. The canonical branch is **`main`**. This project is deliberately maintained on one branch; do not create `develop`, feature, or release branches unless the owner explicitly changes this rule.

Before changing code in a new conversation:

1. Read `AGENTS.md` and `docs/PROJECT_STATE.md`.
2. Fetch the GitHub repository and confirm the working tree and branch.
3. Treat committed GitHub files as authoritative. Do not reconstruct the project from old chat messages or generated ZIP files.
4. Run `npm.cmd run check` locally before and after material changes where the environment permits.
5. Update `docs/PROJECT_STATE.md`, `docs/ROADMAP.md`, and relevant technical/content documentation when behavior or scope changes.
6. Commit directly to `main`; never silently discard user changes.

GitHub `main` is the canonical source of truth. See `docs/PROJECT_STATE.md` for the current implementation and verification status.

## Cloudflare deployment

The Wrangler configuration names a **separate Worker**: `rioplatense-spanish`. It has no custom-domain route configured. Deploying it will not be a deployment to the user's existing website or its domain.

```powershell
npx wrangler login
npm run deploy
```

Review `docs/DEPLOYMENT.md` before deployment. Do not add a custom domain, DNS record, route, or Pages project for this app unless specifically requested.

## Documentation index

- [`AGENTS.md`](./AGENTS.md) — rules for future AI coding sessions.
- [`docs/PROJECT_STATE.md`](./docs/PROJECT_STATE.md) — canonical new-conversation handoff and verified status.
- [`docs/GITHUB_BOOTSTRAP.md`](./docs/GITHUB_BOOTSTRAP.md) — create the empty remote and push the prepared single-branch history.
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — application structure and offline/data flow.
- [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) — semantic tokens, visual rules, and copy rendering conventions.
- [`docs/CURRICULUM.md`](./docs/CURRICULUM.md) — lesson content and dialect rules.
- [`docs/CURRICULUM_ARCHITECTURE.md`](./docs/CURRICULUM_ARCHITECTURE.md) — levels, chapters, units and learning outcomes.
- [`docs/TEACHING_STANDARDS.md`](./docs/TEACHING_STANDARDS.md) — global teacher method, cumulative learning and progressive clues.
- [`docs/CURRICULUM_SCHEMA.md`](./docs/CURRICULUM_SCHEMA.md) — machine-readable content model and validation contract.
- [`docs/ROADMAP.md`](./docs/ROADMAP.md) — staged development plan.
- [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) — isolated Cloudflare Worker deployment.
- [`CONTRIBUTING.md`](./CONTRIBUTING.md) — development and commit workflow.
