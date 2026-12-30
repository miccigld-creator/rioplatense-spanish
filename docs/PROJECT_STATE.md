# Project state and new-conversation handoff

Updated: 2026-12-29
Application version: 0.1.0

Current direction: the course has no overarching story or fixed fictional cast. Lesson objectives use short, independent practical contexts; grammar sequence, vocabulary, practice, tests and Buenos Aires Rioplatense language remain.

## Course narrative removal and curriculum foundation — 2026-12-29

- Work is on the separate branch `curriculum-system-foundation`. The maintained `main` branch has not been modified or merged.
- Removed the continuing course plot, recurring-character registry, story panel, story metadata and narrative-specific curriculum validation. Every objective now uses a standalone practical situation.
- Added `src/translation-registry.ts` for vocabulary-card meanings, contextual phrase meanings, common conjugated table forms, dictionary verb forms and optional lesson-authored translations. Phrase and component-word entries remain separate.
- Updated the Learn and exercise renderers to show first-use translations and accessible later-appearance tooltips. Tooltip access supports hover, keyboard focus and tap/click; selection controls use non-nested passive tooltip content.
- Added strict `standard-staged` validation for new lessons: stable objective IDs, standalone situations, explicit translation IDs, translated models, linked guided practice, application and cumulative review, plus Spanish-token translation coverage in models, tables, vocabulary, choices, word banks and accepted answers.
- New expanded lesson IDs default to `standard-staged`. The 100 published lessons remain `legacy-staged` until their content is migrated; they are not being represented as fully translation-audited.
- Added regression tests for standalone situations, translation registry coverage, token coverage and the new lesson authoring contract. Retired the course-story tests and module.
- Updated `README.md`, `docs/ARCHITECTURE.md`, `docs/CURRICULUM_SCHEMA.md`, `docs/TEACHING_STANDARDS.md` and `docs/ROADMAP.md`.
- Verification: **not run**. This work session used GitHub file operations; the local Windows working tree and Node toolchain were not available, and GitHub DNS resolution from the execution container failed. Do not assume TypeScript compilation or tests pass until `npm.cmd run check` succeeds locally.
- No GitHub Actions workflow was added because repository policy explicitly prohibits automated CI. No Cloudflare deployment or site configuration was changed.
- Next steps: pull the branch, run `npm.cmd run check`, fix every reported failure, complete desktop/tablet/mobile tooltip QA, then review and merge only after verification. The published 100 lessons still need a content-quality pass; removing the plot does not itself fix every unclear or unnatural exercise.


## Vocabulary gloss regression follow-up — 2026-12-25

- The learner ran `npm.cmd run check` after pulling the vocabulary article changes: **131 tests passed, 1 failed**. The failure was in `tests/vocabulary-library.test.mjs`, which still asserted the old glosses `encounter / meeting` and `meeting / gathering` for the Spanish labels `el encuentro` and `la reunión`.
- The canonical glossary now correctly supplies the English definite article for both noun phrases. Updated the two stale test expectations; this is a test-only correction and does not change lesson data or runtime behavior.
- Fix committed directly to `main`: `d45adbddc7f5412fb2a5664f5236d9635af10c6d`. The corrected suite has not yet been rerun locally; do not claim the build passed until `npm.cmd run check` completes successfully.

## Vocabulary article consistency — 2026-12-25

- Standardized English glosses for the full vocabulary-card set. Spanish noun cards beginning with `el/la/los/las` now include the natural English definite article where required, for example `el estudiante` → “the student”, `la madre` → “the mother” and `los padres` → “the parents”.
- Preserved natural English exceptions where a direct “the” would be wrong or misleading: language names, cash, hair, dinner and weekday expressions such as `el lunes` → “on Monday”.
- Lesson 19 now explicitly distinguishes the vocabulary phrase `el estudiante` (“the student”) from the profession statement `él es estudiante` (“he is a student”). Lesson 20's family-member prompts now ask for the full article-bearing phrase.
- Added a regression test for article-bearing vocabulary glosses and the student/profession distinction. A static source scan inspected 492 vocabulary entries and found no remaining article-gloss failures.
- The learner's first local `npm.cmd run check` after this change reported **131/132 tests passing**. The only failure was a stale vocabulary-library assertion that still expected the old article-free glosses for `el encuentro` and `la reunión`; the production build did not start because the test stage failed. Updated both expected values to `the encounter / the meeting` and `the meeting / gathering` in commit `d45adbddc7f5412fb2a5664f5236d9635af10c6d`. The corrected test suite and production build still need a fresh local run. No browser QA or deployment was performed.

## Full A1 content audit — 2026-12-21

- Completed a manual source-level content review of the 99 active A1 lessons other than source ID 17 (course Lesson 08, “Nationalities”). Coverage is listed by published unit in `docs/CURRICULUM_AUDIT.md`.
- The review compared the lesson's objectives, grammar explanations, examples, vocabulary, story beat, objective scenarios, Practice and Test prompts, accepted answers, explanations and progressive clues against Buenos Aires Rioplatense usage, learner level and prerequisite sequence.
- Confirmed corrections include the reversed finite-verb/infinitive instruction in Lesson 11; missing gender guidance for `encantado/encantada`; a not-yet-taught `la pareja` reference in Lesson 20; missing plural `nuestros/nuestras` teaching and the omitted “their” meaning of `su/sus` in Lesson 21; scenario/story mismatches in Lessons 12, 23 and 68; an overbroad singular/plural claim in Lesson 51; an unmodelled `algunas` in Lesson 52; the incorrect plural rule for `azul` in Lesson 66; missing complete modelling of `cuáles` in Lesson 71; ambiguous `nunca` order in Lessons 74 and 87; the incomplete verb definition in Lesson 85; an untaught time-expression distractor in Lesson 84; and an overlong three-part independent shopping task in Lesson 65.
- Lesson 69 now models the common `tiene el pelo largo` form and accepts both that form and the grammatical `tiene pelo largo` alternative.
- Lesson 08 / source ID 17 was checked separately after the Brazilian-nationality report. The task now explicitly instructs `ella + es`; the answer key accepts `ella es brasileña`, not `soy brasileña`.
- Added fifteen curriculum regression tests, including answer-key coverage for both Lesson 69 hair forms, and fetched the updated source and test files back from GitHub for static inspection. Updated `docs/TEACHING_STANDARDS.md` with grammar-scope rules for finite verbs, infinitives, plural forms and gender agreement.
- Final audit document commit: `b31e26f54831ab97e2ae6799ce3cc85283edefce` on `main`.

### Verification status after audit

