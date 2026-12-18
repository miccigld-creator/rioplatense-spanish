# Curriculum and authoring standards

## Intended learner

A beginner whose instruction language is English and whose target is everyday spoken Spanish in Buenos Aires. The app is not a general-purpose Spain/Latin America survey.

## Dialect rules

- Use `vos` for informal singular second person.
- Use Argentine conjugations such as `sos`, `tenés`, `estás`, `vas`, and imperative forms such as `decime` where taught.
- Use `ustedes` for plural second person; do not teach `vosotros` as an Argentine target form.
- Prefer ordinary Buenos Aires vocabulary. Do not force slang into every example.
- Label regional or context-specific alternatives when relevant.

## Teaching sequence

All explanations and task instructions are in English. Spanish is used for target forms and examples.

Each lesson follows this sequence:

1. **Focused objectives:** divide the topic into two or more small teachable ideas. Each objective has one explanation and either the relevant rows of a table or examples that add new information. When a table already gives a conjugation mapping, do not restate bare subject-plus-verb forms beneath it. Lesson-level examples should add context rather than repeat objective examples.
2. **Vocabulary:** introduce every word used in exercises with the sequential English-cue / Spanish-recall deck. The learner must attempt or reveal each item before advancing.
3. **Practice:** change the retrieval task rather than repeating translation prompts only:
   - Recognition: choose the correct form from plausible alternatives.
   - Recall: produce a form or phrase without seeing the answer.
   - Application: use the target language in a short, meaningful context.
4. **Mixed test:** a separate checkpoint mixes the lesson objectives and selected earlier concepts. Questions offer optional progressive clues; answers reached with clues are recorded separately from unaided retrieval. Lesson 5 also retrieves previously taught SER, ESTAR, and IR material.
5. **Spaced review:** after lesson completion, vocabulary, practice, and test prompts enter a local review queue. The first review is due after one day. Correct reviews progress through 3, 7, 14, 30, and 60-day intervals. An incorrect review resets the next interval to one day.

Do not present an exercise before its required grammar and vocabulary. Do not assume a word is known merely because it is common. Learners may reopen completed stages; review must not lock past content.


## Pronoun mapping table

In the personal-pronoun mapping table, put the Spanish **PRONOUN** column first and the English **MEANING** column second. Highlight each pronoun and its English meaning word (I, you, he, she, we, they). Keep qualifiers such as “informal, singular”, “formal, singular”, and “plural” plain and unhighlighted.

## Inline term highlighting

The active lesson drives inline highlighting. The UI automatically collects Spanish terms from that lesson's vocabulary deck and the forms in its conjugation table, then highlights those terms in lesson explanations, examples, exercise prompts and feedback. Recognition choices remain plain text for quick comparison. Regular plural forms of one-word vocabulary items are included when those forms are actually used in the lesson content.

Use explicit double-bracket annotations for terms that cannot be inferred from those sources, including English labels and single-letter Spanish targets.

Examples:
- Mark the mapping as `[[yo]]` and `[[I]]`.
- Mark informal singular address as `[[vos]]` and `[[you]]`.
- Mark third-person singular forms as `[[él]]` and `[[ella]]`.
- Mark `[[tú]]` when contrasting it with local usage.
- Mark the Spanish destination preposition as `[[a]]` in mixed English teaching copy; do not automatically highlight every English article “a”. Spanish-only answer displays can highlight one-letter vocabulary entries directly.

Do not mark every occurrence of the English word “you” or “I”. Ordinary instructional language stays plain: “Use yo when you speak about yourself.” In that sentence, yo is the target term; you is simply part of the instruction.

Keep exercise answers and recognition choices plain. They are used by deterministic matching and must not contain presentation markup. The renderer adds visual highlighting without changing the authored answer values.


## Article and adjective agreement notes

For feminine singular nouns beginning with a stressed /a/ sound, the definite article immediately before the noun takes the form **el** (*el agua*), and the singular indefinite article normally takes the preferred form **un** (*un agua*), although **una agua** is also grammatically accepted and less common. This is an article-form exception only: the noun remains feminine, so adjectives and other agreeing words remain feminine (*el agua fría*, *un agua fría*). The plural uses feminine articles (*las aguas*, *unas aguas*). In a café order, *un agua* means one serving of water, with the container understood. Do not generalize the rule to every noun beginning with the letter a; the initial /a/ must be stressed. When a modifier comes between the article and noun, use the normal feminine article: *la misma agua*.

