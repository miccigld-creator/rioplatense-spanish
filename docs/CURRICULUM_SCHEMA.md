# Curriculum content schema

## TypeScript source of truth

The typed contracts and current manifest live in `src/curriculum.ts`. The current lesson content remains in `src/data.ts`. This split is intentional:

- `data.ts` owns the lesson body: objectives, vocabulary, examples, practice and test questions.
- `curriculum.ts` owns course structure and pedagogical relationships.
- `exercise-clues.ts` owns question-specific progressive clue content.
- `curriculum-validation.ts` checks that these sources agree.

## Required hierarchy fields

| Entity | Required fields |
|---|---|
| Level | stable ID, CEFR code, title, description, status, learning outcomes, chapter IDs |
| Chapter | stable ID, parent level, order, title, description, learning outcomes, unit IDs |
| Unit | stable ID, parent chapter, order, title, description, learning outcomes, lesson IDs |
| Concept | stable ID, title, domain/area |
| Lesson plan | lesson ID, unit ID, primary type, outcomes, prerequisites, introduced concepts, reused concepts, teaching pattern |
| Exercise | stable ID, mode, prompt, accepted answers, explanation |
| Clue | level, kind, text and source |

Exercise IDs use readable stable identifiers such as `l06-test-02`. Do not use array positions as the identity of a question. Reordering an exercise must not silently attach its clues to a different question.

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

The validator is deterministic and offline. It does not call an AI model or an external service. It is intended to catch mechanical consistency failures; it cannot determine whether Spanish sounds natural.
