# Curriculum content schema

## TypeScript source of truth

The typed contracts and current manifest live in `src/curriculum.ts`. Existing lesson content is in `src/data.ts`; the 89 additional A1 lessons are authored in `src/expanded-a1-lessons.ts` and combined by the data module. This split is intentional:

- `data.ts` owns the original eleven lesson bodies; `expanded-a1-lessons.ts` owns the 89 additional A1 lesson bodies and their lesson-specific objective plans.
- Each expanded lesson's objective plans are keyed by its stable lesson ID in `src/expanded-a1-lessons.ts`; there is no generic objective fallback.
- `curriculum.ts` owns course structure and pedagogical relationships.
- `exercise-clues.ts` owns question-specific progressive clue content.
- `curriculum-validation.ts` checks that these sources agree.
- `course-story.ts` is the one authoritative 100-event timeline, with a stable event ID, curriculum sequence, previous-event link, recurring-character registry and future setting registry.
- `translation-registry.ts` builds accent-preserving word and phrase translation entries from vocabulary cards, conjugation tables and explicit lesson-authored translations, then provides the renderer's contextual translation matching.
- `lesson-pedagogy.ts` owns the authored first-use grammar explanations and additional translated model examples for all 100 A1 lessons. `data.ts` attaches these notes and examples to the relevant Learn objectives.

## Required hierarchy fields

| Entity | Required fields |
|---|---|
| Level | stable ID, CEFR code, title, description, status, learning outcomes, chapter IDs |
| Chapter | stable ID, parent level, order, title, description, learning outcomes, unit IDs; at least 20 lessons when published |
| Unit | stable ID, parent chapter, order, title, description, learning outcomes, lesson IDs |
| Concept | stable ID, title, domain/area |
| Lesson plan | lesson ID, unit ID, primary type, outcomes, prerequisites, introduced concepts, reused concepts, teaching pattern |
| Exercise | stable ID, mode, prompt, accepted answers, explanation |
| Clue | level, kind, text and source |

Exercise IDs use readable stable identifiers such as `l06-test-02`. Do not use array positions as the identity of a question. Reordering an exercise must not silently attach its clues to a different question.

Exercise modes are `recognize`, `recall`, `build` and `apply`:

- `recognize` presents a small set of selectable answers.
- `recall` asks for one vocabulary item or short phrase without showing the answer choices.
- `build` requires a `wordBank` array. The learner selects the available words or phrase chunks in Spanish order; the bank contains every answer token plus a small number of learned distractors.
- `apply` requires an independent typed answer in a concrete context.

The exercise mode is assigned according to the lesson's position in `getOrderedLessonIds()`, not its numeric ID. Sequence 1–60 uses guided construction for contextual production; 61–80 retains guided construction in practice and introduces independent test answers; 81–100 requires independent short production in both practice and tests. Early recall is limited to a word or short phrase. Do not frame a Spanish production task as translating from English at any level; independent production must be prompted by a short, meaningful situation. Spaced-review records must retain an exercise's mode and word bank so review does not remove the scaffolding the learner had during the original lesson.


## Canonical story and scene requirements

`src/course-story.ts` is the only source of learner-facing story beats. It contains one event for every published lesson in `getOrderedLessonIds()` order. Each event has a stable ID, sequence number, previous-event ID, narrative text and registered participant IDs.

- Lesson records and objectives reference the event ID; they do not author duplicate story strings.
- The learner is a participant in every event. Recurring characters are registered once and have a defined first-introduction sequence.
- The validator rejects missing/duplicate event IDs, broken previous-event links, incorrect sequence order, unregistered characters and a named character appearing before their declared introduction.
- The story event owns the setting. New `standard-staged` lessons must choose a registered setting ID.
- Every `standard-staged` objective declares its setting and participant IDs. The setting must match the event, and every task participant must be present in that event. An objective cannot add a visitor, customer or stranger who is absent from its story scene.
- The objective scenario describes the action the learner performs in that event. It must not start a parallel scene.
- Story narrative remains simple English. Any Spanish used in the story is subject to the same translation rules as other mixed-language copy.

The validator proves references and ordering, not plot quality. A human reviewer must still read the timeline in sequence and verify cause, time, relationships and natural continuity.
## Lesson objective requirements

- Every lesson must contain at least two objectives.
- Each objective title begins with a concrete learner action and identifies a task, not an abstract topic or teaching philosophy.
- Each explanation uses the lesson's actual grammar, vocabulary or communication situation to describe what the learner will do.
- Objectives are authored for each lesson. Do not derive them automatically from the lesson title, subtitle or example order.
- Generic objective fallbacks are prohibited; the test suite checks action-led titles and rejects the retired boilerplate.

## First-use teaching explanations and visible examples

Every published A1 lesson has a lesson-specific teaching note keyed by stable lesson ID in `src/lesson-pedagogy.ts`. The note supplements the objective explanation with a plain-English account of the relevant structure, its parts, and a useful contrast. Do not use generic notes that could be copied unchanged between unrelated lessons.