For adjective patterns, teach -o/-a gender changes and plural marking first. Explain that many -e and consonant-ending adjectives have one form for masculine and feminine but still mark number. Present these as common patterns, not exhaustive rules for every adjective.

## Exercise authoring

Each exercise must include:

- A clear English prompt, unless the exercise explicitly tests Spanish recognition.
- One or more exact, natural target answers.
- Accepted variants for subject pronoun omission and legitimate gender alternatives where appropriate.
- A brief explanation naming the relevant rule.
- A stable exercise ID and at least one useful clue. Mixed-test questions require at least two progressive clue levels that do not reveal a complete accepted answer.
- For recognition exercises, at least three plausible choices and one choice that matches an accepted answer.
- For mixed-test questions, no hint that gives away the answer.

The deterministic checker ignores case, accents, and basic punctuation. It still checks word order and verb forms. Do not add broad variants just to make an exercise pass.

## Lesson content currently included

| ID | Topic | Focused learning goals |
|---:|---|---|
| 1 | Personal pronouns | Singular speakers, third-person references, and group pronouns |
| 2 | SER | Singular forms, plural forms, identity and professions |
| 3 | ESTAR | Singular forms, plural forms, location and states |
| 4 | IR | Singular forms, plural forms, destinations and the `al` contraction |
| 5 | TENER | Singular forms, plural forms, possession and everyday needs; cumulative retrieval |
| 6 | Articles and nouns | Definite and indefinite articles, grammatical gender, and plural nouns |
| 7 | Adjective agreement | Gender and number agreement; adjectives with stable gender forms |
| 8 | Questions and negation | Yes/no questions, question words, and `no` before the conjugated verb |
| 9 | Regular -AR verbs | Present-tense endings, including the Buenos Aires `vos` form |
| 10 | Regular -ER and -IR verbs | Present-tense endings and the distinction between their `nosotros` forms |
| 11 | Everyday irregular verbs | Common present-tense forms of HACER, QUERER, and PODER |

## Quality checks

Before merging curriculum changes into `main`:

- Read every new word, example, prompt, answer variant, and explanation as a beginner would.
- Mark target pronouns explicitly in visible copy; keep ordinary instructional pronouns unmarked.
- Keep accepted answers and recognition choices free of display markup.
- Verify every exercise uses previously introduced vocabulary and grammar.
- Check gender agreement and omitted pronoun variants.
- Use Rioplatense forms consistently.
- Verify every objective contains a clear explanation and either relevant table rows or useful examples. Examples must add information rather than duplicate a table.
- Verify every recognition option set includes a correct answer and plausible distractors.
- Verify each lesson has a separate mixed test with optional progressive clues.
- Verify every practice puzzle and test question has a clue; test questions have at least two authored steps.
- Verify new lessons reuse previously taught concepts and declare prerequisites, new concepts and learning outcomes in the curriculum manifest.
- Add or update automated curriculum and review-scheduler tests for new rules.


## Buenos Aires IPA convention

The IPA dictionary is ready for use by the vocabulary deck; after UI integration, display broad IPA when a card is revealed. Use these conventions consistently:

- Use slash-delimited broad transcriptions and mark primary lexical stress with `ˈ` before the stressed syllable. Represent the stressed-initial-/a/ noun *agua* as /ˈagwa/.
- Model Argentine seseo: orthographic `s`, `z`, and soft `c` are pronounced /s/; do not use /θ/.
- Model the common Buenos Aires rehilado realization of written `y` and `ll` as /ʃ/. The voiced postalveolar /ʒ/ is also used by some speakers; do not present either realization as universal.
- Keep transcriptions broad. Do not encode variable aspiration/deletion of syllable-final /s/ or every connected-speech allophone.
- Teach the local present-indicative voseo forms and stress: `hablás`, `comés`, `vivís`, `tenés`, `querés`, `podés`. Do not teach `comís` as the standard Buenos Aires target.
- IPA is a pronunciation aid, not a replacement for listening to local speakers. Add audio only after the recording source and regional reading have been verified.

References: RAE/ASALE, *Diccionario panhispánico de dudas*, entry “voseo” (https://www.rae.es/dpd/voseo); “Argentine Spanish”, *Journal of the International Phonetic Association* (https://www.cambridge.org/core/journals/journal-of-the-international-phonetic-association/article/argentine-spanish/2B2B77C73AC33BDC2BBC79F242ADC682).


See [Curriculum architecture](./CURRICULUM_ARCHITECTURE.md), [Global teaching standards](./TEACHING_STANDARDS.md), and [Curriculum schema](./CURRICULUM_SCHEMA.md) for the course-wide structure and authoring contract.
