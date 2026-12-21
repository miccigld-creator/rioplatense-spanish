# Curriculum architecture

## Design objective

The course is a growing, sequential programme for everyday Buenos Aires Spanish. The information architecture must remain navigable when it contains hundreds of lessons. The course overview must never render the entire lesson catalogue as one flat list.

## Hierarchy

Level, chapter, unit and lesson-plan records all carry explicit outcomes. Higher-level outcomes describe the capability learners should gain by combining the outcomes of their children. Planned levels may leave detailed outcomes empty until they are authored.

The canonical hierarchy is:

`Course → CEFR level → Chapter/theme → Unit → Lesson → Learning segment`

- **Course:** the complete Buenos Aires Spanish programme.
- **Level:** a CEFR proficiency band. The data model supports A1, A2, B1, B2, C1 and C2. A level is visible as active only when it has published chapters.
- **Chapter/theme:** a meaningful communication or grammar domain within a level. A chapter has a clear cumulative outcome.
- **Unit:** a small, coherent group of lessons within a chapter. Units are semantic groupings inside a chapter; the chapter is the only expandable navigation level.
- **Lesson:** a focused teaching event with explicit learning outcomes, prerequisites, new concepts and reused concepts.
- **Story beat:** a short scene in the learner's continuing Buenos Aires life. It carries the same people and places across lessons and gives the language task a reason to happen.
- **Learning segment:** one short teaching cycle. The target pattern is explanation → example → guided puzzle → cumulative retrieval.

The A1 course also has a continuing story arc. Each lesson displays its story beat separately from the objective-specific task. The learner moves through a language school, a neighbourhood, a home, local shops and cafés, work and social plans with a recurring group of people. The story is not decoration: the objective task must be a plausible action inside that scene, and later lessons must retrieve language already used in the story.

A published chapter must contain at least 20 lessons. The current A1 design uses 20 lessons per chapter, organized into four units of five lessons. A unit is a coherent learning sequence, not a wrapper created merely to reach a count. If a future level needs a different number of units, preserve the chapter minimum and the instructional logic.

## Lesson types

The schema permits these types:

| Type | Purpose |
|---|---|
| `grammar` | Teach a grammatical pattern and apply it in context. |
| `vocabulary` | Build and retrieve words grouped by meaning or situation. |
| `pronunciation` | Develop sound recognition, production and stress. |
| `communication` | Practise a real interaction, dialogue or speech act. |
| `review` | Retrieve and connect concepts from earlier lessons. |

A lesson may combine grammar and communication practice, but it should have one declared primary type.

## Learning outcomes

Outcomes must describe observable learner behaviour, not vague intentions.

Good: “Use the Buenos Aires vos form of IR to state where one person is going.”

Weak: “Understand IR.”

Each lesson needs at least one outcome. Chapter outcomes should summarize what learners can do after combining the lessons in that chapter.

## Current A1 curriculum

A1 is now organized as five published chapters with 20 lessons each (100 lessons total). Each chapter contains four units of five lessons. The original lesson IDs 1–11 are retained so existing progress records remain meaningful; the manifest defines the learner-facing course order independently of numeric IDs.

| Chapter | Units | Lessons |
|---|---|---:|
| People and identity | First introductions; Names and background; Family and personal details; Social conversation | 20 |
| Places and movement | City places and existence; Relative location; Transport and routes; Navigating the city | 20 |
| Needs and everyday things | Nouns and articles; Quantities and prices; Food and cafés; Shopping and payment | 20 |
| Descriptions and questions | Describing things; Describing people and asking questions; Questions and responses; Clarification and description lab | 20 |
| Everyday actions and plans | Present-tense foundations; Daily routines; Common verbs and skills; Plans and schedules | 20 |

The original eleven lessons remain the starting material within those chapters. Eighty-nine additional lessons extend them into a complete A1 learning sequence. New lessons include their own objectives, examples, vocabulary, three practice exercises, two mixed-test questions and two authored progressive clues per test question. All are currently marked `legacy-staged`: the application still uses Learn → Words → Practice → Test, rather than interleaving each explanation with its immediate practice.

## Navigation and scale

The sidebar and course overview show levels and chapters first. A learner expands a chapter to reveal its units and lesson rows. Units are plain headings, not a second expandable control or nested card. Every lesson row has the same full-width treatment, with completion state integrated into the row. This keeps the hierarchy visible without multiplying interaction layers.

Chapter and unit progress are computed from their lesson IDs. Do not store duplicate progress totals in curriculum metadata.

## Source of truth

- `src/curriculum.ts` contains levels, chapters, units, concepts and lesson plans.
- `src/data.ts` combines the original lessons with the generated A1 lesson objects. `getOrderedLessonIds()` in the curriculum manifest defines pedagogical order independently of the preserved storage IDs.
- `src/expanded-a1-lessons.ts` authors the 89 additional A1 lessons and their stable exercise IDs, examples, vocabulary and inline clue ladders.
- `src/expanded-a1-lessons.ts` also authors the connected story beats for Lessons 12–100; `src/data.ts` authors the story beats for the original eleven lessons. `Lesson.story` is rendered separately from each objective's immediate task.
- `src/exercise-clues.ts` contains progressively revealed exercise clues.
- `src/curriculum-validation.ts` checks hierarchy, prerequisites, cumulative reuse and clue coverage.
- `src/CourseOutline.tsx` renders expandable chapters, non-interactive unit headings and continuous display numbers for lesson rows.

The curriculum manifest is deliberately separate from the lesson body data. It lets the programme evolve without turning every lesson into a deeply nested object.