- The learner's last reported local run was 115/116 tests on an earlier revision. The current audit revision and its added regression tests have not yet been run locally.
- The production build therefore has not been verified for this revision. Browser QA and deployment have not been performed.
- Next step: pull the latest `main` and run `npm.cmd run check`. Resolve every failing test before deploying.

## Final content-audit regression pass — 2026-12-21

- Added explicit **nunca before the verb** wording in Lessons 74 and 87 so those exercises test the taught order rather than silently rejecting a different grammatical order.
- Added “their” to the full meaning of `su/sus` in Lesson 21.
- Replaced the incomplete “action word” definition in Lesson 85 with a definition covering actions and states.
- Extended the expanded-lesson Test draft helper to accept more than one correct answer, used in Lesson 69 to accept both `mi hermana tiene el pelo largo` and `mi hermana tiene pelo largo`.
- The Lesson 08 regression check now accounts for the UI's [[ella]] highlighting in its prompt and explanation.
- Further audit corrections now also cover the Lesson 53 `cien/ciento` ranges; Lesson 65's shorter price question; Lesson 84's taught-only time distractors; Lesson 85's verb-recognition wording; and Lesson 87's explicit `normalmente` word order. The regression suite includes coverage for these changes. All source and test changes are committed on `main`, but still await the learner's local `npm.cmd run check`.

## First local check after curriculum audit — 2026-12-21

- The learner ran `npm.cmd run check` after pulling commit `5428633`. Six test modules could not load because a Lesson 69 explanation string contained an unescaped ASCII apostrophe in a single-quoted TypeScript literal (`someone's`). All six modules reported the same parser error at source line 499; this was one syntax defect, not six independent test failures.
- Corrected both Lesson 69 explanation strings to remove the apostrophe. The Test draft helper continues to accept the answer array required for both valid hair-description variants.
- Static review also caught that the Lesson 65 regression test omitted the question mark from its exact expected answer. Corrected the assertion to match `¿cuánto cuesta medio kilo de queso?`.
- The run reported 16 tests passing before the module-load failures. The corrected revision has not yet been run locally. The build did not start because the test stage failed.
- The syntax fix is in commit `64edf99d61d23523abbdae77a9adbb91b45eea70`; the exact-answer assertion fix is in commit `3c28136addf4cb868bc4d017680e8a0ed58231e9`. The audit report records the issue and current verification status.

## Second local check after curriculum audit — 2026-12-21

- The learner pulled commit `3e12e3d` and ran `npm.cmd run check`: all test modules loaded and **128 of 131 tests passed**. The three failures were in the objective-situation prefix test, the Lesson 65 scenario/application-answer check, and the Lesson 08 nationality regression. The production build did not run because the test stage failed.
- Lesson 68's first objective scenario began with the named character Ana, which the test's narrow opening-phrase pattern did not recognize. More importantly, its wording said a friend could not see the photo, while the lesson story says Ana cannot see it. The scenario now begins “When Ana cannot see a photo clearly...” and matches the story.
- Lesson 65's independent Test was intentionally shortened to the single question `¿cuánto cuesta medio kilo de queso?`, but the second objective still described the previous three-part exchange. Its objectives are now separated more accurately: the first covers requesting a product and asking about card payment; the second covers asking the price of a quantity. The second scenario and high-risk regression answer now match the price-only question.
- The Lesson 08 nationality source was correct. Because this lesson occurs in the guided part of the course, its application test is converted from `apply` to `build` by the normal progression logic. The regression now looks for either mode and still requires the exact answer `ella es brasileña`.
- Source changes: `e5c2e5e2d47260140c9696684c676313a7ced220`. Test changes: `fa1b54327ff27de5305faf37ad420c94f80a0724`. Both were committed to `main` and fetched back for static inspection.
- The learner must pull the latest `main` and rerun `npm.cmd run check`. The latest corrections have not yet been run locally; no test or build pass is claimed. No browser QA or deployment has been performed.

## Lesson 08 nationality perspective check — 2026-12-21

- Reviewed the current Lesson 08 source (lesson ID 17, “Nationalities”) after the learner questioned the task about a Brazilian woman.
- The authored mixed-test task now says “Use ella + es to say ‘She is Brazilian.’” and its sole accepted answer is `ella es brasileña`. The objective also contrasts `soy ruso` (I am Russian) with `ella es argentina` and warns learners not to use the speaker form when describing another person.
- Confirmed the correct Spanish distinctions: `soy brasileña` = “I am Brazilian” (a female speaker); `ella es brasileña` = “She is Brazilian”. The correct spelling is `brasileña`, with s, not `brazileña`.
- Added regression coverage requiring Lesson 08's Brazilian-woman application task to accept only `ella es brasileña`, with an explanation that shows `ella + es + brasileña`.
- Test-only commit: `abeb139304d4088181a2be2aa2282f07eed27b6d`.
- Verification status: the existing lesson source was fetched and inspected; the new regression test has not yet been run locally. No test pass, build pass, browser QA or deployment is claimed.

## Local verification follow-up — 2026-12-21 (Lesson 75 pronoun marker assertions)

- The learner reran `npm.cmd run check`: 115/116 tests passed. The Lesson 13 task correction and earlier punctuation assertions now pass.
- The remaining failure was in the Lesson 75 ambiguity regression test. The lesson source says “Include yo”; the lesson renderer correctly wraps the taught pronoun as `[[yo]]` in the runtime prompt so the UI can highlight it. Both the practice and mixed-test assertions incorrectly expected the unmarked form.
- Updated both assertions to check the rendered `Include [[yo]]` form. No lesson content or accepted answer changed.
- Test-only commit: `7165420b3ac138ee7d0f4654fb69a414db928d3e`.
- Verification status: test change committed on `main`; the learner must pull and rerun `npm.cmd run check`. The build did not run during the 115/116 test run. No passing suite, production build, browser QA or deployment is claimed.

## Local verification follow-up — 2026-12-21 (Lesson 13 introduction prompt)

- The learner reran `npm.cmd run check`: 115/116 tests passed. The prior punctuation regressions now pass; the remaining failure identified an actual ambiguity in Lesson 13's second mixed-test prompt.
- The prompt asked the learner to introduce themself as Ana but accepted only `soy ana`, even though the lesson also teaches `me llamo + name` as a valid way to introduce a name.
- Changed the task to explicitly require `soy + name`: “Use soy + name to introduce yourself as Ana.” Kept the intended answer `soy ana`.
- Strengthened the regression test to check both the required pattern and its exact accepted answer.
- Source commit: `d11d40224369e62e536b7809f274de2dc4ef14bc`; test commit: `8b26fd452ae27ca6a6f97b5be51c39fa14e994df`.
- Verification status: source and test updates are committed on `main` and await local verification. The learner's latest test run stopped at 115/116, so the build did not run. No pass, browser QA or deployment is claimed.

