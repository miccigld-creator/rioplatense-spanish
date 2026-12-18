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
- **Unit:** a small, coherent group of lessons within a chapter. Units are the navigation boundary for lesson lists.
- **Lesson:** a focused teaching event with explicit learning outcomes, prerequisites, new concepts and reused concepts.
- **Learning segment:** one short teaching cycle. The target pattern is explanation → example → guided puzzle → cumulative retrieval.

A unit will normally contain a small number of lessons (a planning guide is 3–6), but this is not a hard technical limit. Avoid creating units solely to satisfy a numeric target.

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

## Current A1 migration

The first eleven lessons are organized as follows:

| Chapter | Unit | Existing lesson |
|---|---|---|
| People and identity | Talking about people | 1. Personal pronouns |
| People and identity | Identity and professions | 2. SER |
| Places and movement | Location and states | 3. ESTAR |
| Places and movement | Going places | 4. IR |
| Needs and everyday things | Possession and needs | 5. TENER |
| Needs and everyday things | Nouns and articles | 6. Articles and nouns |
| Descriptions and questions | Describing people and things | 7. Adjective agreement |
| Descriptions and questions | Questions and negative statements | 8. Questions and negation |
| Everyday actions | Regular present-tense verbs | 9. Regular -AR; 10. Regular -ER/-IR |
| Everyday actions | Common irregular verbs | 11. Everyday irregular verbs |

This grouping does not imply that A1 is complete. It is the initial published portion of the level.

## Navigation and scale

The sidebar and course overview show levels and chapters first. A learner opens a chapter to reveal its units, then opens a unit to reveal its lessons. Only one chapter and one unit are expanded at a time. This prevents a 200-lesson catalogue from becoming a 200-row panel.

Chapter and unit progress are computed from their lesson IDs. Do not store duplicate progress totals in curriculum metadata.

## Source of truth

- `src/curriculum.ts` contains levels, chapters, units, concepts and lesson plans.
- `src/data.ts` contains lesson teaching content and stable exercise IDs.
- `src/exercise-clues.ts` contains progressively revealed exercise clues.
- `src/curriculum-validation.ts` checks hierarchy, prerequisites, cumulative reuse and clue coverage.
- `src/CourseOutline.tsx` renders the collapsible hierarchy.

The curriculum manifest is deliberately separate from the lesson body data. It lets the programme evolve without turning every lesson into a deeply nested object.