Objective-specific models belong in `LessonObjective.examples` and participate in objective-scoped highlighting. Broader lesson examples are exposed separately as `LessonObjective.referenceExamples`; they appear in Learn without being treated as new objective targets. Do not copy lesson-level examples into `examples`, because that blurs objective highlighting and can repeat material already shown in conjugation tables.

Every objective shown in the Learn stage must display at least one Spanish model with a complete English translation. Grammar-heavy lessons should normally show multiple examples that contrast the new pattern. Lesson-level examples must be distributed across their objective screens; translated examples must not remain stored in the data without appearing in the learner experience. Supplemental examples belong beside the objective that teaches the relevant pattern.

Explain a short function word at its first practical use. State what it connects or marks, show its place in the sentence, and translate a complete example. A later grammar lesson can expand its meanings and compare it with related forms. Vocabulary glosses for function words should identify their grammatical job as well as provide an English meaning.

## Concept relationships

Concept IDs are stable machine-readable keys. Titles and prose may be edited without changing the ID. A concept is introduced once; later lesson plans can list it in `requires` and/or `reuses`.

- `requires` describes prerequisites.
- `introduces` defines what becomes available after this lesson.
- `reuses` states what is intentionally retrieved again.

The validator checks that required and reused concepts were introduced earlier in lesson order.

## Translation registry and first-use meanings

The translation registry uses stable IDs and preserves Spanish accents and homographs. A word and a phrase are separate entries even when one contains the other (for example, `colectivo` and `en colectivo`).

- Every new Spanish word and every new Spanish phrase needs its own entry with a complete English meaning, type, first-introduction sequence and context. Entries may come from a vocabulary card, a conjugation table, or `Lesson.translations` when the item should not become a flashcard.
- Include all forms and expressions the learner is expected to understand or produce. Do not assume that a word is known because it is common or because its parts have appeared before.
- A phrase has its own translation even when every component word has already been taught.
- Preserve accented distinctions such as `él/el`, `está/esta` and `qué/que`; use context-specific meanings for expressions that cannot be translated word by word.
- At first use, show the English meaning directly beside the new word or phrase in the objective's new-language panel and keep the complete English sentence translation under each Spanish model.
- On later appearances, render a translation tooltip above a Spanish term when the full English translation is not shown inline. It must work on hover, keyboard focus and tap/click. Do not translate ordinary English prose by accident.
- In mixed English instruction, Spanish words/phrases are explicitly wrapped in `[[double brackets]]` so their language identity and tooltip are unambiguous. Do not mark ordinary English words that happen to look like Spanish (`a`, `me`, `no`).
- The registry is the source of translations. Do not write one-off tooltip text in React components.

Current legacy content still needs a full first-use and marker migration. The runtime registry can derive entries from existing vocabulary cards, but that does not prove every Spanish token in every story, explanation, task, clue or feedback message has a complete contextual translation. New `standard-staged` content is held to the strict authoring gate below.

## Standard lesson authoring contract

All new lessons must use the existing staged application flow: **Learn → Words → Practice → Test**. Do not create a second teaching pattern or allow new lessons to silently inherit the legacy path.

The current published lessons are grandfathered as `legacy-staged` while they are migrated. New lesson IDs beyond the published set default to `standard-staged`. Every objective in a standard lesson must declare:

- A stable `objectiveId`.
- Its canonical `storyEventId`, `settingId`, and `participantIds`.
- One or more `newLanguageIds` that resolve to translation-registry entries introduced in this lesson.
- At least two non-empty explanation paragraphs and at least one Spanish model with a complete English sentence translation.
- Linked `guidedPracticeExerciseIds`, `applicationExerciseIds`, and `cumulativeReviewExerciseIds`; each ID must resolve to the correct exercise and mode.
- Any Spanish embedded in English explanations, scenarios, prompts, clues, examples or feedback must be marked so the renderer can translate it.

The validator rejects missing fields, duplicate IDs, unknown translation IDs, concepts introduced in the wrong lesson, exercises that do not exist, wrong exercise modes, participants outside the scene, setting mismatches, unmarked previously taught Spanish terms and Spanish-only words without individual translation entries. It scans model sentences, conjugation-table forms, vocabulary, practice/test answers, recognition choices, word banks and marked Spanish embedded in English teaching copy. The app renderer reads the same registry; it must not guess translations from English text.

## Clue schema

Each question uses optional progressive clues. All current test questions have two authored steps. Current legacy practice questions use existing authored hints where available and otherwise receive a mode-based scaffold until their individual clue copy is authored. Every `standard-staged` lesson must provide question-specific, authored practice clues; the validator rejects fallback scaffolds for those lessons.

The validator requires at least one clue for every question and at least two ordered authored clues for each test question. It also rejects clues containing a complete normalized accepted answer.
## Validation command

The curriculum architecture tests are part of the ordinary test suite:

```powershell
npm.cmd run test
npm.cmd run build
npm.cmd run check
```

The validator is deterministic and offline. It checks that every active chapter contains at least 20 lessons and evaluates prerequisite/reuse order using the manifest's learner-facing sequence, not numeric lesson IDs. It does not call an AI model or an external service. It catches mechanical consistency failures; it cannot determine whether Spanish sounds natural.