## Local verification follow-up — 2026-12-21 (quoted prompt assertions)

- The learner reran `npm.cmd run check` after the previous vocabulary-key fix: 115/116 tests passed. The only failure was in the application-prompt ambiguity regression test for Lesson 5, where the authored prompt correctly ends the quoted sentence with a period (`“You are thirsty.”`) but the test expected the closing quote immediately after `thirsty`.
- Confirmed the lesson wording is correct and still specifies direct address to Ana using `vos`; no curriculum copy or accepted answer needed changing.
- Updated the five quote-based assertions in `tests/curriculum.test.mjs` to check the complete quoted wording, including final periods or question marks. This also covers the nearby Lesson 5, 8, 9 and 10 assertions rather than leaving similar punctuation gaps.
- Test-only commit: `0d1c59d2d1e3d5685d1b61a69f6378ecddef0df3`.
- Verification status: the test and documentation changes are committed on `main`. The learner must pull and rerun `npm.cmd run check`; this revision has not yet been run locally. The production build did not execute during the 115/116 run because the test stage failed. No test pass, build pass, browser QA or deployment is claimed.

## Local verification follow-up — 2026-12-21

- The learner pulled the full-course ambiguity audit and ran `npm.cmd run check`: 114/116 tests passed. The build stage did not run because the test stage failed.
- Failure 1 exposed a real vocabulary-key collision: normalization lowercased both `Argentina` (country) and `argentina` (feminine nationality adjective), and the canonical glossary assigned the country gloss to both. The normalizer now gives the capitalized country a distinct internal key; the canonical glosses now distinguish `Argentine man`, `Argentine woman` and `Argentina`. The vocabulary-library regression test checks both cards remain distinct.
- Failure 2 was an over-strict regular expression that did not allow the period inside the quoted phrase “You are happy today.” The regression test now checks the exact displayed phrase including its punctuation.
- Vite reported an existing dev process on port 5173 (PID 13904). The existing server should be reused at `http://localhost:5173/`; stop that process only if a clean restart is required.
- Verification status: the fixes and regression tests are committed on `main` and fetched back for static inspection. The learner must rerun `npm.cmd run check` after pulling. No passing test suite or production build is claimed for the follow-up revision.


## Full-course exercise ambiguity correction — 2026-12-21

- Audited all 537 authored Practice and Test exercises across the 100 A1 lessons, comparing prompts with accepted answers, choices, explanations and hints.
- Corrected foundation tasks that omitted a destination or profession/location, confused first-person reporting with direct address using `vos`, or failed to state singular/formal address.
- Corrected group and gender constraints: mixed-group pronouns, male-friend recognition, the photographed grandfather/grandmother, the feminine profession form, mixed-gender friends and the group referenced by `quiénes`.
- Clarified short noun-phrase production, friend/formality contexts, a birthday question and an illogical square-location scenario.
- Narrowed questions where multiple constructions are valid: `soy` versus `me llamo`, `¿Cómo llego a...?` versus other route questions, explicit local forms `acá`/`allá`, and the taught weather expression `hay sol`.
- Made optional subject-pronoun use explicit where the key requires `yo`. Fixed stale or misleading hints on the phone-number, birthday and frequency questions.
- Added regression coverage for perspective, gender/group constraints, missing task details, chosen grammatical patterns and hint relevance. Added a teaching-standard rule requiring these details to be explicit or all valid variants to be accepted.
- Verification status: updated source, tests and documentation were fetched back from `main` and inspected. The local Windows `npm.cmd run check`, production build and browser QA have not been run in this connected session. Run them after pulling; no test/build pass or deployment is claimed.


## Lesson 8 nationality vocabulary correction — 2026-12-21

- Split gender-changing nationality cards into separate, unambiguous targets: `Argentine man → argentino`, `Argentine woman → argentina`, `Russian man → ruso`, `Russian woman → rusa`, `Brazilian man → brasileño`, and `Brazilian woman → brasileña`.
- Applied the Argentine split to the earlier SER lesson as well, so the standalone vocabulary library does not retain an ambiguous duplicate from the first occurrence.
- Added a curriculum regression test requiring the six gender-specific cards and rejecting combined slash-form nationality cards in Lesson 8.
- Verification status: source and test changes are committed on `main`. The local Windows `npm.cmd run check` and browser QA have not been run in this connected session; pull and verify before deployment.


## Lesson 7 mixed-test prompt correction — 2026-12-21

- Corrected test item `l07-test-03`: its former prompt asked the learner to “Describe the tables at the café” while accepting only `las mesas son pequeñas`. It did not specify that the tables were small, so the required adjective could not be inferred.
- The prompt now says “Say that the tables are small,” making the required meaning explicit.
- Added a regression assertion that the prompt names the required adjective and retains the intended accepted answer.
- Verification status: the source and regression test are committed on `main`. This connected session cannot run the local Windows `npm.cmd run check` command or browser QA; those remain to be run after pulling.


## Latest vocabulary filter and remix correction — 2026-12-21

- The Vocabulary Cards sidebar count now uses the standalone library's actual distinct-card count, not the sum of repeated lesson vocabulary entries.
- Theme, topic, and deck-size selections now update the active vocabulary deck automatically; there is no separate apply step.
- Remix now reshuffles only the cards already in the active deck. It does not sample replacements or change deck membership.
- Added regression coverage that a remixed filtered deck keeps the same card IDs while changing their order.
- Verification status: the source changes are committed on main, but npm.cmd run check and browser QA have not yet been run locally for this revision. Pull the latest commit and run the full check before deployment.

## Latest progressive beginner-exercise revision — 2026-12-20

