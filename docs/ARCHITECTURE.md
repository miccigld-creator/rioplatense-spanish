# Architecture

## Overview

The MVP is a client-side React single-page application built with Vite and TypeScript. It has no application server, authentication, API, or external model dependency. This is deliberate: core lessons and practice should continue working without a network connection.

## Runtime components

- `src/App.tsx` — navigation, lesson display, card interactions, exercise workflow, and progress reporting.
- `src/data.ts` — the original eleven authored lesson bodies. Content is code-reviewed and bundled with the app.
- `src/expanded-a1-lessons.ts` — the 89 additional A1 lesson bodies and their stable-ID keyed, individually authored objective plans.
- `src/ipa.ts` — curated phoneme-level dictionary and spelling-to-sound fallback, followed by contextual phonetic rendering for lesson vocabulary, examples and verb forms; the UI displays square-bracketed surface IPA without a network service.
- `src/answer-check.ts` — deterministic normalization and exact matching against authored acceptable answers.
- `src/vocabulary-glossary.ts` — accent-preserving Spanish term keys and canonical English glosses shared across lesson vocabulary records.
- `src/lesson-pedagogy.ts` — lesson-specific first-use grammar explanations and supplemental translated model examples for the A1 course.
- `src/course-story.ts` — the single ordered story timeline, registered recurring characters, participant references and settings.
- `src/translation-registry.ts` — stable word/phrase translation IDs, contextual English meanings, first-use sequence and renderer matching.
- `src/storage.ts` — IndexedDB persistence with localStorage fallback, per-objective lesson checkpoints, and spaced-review items.
- `src/review.ts` — deterministic review scheduling and interval progression.
- `src/main.tsx` — app bootstrap, stylesheet order, and production-only service-worker registration.
- `src/design-tokens.css` — semantic color, typography, spacing, radius, shadow, motion, and layout tokens plus the app-wide component theme.
- `src/styles.css` — structural component layout and responsive behavior; visual skins consume the design-token layer.
- `public/manifest.webmanifest` — install metadata.
- `public/sw.js` — cache-first offline app shell and assets.
- `vite.config.ts` — creates `precache-manifest.json` from the final Vite output.

## Data flow

1. App startup reads saved progress from IndexedDB.
2. The curriculum is loaded from the bundled `lessons` array. The 89 expanded lessons use two individually authored, action-led objectives each; a missing objective plan throws during lesson construction rather than silently generating generic copy.
3. The student reads objective-specific grammar notes and translated model examples, then works through vocabulary one item at a time. Each card presents the English meaning first; the learner types a Spanish answer or explicitly reveals the answer with a 3D flip. The Spanish side shows square-bracketed phonetic IPA beneath the target and retains the English gloss. The transcription engine applies the Buenos Aires teaching model's predictable [b d̪ ɡ] versus [β̞ ð̞ ɣ̞] alternation, nasal place assimilation before voiced stops, and context across unbroken word boundaries. Punctuation breaks reset connected-speech context.
   The standalone Vocabulary page keeps one card per distinct Spanish target and retains its first curriculum occurrence. Lesson-specific vocabulary sequences retain repeated teaching appearances. Theme, topic, and deck-size filters update the active standalone deck automatically. Remix reshuffles that deck without changing its selected card membership.
4. Vocabulary guesses are checked against authored slash-separated alternatives. Answer normalization ignores case, basic punctuation and repeated whitespace but preserves Spanish accent marks; `esta` and `está`, `el` and `él`, and `que` and `qué` are distinct. Correct answers flip to the Spanish side; incorrect answers can be retried or revealed. The answer field remains editable after a reveal; typing again hides the answer and resets the current word for a fresh attempt. Keyboard flow: Enter checks, Ctrl+Enter reveals, Enter or ArrowRight advances after an answer/reveal, ArrowLeft returns to the previous word, and Space flips the card when it has focus. Focus stays in the answer field between words. Lesson exercises use the same accent-sensitive deterministic matching against authored accepted answers.
5. In lesson Practice, Enter submits the translation, Shift+Enter inserts a newline, and focus moves to Continue after feedback so Enter can advance. Focus returns to the answer field for the next exercise or after retry.
6. The current lesson ID and a separate checkpoint per lesson are written locally. A checkpoint includes the active stage, current vocabulary card and recall state, current practice question, typed answer, and feedback. Refreshing restores the last active lesson and its exact checkpoint. Completed lessons unlock direct navigation to Rule, Words, and Practice.

