# Curriculum content schema

## TypeScript source of truth

The typed contracts and current manifest live in `src/curriculum.ts`. Existing lesson content is in `src/data.ts`; the 89 additional A1 lessons are authored in `src/expanded-a1-lessons.ts` and combined by the data module. This split is intentional:

- `data.ts` owns the original eleven lesson bodies; `expanded-a1-lessons.ts` owns the 89 additional A1 lesson bodies and their lesson-specific objective plans.
- Each expanded lesson's objective plans are keyed by its stable lesson ID in `src/expanded-a1-lessons.ts`; there is no generic objective fallback.
- `curriculum.ts` owns course structure and pedagogical relationships.
- `exercise-clues.ts` owns question-specific progressive clue content.
- `curriculum-validation.ts` checks that these sources agree.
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


## Lesson story requirements

Every lesson has a required learner-facing `story` string. It is separate from the objective-specific `scenario`:

- `story` advances the same learner's life in Buenos Aires, with recurring people and places across the course.
- `scenario` gives the immediate speaking or writing task for the current objective.
- The story appears first; the objective task follows it. They must describe the same moment, not two unrelated situations.
- Story beats use simple English and do not introduce untaught Spanish words.
- A new lesson adds a real event, need, decision or result. Repeating a generic setting is not a story beat.
- Character names, relationships and locations must remain consistent across later lessons.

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

## Clue schema

Each question uses optional progressive clues. All current test questions have two authored steps. Current legacy practice questions use existing authored hints where available and otherwise receive a mode-based scaffold until their individual clue copy is authored. Once a lesson is marked `teacher-cycle`, every practice clue must be question-specific and authored; the validator rejects fallback scaffolds for those lessons.

The validator requires at least one clue for every question and at least two ordered authored clues for each test question. It also rejects clues containing a complete normalized accepted answer.

## Validation command

The curriculum architecture tests are part of the ordinary test suite:

```powershell
npm.cmd run test
npm.cmd run build
npm.cmd run check
```

The validator is deterministic and offline. It checks that every active chapter contains at least 20 lessons and evaluates prerequisite/reuse order using the manifest's learner-facing sequence, not numeric lesson IDs. It does not call an AI model or an external service. It catches mechanical consistency failures; it cannot determine whether Spanish sounds natural.