- Reworked exercise delivery across all 100 A1 lessons using the actual learner-facing order returned by `getOrderedLessonIds()`. The existing lesson IDs, order, units, objectives, story, core grammar, vocabulary scope and Buenos Aires Rioplatense model remain intact.
- Replaced the old default of translating a full English example sentence with four explicit exercise modes: recognition, short recall, guided word-bank construction and independent application.
- Sequence 1–60: contextual production in practice and mixed tests is built from a selectable bank of 3–8 Spanish words or previously taught phrase chunks. Early recall stays at one word or a short phrase.
- Sequence 61–80: guided word-bank construction remains in practice; mixed tests begin requiring short independent answers.
- Sequence 81–100: practice and mixed tests require short independent production in familiar contexts.
- Added a word-bank builder to the lesson UI. Learners select and arrange tiles, can remove or clear selections, and can submit only when the complete target answer has been assembled. The same interaction is available in spaced review.
- Bank generation uses phrases already seen in current or earlier lesson material where possible; otherwise it keeps words separate. Distractors come first from current exercise choices and lesson vocabulary, then nearby prior lessons. Banks are shuffled deterministically.
- Replaced all remaining `Translate:` prompts in the foundation lessons with short, scene-based communicative instructions. Removed the old code that merely relabelled “Translate” as “Say”.
- Reworked the early multi-detail introduction task into shorter steps: first state an origin, then connect an origin and a role with `y`, rather than producing a three-part introduction in one answer.
- Updated Lesson 28's explanations and progressive clues to match those shorter tasks; they no longer tell the learner to begin with a name when the task is about origin and profession.
- Restoring a saved word-bank answer now normalizes Spanish punctuation before matching tiles, so a previous typed answer with punctuation can be represented in the new builder.
- Replaced the expanded lesson generator's full-example sentence-recall question with a short vocabulary item or phrase. No exercise prompt in the current 100-lesson source is framed as translation.
- Spaced-review records now retain the exercise mode and word bank. Existing stored practice/test review items can recover the current mode and bank through their stable lesson/exercise IDs.
- Added regression coverage for the staged exercise progression, short early recall, translation-free prompts, word-bank completeness and distractors, word-bank highlighting, and persistence of guided review modes.
- Static source audit: 100 ordered lessons (11 foundation + 89 expanded); 154 guided tasks; bank size 3–8; no missing answer tokens or distractors; no build task retaining recognition choices; no early recall answer longer than four words; no remaining translation-framed prompts.
- Verification status: source and regression tests have been fetched back from GitHub and statically audited. The new local test suite, TypeScript check and production build have **not yet been run**. No passing test/build, browser QA or deployment is claimed.


## Historical: connected-story experiment (retired 2026-12-29) — 2026-12-20

The following notes record a previous experiment that has since been removed. They describe historical commits, not current curriculum requirements or runtime behaviour.

- Added an authored story beat to all 100 A1 lessons. The learner now moves through one Buenos Aires life: joining a language school, meeting Ana and Martina, finding a room, learning the neighbourhood, shopping, working and making plans with recurring characters.
- The Learn screen renders the continuing story separately from the current objective's `YOUR TASK` block. The story and task use different visual treatments.
- Rewrote Lesson 15 to teach Buenos Aires letter names: `ve corta` for V, `be larga` when distinguishing B from V, `doble ve` for W and `i griega` for Y. `Uve` and `ye` are no longer presented as the course's local target names.
- Rewrote Lesson 16 around Martina correcting the learner's surname on the language-school class list. It models the exchange, shows the letters in order, and explicitly distinguishes written S/R from the spoken names `ese` and `erre`.
- Added regression tests for one unique story scene per lesson, recurring characters, local alphabet names, and the absence of `tú` conjugations from accepted target answers. Non-local forms may remain as clearly incorrect recognition contrasts.
- Updated the teaching standards, curriculum architecture and schema to require story continuity and a Buenos Aires dialect audit.
- Source-level audit: all 100 lesson story entries are present and unique; Ana, Martina and Tomás recur. The accepted answers inspected contain no `tú` present-tense forms.
- Verification status: this revision has **not** been run locally. The previous local check (106/106 tests plus a successful TypeScript/Vite build) was performed before this revision. Run `npm.cmd run check` after pulling the latest commit. Do not deploy this revision until it passes. No browser QA or deployment of this revision is claimed.

## Latest post-pull regression fixes — 2026-12-20

- The learner's local `npm.cmd run check` after the prior Lesson 16 corrections reported 107/108 passing tests. The only remaining failure was an objective example repeating the lesson-level example word for word.
- Changed the first Lesson 16 objective example to ask how Ana's surname is spelled. This retains the intended question pattern, gives the learner a concrete person and avoids introducing possessive forms before Lesson 21.
- The prior three corrections remain: the Herrera test task has a scene-setting opening; the Lesson 16 example avoids early `tu`; and the repeated-letter objective explicitly highlights `se escribe`.
- Latest source fix commit: `aba9d9d` on `main`.
- Verification status: the 107/108 result belongs to the commit before `aba9d9d`. The test suite and production build have **not yet been rerun** after this source change. Pull the latest `main` and run `npm.cmd run check`; do not deploy until it passes. The build did not execute during the 107/108 run because the test step failed. No browser QA or deployment is claimed.

## Latest lesson readability and reflexive-grammar pass — 2026-12-20

- Clarified the connected name-introduction and reflexive sequence: Lessons 13–14 explain `me llamo`, informal `te llamás`, and respectful `se llama usted`; Lessons 88–90 explain reflexive infinitives, subject-matched pronouns, sentence position, and daily-routine sequencing.
- Reflexive vocabulary cards now explain the subject relationship for `me`, `te`, `se`, and `nos`, rather than relying on the label “reflexive pronoun” alone.
- Reflexive objectives use three short, separate paragraphs to distinguish definition, form/placement, and reason or contrast. Punctuation models sequence boundaries in routine examples.
- Added regression coverage for the four glosses, the meaning of the `-se` infinitive ending, subject-to-pronoun mapping, word order, and paragraph structure.
- Added global authoring standards requiring grammar explanations to answer what, who/when, how/where, and why in plain language.
- Latest lesson-content commit: `8e7c29b` on `main`.
- Verification status: GitHub content and tests have been updated, but local `npm.cmd run check` has not been run against this revision. Await the learner’s local test/build result; no deployment has been performed.

## Latest local verification feedback — 2026-12-20

- The first local `npm.cmd run check` after the curriculum clarity pass reported 87 passing tests and three failures: unmarked `yo`/`vos` in the first lesson objective title, missing context in Lesson 40's application prompt, and inconsistent glosses for `bajo / baja` in Lessons 67 and 69.
- All three issues have been corrected on `main`. Re-run `npm.cmd run check` after syncing the latest commit; test/build status for the corrected revision is still unverified.

## Latest curriculum clarity audit — 2026-12-20

- All 89 expanded A1 lessons (12–100) now have two individually authored, lesson-specific objectives: 178 objectives total. The generated objective fallback has been removed; lesson construction now fails if a plan is missing.
- The original eleven lessons also use action-led objective titles. A regression test checks that every objective title describes a learner action and rejects the retired generic copy.
- The full A1 content pass corrected prerequisite and ambiguity problems, including the Spanish alphabet/ñ, HAY versus location with ESTAR, infinitive versus conjugated route verbs, current location versus origin in Lesson 82, number vocabulary used in prices, missing food/payment/shape vocabulary, and mismatched exercise prompts and explanations.
- Lesson objectives now follow the authoring rules in `docs/TEACHING_STANDARDS.md` and `docs/CURRICULUM_SCHEMA.md`: each one names an action and the actual grammar, vocabulary or communicative task.
- Local verification status: not yet run for this revision. No production deployment has been performed.