No student answer is sent to a server in this version.

## Offline lifecycle

- Vite emits hashed JS/CSS assets during the production build.
- The custom Vite plugin writes their public paths to `precache-manifest.json`.
- On service-worker installation, `public/sw.js` downloads that manifest and caches the application shell plus all emitted build assets.
- Increment the `CACHE_NAME` version in `public/sw.js` whenever a production build changes the precache contents. This changes the worker script, triggers browser installation of a new cache, and lets activation remove the previous app cache; otherwise an installed worker can continue serving the old app shell.
- On activation, older caches owned by this app are removed. Other cache namespaces are left untouched.
- Same-origin GET requests use the cache first. A navigation request falls back to `/index.html` when the network is unavailable.

The offline guarantee applies to a successful production build and successful service-worker installation. Test this using a production preview or deployed Worker, not Vite's development server.

## Persistence

IndexedDB database: `rioplatense-learning`  
Object store: `app-state`  
Key: `progress`

The recovery mirror in localStorage uses the same `progress` key and is written synchronously before the queued IndexedDB write. A monotonic `savedAt` value lets startup select the newest copy if a refresh interrupts an IndexedDB transaction. Older progress records are normalized with empty checkpoint defaults. Data is device- and browser-specific. There is no cross-device sync service.

## Hosting boundary

`wrangler.jsonc` defines a separate Worker named `rioplatense-spanish` and serves `dist/` as static assets. It does not define custom-domain routes, DNS records, or bindings to the user's existing website. Deploying this app is a separate operation and should not modify other Cloudflare projects.

## Future extension points

- Audio: add local audio files or a deliberately selected offline-capable playback strategy.
- AI tutor: add a Worker API proxy, store provider credentials as Worker secrets, apply rate limits, and keep deterministic exercise checking available offline.
- Sync: add authentication and a remote data model only after local persistence has stable schemas and migration handling.

## Visual system

- `src/design-tokens.css` is the source of truth for semantic visual values. It is imported after `src/styles.css` so token-driven component skins override legacy declarations consistently.
- The theme uses a graphite canvas and surfaces, near-white main text, and cool grey secondary text. Blue is reserved for interactive accents; green indicates success/completion; amber and muted red indicate caution and incorrect states.
- Tokens cover semantic colors, typography, spacing, radii, shadows, motion, focus, and responsive layout dimensions. New components must use named tokens rather than adding one-off colors or component-specific font stacks.
- Mixed English teaching copy uses explicit `[[Spanish term]]` markers. The translation registry preserves accents and distinguishes words from phrases. The Learn renderer shows first-use meanings directly and exposes previously taught meanings in accessible hover/focus/tap tooltips. Exercise choices and accepted answers stay unmarked so deterministic answer checking receives exact authored values.
- Contrast targets are documented in `docs/UI_RESEARCH.md`; verify the rendered interface, not only individual token pairs.
- The app uses local system fonts only; the offline-first shell must not depend on a font CDN.
- Lesson content uses a wider desktop canvas while reading-heavy copy remains line-length constrained.
- Vocabulary is taught as a sequential deck rather than a grid dump. Cards use perspective and a 3D Y-axis flip, show English on the front and Spanish on the back, support typed active recall, keyboard-first Enter/Ctrl+Enter/arrow-key navigation, and require an attempt or explicit reveal before moving forward.
- The standalone Vocabulary page reuses the same sequential deck. Cards remain keyboard-focusable, touch-friendly, responsive, and respect reduced-motion preferences.
- Lesson teaching is objective-based rather than one long rule page. Practice deliberately changes retrieval mode; a mixed test with optional progressive clues follows it. The review scheduler stores question prompts and accepted answers locally and does not require network access.
- Layout changes must preserve focus visibility, touch target sizes, reduced-motion preferences, and readable foreground/background contrast.


