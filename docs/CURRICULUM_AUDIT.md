# A1 curriculum content audit

Updated: 2026-12-21

## Scope and result

A manual source-level content review was completed for the 99 A1 lessons other than course Lesson 08 (source lesson ID 17, “Nationalities”). The review covered the learner-facing title and outcomes, lesson objectives, grammar explanations, examples, vocabulary, story beat, objective scenarios, Practice and Test prompts, accepted answers, explanations and progressive clues. It also checked that the task and answer use the Buenos Aires Rioplatense model and do not require a form or meaning that the learner has not yet been taught.

Lesson 08 / source ID 17 was reviewed separately after the report of a wrong Brazilian-nationality answer. Its task is now explicit: “Use ella + es to say ‘She is Brazilian.’” Its accepted answer is `ella es brasileña`; `soy brasileña` is not accepted for that third-person task.

This is a content audit, not a claim that every possible Spanish sentence has been independently validated by multiple native-speaker reviewers. Automated curriculum validation and tests check structure and known regressions, but they do not prove that every example is the most natural possible expression in every context. Browser QA, the local production build and deployment have not been performed as part of this audit.

## Coverage

The course order is grouped below by its published units. The lesson IDs are stable source IDs, not display numbers. Source ID 17 is intentionally excluded from the 99 count because it received the separate targeted check described above.

| Published unit | Source lesson IDs reviewed | Count |
|---|---|---:|
| First introductions | 1, 2, 12, 13, 14 | 5 |
| Names and background | 15, 16, 18, 19 | 4 |
| Family and personal details | 20–24 | 5 |
| Social conversation | 25–29 | 5 |
| City places and existence | 3, 4, 30–32 | 5 |
| Relative location | 33–37 | 5 |
| Transport and routes | 38–42 | 5 |
| Navigating the city | 43–47 | 5 |
| Nouns and articles | 5, 6, 48–50 | 5 |
| Quantities and prices | 51–55 | 5 |
| Food and cafés | 56–60 | 5 |
| Shopping and payment | 61–65 | 5 |
| Describing things | 7, 66–68 | 4 |
| Describing people and asking questions | 69–73 | 5 |
| Questions and responses | 74–78 | 5 |
| Clarification and description lab | 79–83 | 5 |
| Present-tense foundations | 9–11, 84–85 | 5 |
| Daily routines | 86–90 | 5 |
| Common verbs and skills | 91–95 | 5 |
| Plans and schedules | 96–100 | 5 |
| **Total reviewed** | **All active A1 IDs except 17** | **99** |

## Confirmed corrections

- **Lesson 11 — QUERER and PODER:** corrected a false instruction that said not to change the first verb to match the person. The finite verb must be conjugated (`quiero`, `querés`, `puedo`, `podés`); only the following verb remains in its infinitive form. Reworded the stem-vowel explanations for clarity.
- **Lesson 12 — greetings:** narrowed the application description to greetings. Farewells are taught later and should not be implied as part of this lesson.
- **Lesson 13 — introductions:** removed translation-method boilerplate from the objective. Clarified that `encantado` agrees with a male speaker and `encantada` with a female speaker.
- **Lesson 20 — immediate family:** removed `la pareja` from the objective because the term is introduced in a later family lesson, not in this lesson's vocabulary.
- **Lesson 21 — possessives:** added the plural forms `nuestros / nuestras`, examples for both masculine and feminine plural nouns, and a recognition task for `nuestros libros`. Clarified that `su/sus` can also mean “their”, in the rule, vocabulary gloss and exercise explanation. The objective already described plural `nuestro` forms, but the vocabulary and model had not taught them.
- **Lesson 23 — personal details:** aligned the scenarios and application tasks with the continuing class group-chat story. The contact-detail tasks now describe exchanging numbers for that group chat rather than switching to an unrelated clinic registration.
- **Lesson 24 — countries, cities and languages:** narrowed the scenario to the actual names and language vocabulary used in the lesson.
- **Lesson 51 — demonstratives:** restricted the rule to the four singular forms actually taught (`este`, `esta`, `ese`, `esa`). Removed the inaccurate statement that those forms also match plural nouns.
- **Lesson 52 — quantity words:** added a complete example for `algunas` (“some”), which appeared in the rule and objective but had not been modelled in the examples.
- **Lesson 66 — colors:** corrected the plural rule. `Verde` forms `verdes` with `-s`; `azul` forms `azules` with `-es`.
- **Lesson 68 — object descriptions:** aligned the application task with the photo-based story; the task no longer moves unexpectedly to a bookshop.
- **Lesson 69 — physical appearance:** changed the model sentence to the common `tener el pelo largo` form. The answer key accepts both `mi hermana tiene el pelo largo` and `mi hermana tiene pelo largo`; omitting the article is grammatical too.
- **Lesson 71 — qué / cuál:** added a complete model question for plural `cuáles` (`¿Cuáles son tus libros?`) before asking learners to recall that form.
- **Lesson 74 and Lesson 87 — frequency and negation:** made both “I never work” tasks explicitly require `nunca` before the verb. This tests the taught pattern without silently marking the also-grammatical `no trabajo nunca` order wrong.
- **Lesson 53 — numbers:** clarified the range for `cien` (exactly 100), `ciento` (101–199), and hundreds from 200 such as `doscientos`.
- **Lesson 65 — shopping conversation:** reduced the final independent task from a three-part purchase/payment exchange to one natural price question about half a kilo of cheese. The card-payment question remains practised in the lesson.
- **Lesson 84 — time expressions:** replaced the recognition distractor `ayer` because “yesterday” had not been introduced. The replacement, `todos los días`, is taught in the same lesson.
- **Lesson 87 — frequency:** clarified the subtitle and explicitly required `normalmente` before `estudio` in the independent task.
- **Lesson 85 — sentence building:** replaced the incomplete definition of a verb as an “action word” with a plain definition that also covers states; updated the vocabulary gloss to match. The recognition task now asks learners to identify the verb, not an “action word”.
- **Lesson 08 / source ID 17 — separate targeted fix:** explicitly required `ella + es` in the Brazilian-woman task. The intended sentence is `ella es brasileña`, not `soy brasileña`.