## Latest implementation update — 2026-12-19

The canonical implementation is maintained directly on `main`; see the current branch head for the exact commit.

- The source contains 100 A1 lessons, five chapter themes, 20 topic units, and 465 authored vocabulary cards across lessons; the standalone library deduplicates these to 399 distinct Spanish targets.
- The standalone Vocabulary page has five chapter-level theme filters, a dependent topic selector, deck-size options (10 / 20 / 40 / all matching cards), and a visible Remix action.
- The topbar is static, 44px on desktop and 42px on narrow screens. The design-token layer does not apply backdrop blur.
- The service-worker cache namespace is `rioplatense-app-v6`; increment this version whenever deployed precache contents change so browsers install the new app shell.
- The standalone vocabulary module uses explicit `.ts` import extensions so Node's native TypeScript test runner can load its curriculum dependencies. The unused `FolderOpen` icon import was removed.
- `src/ipa.ts` is integrated into lesson conjugation rows, lesson examples, and vocabulary-card backs. It now displays square-bracketed phonetic IPA, applying contextual [b d̪ ɡ] / [β̞ ð̞ ɣ̞] realizations and nasal place assimilation across connected words. The English gloss remains visible on the card back.
- Lesson 94 presents each irregular verb infinitive and its `yo` form as separate vocabulary cards; each card has one Spanish answer rather than a combined arrow label.
- Answer checking now normalizes Unicode, case, punctuation and whitespace while preserving Spanish accent marks; forms such as `qué`/`que`, `él`/`el` and `está`/`esta` remain distinct.
- Vocabulary glosses are standardized through `src/vocabulary-glossary.ts`. The standalone library contains one card per normalized Spanish target, retaining the first curriculum occurrence; lesson-level vocabulary remains present in every authored lesson.
- The ambiguous time card is clarified: `mañana` means `tomorrow`; `por la mañana` is a separate card meaning `in the morning`.
- IPA regression tests cover the full lesson vocabulary plus word-internal and cross-word allophony, nasal assimilation, stress, and the Buenos Aires seseo/rehilamiento model. The test suite and production build must still be run locally against this exact revision before deployment.
- `wrangler.jsonc` configures a separate Worker named `rioplatense-spanish`; `npm.cmd run deploy` publishes only that Worker and does not update another site or existing domain.
- Preserve any pre-existing local pronunciation prototype stashes until they have been compared with this canonical `src/ipa.ts`-based implementation. Do not apply them blindly or discard them.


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

- React + TypeScript + Vite single-page PWA; eleven authored lessons: personal pronouns, SER, ESTAR, IR, TENER, articles and nouns, adjective agreement, questions and negation, regular -AR verbs, regular -ER/-IR verbs, and everyday irregular verbs.
- Every topic is divided into three or more focused objectives. The adjective-agreement and irregular-verb lessons use four objectives; objectives show relevant table rows or contextual examples without repeating the same material.
- Each lesson currently follows Learn → Words → Practice → Test. The mixed Test offers optional progressive clues; clue-assisted and unaided attempts are tracked separately. Interleaved teaching cycles are the target pattern for new lessons.
- Practice combines three types of retrieval: multiple-choice recognition, typed recall, and contextual application. Existing deterministic answer checking remains offline-capable.
- TENER includes cumulative application prompts that retrieve earlier SER, ESTAR, and IR material.
- Lessons 6–11 extend the A1 sequence with definite/indefinite articles and noun gender/number, adjective agreement, question words and negation, regular -AR/-ER/-IR present-tense patterns, and everyday HACER/QUERER/PODER forms. New content continues to use Buenos Aires voseo.
- The content audit revised all eleven lessons: removed table/example repetition, improved contextual examples, aligned Lesson 1's flashcards with its pronoun topic, eliminated Lesson 5's premature article dependency, clarified the stressed-initial-/a/ article exception for both el agua and un agua, taught feminine adjective agreement with el agua, and added a side-by-side HACER/QUERER/PODER reference.
- The latest content pass changes translation-only prompts into everyday application situations, removes accepted-answer variants that are identical after accent normalization, varies repeated mixed-test targets, clarifies intonation and interrogative accents, and explicitly teaches querer/poder + infinitive.
- `src/ipa.ts` provides contextual square-bracketed phonetic IPA for vocabulary, lesson examples and core verb forms, using a consistent seseo convention, a common voiceless rehilado model, and context-sensitive voiced-stop allophones; voiced [ʒ] variation is documented.
- `src/curriculum.ts` defines A1–C2 level support, explicit outcomes at level/chapter/unit/lesson level, five current A1 chapters, ten units, the concept inventory, and an explicit plan for each of the eleven lessons.
- `src/exercise-clues.ts` provides two authored progressive clues for every current mixed-test question and at least one clue for every practice puzzle.
- Every exercise in `src/data.ts` now has a stable ID. `src/curriculum-validation.ts` validates hierarchy references, lesson placement, prerequisites, concept introductions, cumulative reuse, and clue coverage.
- `src/CourseOutline.tsx` provides collapsible chapter and unit navigation. The sidebar and overview no longer render the full lesson list.
- Progress records clue-assisted attempts and clue-assisted correct answers; the report can distinguish unaided accuracy from overall accuracy.
- The eleven lessons are mapped into the new hierarchy but still use the legacy Learn → Words → Practice → Test runtime. Interleaved teaching cycles are the standard for new lessons and remain a follow-up migration for these eleven.
- Vocabulary is introduced before exercises using the sequential flashcard deck; accepted gender/article variants are checked against the authored alternatives.
- A local spaced-review queue now includes lesson vocabulary, Practice prompts, and Test prompts. The first review is due after one day. Successful reviews advance through 3, 7, 14, 30, and 60-day intervals; a missed answer resets the interval to one day.
- The Review page displays due items as typed-recall prompts. Review due count is visible in the sidebar and the course overview.
- Lesson highlighting is data-driven: target terms come from the active lesson's vocabulary deck, conjugation table, and explicit Spanish [[term]] annotations. English cue words such as [[I]] and [[you]] remain local to their marked occurrences. Single-letter targets such as [[a]] are explicit in mixed English copy and can be derived from the vocabulary deck in Spanish-only answer displays. Recognition choices and accepted answers stay raw for deterministic matching. Whole-word matching uses Unicode-aware boundaries.
- Lesson explanations are split into intentional paragraphs. The personal-pronoun mapping table puts Spanish PRONOUN first and English MEANING second; the lexical item in each column is highlighted while qualifiers remain plain. Lesson objectives use the table as the mapping source and do not repeat the same mapping under EXAMPLES.
- Progress, recent mistakes, current lesson, per-lesson objective/stage checkpoints, and review intervals are stored locally in IndexedDB with a synchronous localStorage recovery mirror. Refresh restores the current lesson checkpoint.
- Completed lessons can be reopened at Learn, Words, Practice, or Test. Reopening Learn starts at the first objective; reopening Words starts the vocabulary deck from the first card.
- PWA manifest and custom service worker with generated precache manifest.
- Cloudflare Wrangler configuration for an isolated Worker named rioplatense-spanish, without custom-domain routes.
- Exact dependency versions and npm install-script approvals for esbuild and workerd are recorded in package files.