## Curriculum architecture, story and validation

- `src/curriculum.ts` defines the CEFR levels, chapters, units, concept inventory, lesson outcomes, prerequisites, introduced concepts and deliberate cumulative reuse.
- `src/course-story.ts` owns the single 100-event A1 timeline. Lesson and objective records reference canonical story event IDs; objectives cannot create participants or settings outside that scene.
- `src/translation-registry.ts` owns stable contextual English meanings for vocabulary cards, conjugated table forms and `Lesson.translations` entries. The same registry supplies first-use language panels, later-appearance tooltips and token-level validation.
- `src/data.ts` and `src/expanded-a1-lessons.ts` hold lesson bodies and stable exercise IDs.
- `src/exercise-clues.ts` provides progressive test clues and practice clue scaffolds. Clues reveal one at a time; the full answer is never shown as a clue.
- `src/curriculum-validation.ts` validates hierarchy placement, concept ordering, cumulative reuse, explicit story participant links, cast introductions, objective scene references, translation IDs, Spanish token translation coverage, new-lesson teaching contracts, stable exercise IDs and clue coverage across the full curriculum.
- `src/CourseOutline.tsx` displays levels, collapsible chapters, collapsible units and the selected unit's lessons. It never expands the entire lesson catalogue at once.
- Progress records both clue-assisted attempts and clue-assisted correct answers. The progress screen reports unaided accuracy separately from overall accuracy.

The application has one lesson flow: Learn → Words → Practice → Test. All 100 existing lessons are currently marked `legacy-staged` while their content is migrated. New lesson IDs default to `standard-staged` and must satisfy the stricter objective-level contract. The contract links models and exercises but does not claim the UI currently interleaves an exercise immediately after every objective. Chapter examinations and concept-driven remediation remain future capabilities.

Validation is deterministic and offline. It can prove IDs, links, ordering, declared translations and structural completeness. It cannot prove that a story is causally coherent, a translation is the right meaning in context, a Spanish phrase is natural, or a lesson is understandable to a beginner. Those require human editorial review.
## Phonetic transcription conventions

- The engine stores curated lexical forms and spelling-to-sound output as a phoneme-level base, then applies predictable phonetic rules before display.
- User-facing output uses square brackets `[ ]` for phonetic realizations. Slashes `/ /` are reserved for phonemic categories in explanatory text; the UI no longer presents every written B/V, D, or G as the same literal stop sound.
- /b d ɡ/ are rendered as [b d̪ ɡ] utterance-initially and after a homorganic nasal; /d/ is also a stop after /l/. Elsewhere the teaching model renders [β̞ ð̞ ɣ̞].
- Nasals assimilate to a following voiced stop: [m] before [b], [n̪] before [d̪], and [ŋ] before [ɡ]. Context carries across spaces unless punctuation marks a break.
- The transcription is a practical broad-phonetic learner model, not narrow phonetic analysis of an individual speaker. Gradient lenition, final-/d/ deletion, variable coda-/s/ weakening, and full intonation/rhythm are not encoded. Buenos Aires speakers show variation in the degree of voiced-stop lenition.
- References: José Ignacio Hualde, “Consonantes oclusivas,” *Los sonidos del español* (Cambridge University Press, 2013), https://doi.org/10.1017/CBO9780511719943.010; Bethany MacLeod, “Place of articulation asymmetry in the lenition of voiced stops in Buenos Aires Spanish,” *Hispanic Studies Review* 4(2), 2020, pp. 101–120, https://hispanicstudiesreview.cofc.edu/article/34077-place-of-articulation-asymmetry-in-the-lenition-of-voiced-stops-in-buenos-aires-spanish; Laura Colantoni et al., “Evidence-Based Design Principles for Spanish Pronunciation Teaching,” *Frontiers in Communication*, 2021, https://doi.org/10.3389/fcomm.2021.639889.
