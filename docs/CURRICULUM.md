# Curriculum and authoring standards

## Intended learner

A beginner whose instruction language is English and whose target is everyday spoken Spanish in Buenos Aires. The app is not a general-purpose Spain/Latin America survey.

## Dialect rules

- Use `vos` for informal singular second person.
- Use Argentine conjugations such as `sos`, `tenés`, `estás`, `vas`, `tenés`, and imperative forms such as `decime` where taught.
- Use `ustedes` for plural second person; do not teach `vosotros` as an Argentine target form.
- Prefer ordinary Buenos Aires vocabulary. Do not force slang into every example.
- Label regional or context-specific alternatives when relevant.

## Teaching language and order

All explanations and task instructions are in English. Spanish is used for target forms and examples.

Every lesson should be structured as:

1. Learning goal and short explanation.
2. Grammar/conjugation table where useful.
3. Contextual examples with English meaning.
4. Vocabulary introduced one word at a time. Show the English meaning first, ask the learner to type the Rioplatense Spanish word, and allow an explicit reveal when they do not know it. The card flips to show the Spanish form and its meaning.
5. Practice exercises.
6. One concise takeaway.

Do not put an exercise before its required grammar and vocabulary. Do not assume a word is known merely because it is common.

## Exercise authoring

Each exercise must include:

- A clear English prompt, unless the exercise explicitly tests Spanish recognition.
- One or more exact, natural target answers.
- Accepted variants for subject pronoun omission and legitimate gender alternatives where appropriate.
- A brief explanation naming the relevant rule.

The deterministic checker ignores case, accents, and basic punctuation. It still checks word order and verb forms. Do not add broad variants just to make an exercise pass.

## Lesson content currently included

| ID | Topic | Main objective |
|---:|---|---|
| 1 | Personal pronouns | Recognize yo, vos, él, ella, nosotros, ustedes, ellos |
| 2 | SER | Express identity, profession, origin, and defining traits |
| 3 | ESTAR | Express location and temporary states |
| 4 | IR | Express movement and destinations with `a` |
| 5 | TENER | Express possession and everyday needs |

## Quality checks

Before merging any curriculum change into `main`:

- Read every new word, example, prompt, answer variant, and explanation as a beginner would.
- Verify every exercise uses previously introduced vocabulary and grammar.
- Check gender agreement and omitted pronoun variants.
- Use Rioplatense forms consistently.
- Add or update automated curriculum tests when new structural rules are introduced.