## Latest pronunciation update — 2026-12-19

- Replaced the learner-facing slash-delimited broad phonemic rendering with square-bracketed contextual phonetic IPA.
- The engine applies standard Spanish voiced-stop distribution: [b d̪ ɡ] after a pause or homorganic nasal, and [d̪] after /l/; [β̞ ð̞ ɣ̞] elsewhere.
- Nasal place assimilation is applied before these stops ([m], [n̪], [ŋ]); unbroken context crosses word spaces and punctuation breaks reset it.
- This is a broad phonetic teaching model, not narrow transcription of a single Buenos Aires speaker. Gradient place-specific lenition, final-/d/ deletion, coda-/s/ weakening, and prosody remain outside the current implementation.
- Local test/build status: not yet verified for this revision. Deployment has not been performed.

## Current UI

- The app uses a dark graphite canvas and surfaces, cool grey text, and a restrained blue interaction accent. Green is reserved for success, amber for caution, and muted red for incorrect states.
- src/design-tokens.css is the source of truth for semantic color, typography, spacing, radius, shadow, motion, focus, and layout tokens. It loads after src/styles.css so the token-driven skin is consistent across all screens.
- The browser theme color, PWA manifest, and icon are aligned with the graphite/blue palette.
- Desktop uses a centered content canvas beside navigation; mobile uses a dismissible navigation drawer.
- Lesson flow has four stages: Learn, Words, Practice, and Test. Review, Vocabulary, and Progress are separate destinations.
- Vocabulary cards use the sequential 3D deck, with English meaning on the front and Spanish, phonetic IPA and the English gloss on the back. Keyboard controls: Enter checks; Ctrl+Enter reveals; Enter or ArrowRight advances after check/reveal; ArrowLeft goes back; Space flips the focused card.
- Term chips are derived from the active lesson's target set and explicit annotations, rather than a hardcoded pronoun list. The renderer is used in lesson copy, expected answers, feedback, spaced review, and recent mistakes. Recognition choices are deliberately plain text so the options remain easy to scan. Ordinary instructional pronouns remain plain.
- Typography uses local system fonts only. No external font/CDN request is required for the core app.
- Representative token contrast pairs are documented in docs/UI_RESEARCH.md. Rendered-page contrast, focus, and layout still require browser QA.

## Verification status

- The curriculum architecture, stable exercise IDs, clue bank, validator, navigation component, storage metrics and documentation have been written to canonical GitHub `main`.
- The new curriculum architecture tests are part of `npm.cmd run test`. They cover hierarchy consistency, outcomes at every active hierarchy level, cumulative concept reuse, stable exercise IDs, clue availability, and clue-answer leakage. Static source inspection found 92 unique exercise IDs and 38 test clue ladders with no missing or orphan clue keys; this is not a substitute for running the tests.
- This update has **not yet been run locally**. Do not claim the test suite, TypeScript build or production build passed until the user runs `npm.cmd run check`.
- Browser QA remains pending for the collapsible navigation, responsive behavior, clue reveal states, keyboard focus, the IPA presentation, and the clue-assisted/unaided progress report.
- The eleven existing lessons have been assigned to chapters and units; they have not yet been converted to interleaved explain → immediate puzzle → cumulative retrieval screens.
- Chapter examinations and concept-linked remediation recommendations are not implemented.
- Earlier local pronunciation prototypes may remain in the user's stash. Preserve those backups and compare them with the canonical `src/ipa.ts` integration before deciding whether any unique work should be migrated. Do not reset or discard the stash.
- No production deployment has been performed. No automated GitHub Actions workflow is enabled; verification remains manual and local.

## Known limitations

- No video-based virtual teacher, recorded explanations, or live tutor. This adopts the instructional sequence and retrieval architecture, not Puzzle English's media or tutoring products.
- The first spaced-review interval is a fixed one-day delay; no learner-performance calibration or adaptive difficulty model is implemented.
- Review prompts are authored vocabulary and exercise questions, not automatic AI-generated dialogue.
- Vocabulary currently uses authored emoji symbols; generated illustration assets and audio have not yet been added.
- No accounts, cloud database, or cross-device synchronization.
- Offline behavior still needs testing against the production preview on desktop and mobile.
- Full rendered accessibility, focus, and layout checks remain outstanding.

## Immediate next steps

1. Preserve pre-existing local stashes, fetch and fast-forward to the latest `main`, then confirm the local commit matches `origin/main`.
2. Run `npm.cmd run check` locally and resolve any test, type or build failures before deployment.
3. Review the IPA display at desktop and mobile widths, including card backs where the English gloss must remain visible.
4. Deploy the verified revision to the isolated `rioplatense-spanish` Worker and confirm the live vocabulary filters, Remix action, static compact header and IPA display.
5. Convert the eleven legacy lesson runtimes to interleaved teaching cycles; add chapter examinations and concept-linked remediation only after that model is stable.
6. Test completion, assisted versus unaided progress, spaced review, PWA installation and offline behavior using the production preview.

## Curriculum clarity and sequencing pass — 2026-12-20