## Regression coverage

Fifteen new regression tests cover the corrected QUERER/PODER rule, singular-only demonstratives, azul/verde plural spelling, plural possessives, the full plural cuál example, speaker-gender agreement in encantado/encantada, story/task alignment, both valid hair-description variants, the taught nunca word order, the full meaning of su/sus, the definition of a verb, Lesson 84's taught time vocabulary, Lesson 87's explicit frequency word order, precise cien/ciento ranges and the Lesson 65 output length. The existing nationality regression test also checks that the Lesson 08 prompt explicitly requires `ella + es`.

The global teaching standards now require authors to state the exact form scope, conjugate finite verbs correctly before infinitives, distinguish spelling patterns rather than overgeneralizing, model less frequent forms before isolated recall, and identify whose gender controls an adjective ending.

## Verification status

- All 99 in-scope lesson records were reviewed in the GitHub source and the correction set was committed to `main`.
- The separate Lesson 08 / source ID 17 review confirms that the Brazilian-woman task asks for `ella + es` and accepts `ella es brasileña`.
- Regression tests cover the corrected grammar, scope, answer variants, sequencing, lesson scenarios and the Lesson 65 output length.
- The first local run on the audit revision (`5428633`) did not reach the test assertions in six test modules: all six reported the same TypeScript syntax error at Lesson 69. The cause was an unescaped apostrophe in two single-quoted explanation strings (`someone's`), which prematurely ended the strings. Both phrases were rewritten without the apostrophe.
- The next local run, on commit `3e12e3d`, loaded the modules and executed all 131 tests: **128 passed and 3 failed**. The production build did not run because the test stage failed.
- The three failures exposed two scenario-alignment defects and one test assumption:
  - Lesson 68's scenario did not match the continuing story: Ana, not an unnamed friend, is the person who cannot see the photograph clearly.
  - Lesson 65's independent Test was shortened to one price question, but its objective scenario and regression expectation still described the old multi-part order/price/card exchange.
  - The Lesson 08 regression test searched only for `mode === 'apply'`. The course intentionally turns early-course independent applications into guided `build` puzzles, so the Brazilian-woman task was not found even though its wording and accepted answer were correct.
- Corrected the Lesson 68 scenario to match Ana's story; split Lesson 65's objectives into product/card request and price question, and aligned its second scenario and accepted-answer expectation with the shorter price question; updated the Lesson 08 regression test to recognize both guided `build` and independent `apply` modes.
- These fixes are committed to `main`: source commit `e5c2e5e2d47260140c9696684c676313a7ced220`; test commit `fa1b54327ff27de5305faf37ad420c94f80a0724`. The edited files were fetched back from GitHub and statically inspected; this revision has **not** yet been run locally.
- The next step is to pull the latest `main` and rerun `npm.cmd run check`. Do not deploy until the tests and production build pass and the browser has been checked.