- Corrected the alphabet lesson's example: it now demonstrates the relationship between a written letter and its spoken Spanish name directly (M = eme; M-M = doble eme), rather than using an unexplained sentence with empieza and con.
- Rewrote the alphabet objectives to explain the written symbol versus the spoken letter name in plain English.
- Removed premature possessives from the spelling and family lessons. Lesson 16 now asks how “the surname” is spelled; Lesson 19 and Lesson 20 use non-possessive examples until Lesson 21 teaches possessives.
- Clarified the café request in Lesson 25 as a fixed phrase and added it to the vocabulary deck, without implying that the full article system has already been taught.
- Reworked several city/location examples to use already introduced vocabulary, and added missing vocabulary cards for the terms retained.
- Added missing cards for the peso, olives/tea, hot, early/late, taking/drinking a beverage, and English as a language. Replaced a demonstrative example using aquel with the already taught ese form.
- Added regression tests for the alphabet lesson, early possessive usage, and selected example/vocabulary sequencing.
- GitHub commits: curriculum content d28eb5484d16b913cf9582f7d803b2b33956d04d; regression tests 1cc954069582f3856237a221fa52dec2a741ddf6.
- Verification status: source files were fetched back from GitHub and inspected after writing. The local npm.cmd run check suite has NOT been run in this session; do not claim tests or build passed. A full beginner-readability audit of all 100 lessons remains necessary; this pass fixes confirmed high-impact examples and adds regression coverage, but it is not a certification that every prompt and example is now pedagogically sound.
- Next: fetch the latest main, run npm.cmd run check, fix any failures, then continue the manual learner-level review of all lesson objectives, vocabulary cards, examples, prompts, explanations and clues.

## Full beginner-readability and sequencing pass — 2026-12-20

- Reviewed the full 100-lesson A1 sequence in curriculum order: the original eleven lesson bodies plus the 89 expanded lesson bodies.
- Rewrote confusing alphabet examples to show the written letter and its spoken Spanish name directly; removed the unrelated sentence that relied on unexplained words.
- Removed premature possessive forms from lessons that occur before the possessive lesson, and rewrote early profession/family/location examples to avoid assuming later grammar.
- Reworked lesson objectives and explanations to replace unexplained labels such as “target form”, “model”, “infinitive”, “conjugated verb”, “stem-changing”, “complement” and “imperative” with plain instructions at the point of use.
- Aligned vocabulary cards with phrases actually used in the lesson; removed unused cards and added missing phrase cards where needed. Source inspection found no remaining unused vocabulary items in the current 100-lesson content under the lesson-copy scan used during this pass.
- Simplified questions and clues that did not identify a clear action, or whose required answer did not answer the prompt. Corrected early examples that assumed later grammar or vocabulary.
- Changed inline term highlighting so the Learn stage derives highlights from the active objective and the Practice/Test stages derive highlights from the active exercise and revealed clues. Spanish answers use a separate target set that can safely include single-letter vocabulary such as m.
- Updated regression tests for the alphabet example, premature possessives, vocabulary-card relevance, early grammar terminology, and objective/exercise-scoped highlighting.
- Updated original lesson terminology and examples, including the explanations of noun groups, articles, describing words, verb base forms and the agua exception.
- Verification: edited GitHub files were fetched back from `main` after writes and inspected. The local `npm.cmd run check` suite and TypeScript/production build have **not** been run in this session. No test or build pass is claimed. Browser QA of rendered term chips, all lesson stages and mobile layout also remains outstanding.
- Next: fetch the latest `main` on the Windows development machine, run `npm.cmd run check`, fix any failures, then perform a browser walkthrough of the 100 lessons—especially the actual Learn/Words/Practice/Test flow and objective-scoped highlighting.

## Scenario-first lesson clarity pass — 2026-12-20

- Added a specific, lesson-relevant situation at the start of every objective across all 100 published A1 lessons: the original eleven foundation lessons and the 89 expanded lessons. Lesson 16 retains its dedicated hotel check-in spelling scenario.
- Added a separate, topic-level situation to application tasks that previously began with context-free commands such as “say”, “write” or “translate”. Prompts that already identify a clear speaker/listener or setting are retained.
- Converted the remaining foundation-lesson “Translate:” application prompts into direct speaking tasks inside an everyday situation. Older application exercises without an explicit mode are now marked as application tasks during lesson construction.
- Kept objective scenarios separate from application-task scenarios so an exercise does not inherit a contradictory setting from a different objective.
- Updated the global teaching standards: every objective must establish a situation; every application prompt must preserve it; new multi-part expressions must be explained part by part before use; lesson highlighting must use the app's explicit target markup rather than Markdown bold.
- Added a course-wide regression test that checks the opening situation of every objective and the context of every application exercise across the 100 lessons. Updated the spelling-specific tests for the hotel/repeated-letter example.
- Clarified multi-part expressions and their use in Lessons 39, 41, 47, 64, 77, 80, 81 and 96 (transport phrases, direction commands, route descriptions, payment choices, comparisons, clarification, agreement and near-future plans). Added explicit target highlighting for these phrases and regression coverage.
- The source and tests were fetched back from GitHub after the updates. The local `npm.cmd run check` suite, TypeScript build, production build and browser walkthrough have **not** been run for this revision. No passing test/build or deployment is claimed.
- This is a scenario-first clarity pass, not a certification that every individual Spanish word, example, clue and feedback message is flawless. A final human learner-level review of each rendered lesson remains necessary.

## Learner-level content and lesson-screen review — 2026-12-20

- Added a separate `scenario` field to every lesson objective: 11 foundation lessons and 89 expanded A1 lessons. The Learn screen renders this as a labelled SITUATION block before the grammar explanation, rather than hiding the scene in a teaching paragraph.
- Objective highlighting now includes the situation text. Long highlighted target phrases can wrap across lines instead of being forced onto one unbroken line.
- Reviewed application tasks against their objective and situation, correcting mismatches in Lessons 12, 15, 21, 25, 34–36, 38–39, 42, 47, 50, 53, 57, 61, 63, 65, 69–71, 73–74, 78, 81, 83 and 97. This included the plural question in Lesson 34, the `lápiz → lápices` spelling change in Lesson 50, route instructions in Lesson 47, and price/payment steps in Lesson 65.
- Corrected the Spanish article error `el plaza` to `la plaza` in the Lesson 35 example and exercises.
- A second exercise-alignment pass corrected the tasks for Lessons 12, 15, 34–39, 42, 47, 50, 61, 63, 65, 71 and 74. Notable fixes include spelling a letter sequence in Lesson 15, asking where multiple bathrooms are in Lesson 34, practising “between” in Lesson 35, using `vamos en colectivo` for a group in Lesson 39, and making Lesson 47's route task combine subway line and landmark information.
- Added a regression case for 28 objective/situation/Test-answer combinations, plus tests for phrase vocabulary and plain-language foundation clues. These are test definitions only; they have not been executed in this environment.
- Added the Spanish letter name `be` for written B to the alphabet lesson because Lesson 47 uses `línea B`; the alphabet regression test now checks this prerequisite.
- Replaced unnecessary labels such as “first-person”, “third-person”, “preposition”, “noun phrase” and “grammatical gender” with direct learner instructions where they were not needed.
- Rewrote the foundation Test clues in plain English and added regression checks against those grammar labels. Added targeted tests for scenario/objective/application alignment, phrase-card coverage, and lesson-specific corrections.
- Source-level renderer inspection confirms the situation block is placed before the explanation and uses the same highlighting renderer. The phrase-chip CSS permits wrapping. **A live browser review with screenshots has NOT been performed**: no running preview URL or browser connection was available in this session. Visual spacing, contrast, keyboard/focus behavior, mobile breakpoints and real rendered vocabulary/feedback states still require browser QA.
- The latest GitHub source was fetched back after writes. The local `npm.cmd run check`, TypeScript build, production build and deployment have **not** been executed for this revision. No passing test/build or deployment is claimed.

## A1 lesson-by-lesson teaching depth pass — 2026-12-29

- Added `src/lesson-pedagogy.ts` with one lesson-specific teaching explanation for each of the 100 A1 lessons. The explanations address first-use grammar, short function words, construction breakdowns, and contrasts such as `de`, `a`, `en`, `al`, `del`, `hay/estar`, `delante de/enfrente de`, `ser de/estar en`, `me gusta/me gustan`, `qué/cuál`, and reflexive structures.
- Added 69 supplemental translated model examples across 34 grammar-heavy lessons.
- Fixed the Learn-stage data assembly: lesson-level examples were previously stored in the lesson object but not attached to objective screens in the expanded-lesson path. Examples are now merged into the relevant objectives so the learner sees Spanish and English together.
- Added first-use vocabulary cards for `y`, `el/la`, `en`, `me`, `al`, and `del`; expanded canonical glossary explanations for prepositions, contractions, connectors, and location phrases.
- Added regression tests requiring all 100 lesson-specific teaching notes, translated examples in every objective, explanatory function-word glosses, and explicit first-use grammar explanations.
- Updated `docs/TEACHING_STANDARDS.md`, `docs/CURRICULUM_SCHEMA.md`, and `docs/ARCHITECTURE.md` to make first-use explanations and visible translations mandatory.
- GitHub commits include `82679fb` (new pedagogy source), `c7eeb93` (render examples and notes), `2750625` / `b503251` (function-word glossary), `23d4b03` / `4da7e6c` (regression tests), `73b83a2` / `5b34977` / `d2522a1` (first-use vocabulary and example distribution), and `5e5023b` (teaching standards).
- Verification status: changed GitHub files were fetched back and statically inspected. The local `npm.cmd run check`, TypeScript build, production build, and browser QA have **not** been executed. A local `git clone` attempt could not resolve GitHub from the container, so no passing test/build claim is made.
- Next: fetch the latest `main`, run `npm.cmd run check`, fix any failures, then inspect the Learn/Words/Practice/Test flow in the browser, especially example visibility and vocabulary first-use order.

## A1 lesson-by-lesson teaching depth pass — follow-up — 2026-12-29

- Refined first-use notes for Lessons 2–20 so terms such as verb, noun, article, adjective, preposition, base form and contraction are defined before or as they are used. Moved the explanations of `de` and `del` onto the first objective where the learner needs them.
- Added translated contrast examples to grammar-heavy lessons, including SER/ESTAR, HAY/ESTAR, location phrases, articles, `me gusta/me gustan`, questions, comparisons, reflexive verbs, verb + infinitive and near-future plans.
- Replaced several supplemental examples that accidentally depended on later vocabulary or were repetitive. Early Lesson 13 and 14 recognition distractors no longer depend on unintroduced name-question or origin forms; a regression test now guards this.
- Improved the glossary entry for `me` to reflect “me / to me” and its role in reflexive constructions.
- Latest GitHub `main` commit at this update: `db33d2ee93eaee1ad0f43b352c572b450b330817`.
- Verification: GitHub source files were fetched back after updates and checked for all 100 pedagogy notes, 89 expanded lessons, 34 lessons with supplemental translated examples (69 example pairs), the objective/example wiring, glossary additions, and the new regression test source. These are source-level checks only. **`npm.cmd run check` has not been run; TypeScript, the test suite, the production build, and browser rendering remain unverified.** A container-side Git clone was blocked by unavailable DNS to GitHub.
- Next: pull `main` locally, run `npm.cmd run check`, fix any failures, and inspect all Learn / Words / Practice / Test screens in the browser before deployment.

## Regression fixes after first local test run — 2026-12-29

- The first local `npm.cmd run check` run reported 8 failing tests. The failures were traced to the previous change placing broad lesson-level examples inside objective-specific examples.
- Changed the model: objective-specific examples stay in `LessonObjective.examples`; broader translated lesson models now use a separate `LessonObjective.referenceExamples` field and are rendered separately in the Learn screen. This preserves objective-scoped highlighting and the existing no-table-duplication rules.
- For lessons with conjugation tables, supplemental examples are placed with the lesson-level reference examples rather than inside table objectives.
- Corrected the lesson-17 nationality note so it does not introduce the term “adjective” before that concept is taught. Removed the technical word “article” from the early explanations in Lessons 20 and 30.
- Pronoun marking is now applied to lesson pedagogy notes and supplemental/reference examples. Restored the expected `yo` reference in the `me` glossary entry, and removed the extra `y` card from the personal-pronoun deck.
- Kept the objective-specific example regression tests strict; updated the translated-example coverage test to recognize both visible example types.
- GitHub source has been fetched back and statically inspected. Latest local `npm.cmd run check` output supplied by the user: 128 passed, 8 failed before these corrections. The corrected code has **not yet been run locally**. The container cannot resolve `github.com`, so no local TypeScript/test/build result is claimed.
- Next: pull the latest `main` and rerun `npm.cmd run check`; if any failures remain, use the new output to correct them before browser QA.

## Final source correction — 2026-12-29

- Extended target-pronoun markup to optional notes attached to lesson-level reference examples, not only their Spanish and English text.
- Verified on GitHub that `objective.examples` and `objective.referenceExamples` are kept separate; lesson reference examples are excluded from objective-target discovery, while objective-specific examples remain part of it.
- Confirmed the eight original failure causes have corresponding source corrections: early terminology, pronoun markup, `me` glossary mapping, objective-example duplication, table-example placement, extra pronoun vocabulary card, and cross-objective highlight contamination.
- The latest corrected source still requires the user’s local `npm.cmd run check` to confirm TypeScript and all tests. A local run has not been possible from this container because GitHub DNS resolution fails.

