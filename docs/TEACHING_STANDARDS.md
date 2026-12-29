# Global teaching standards

These standards apply to every lesson in the Buenos Aires Spanish course. Lesson-specific content may add detail, but it cannot override the global rules.

## 1. Learner and dialect

- Teach everyday spoken Spanish as used in Buenos Aires.
- Use `vos` for informal singular address and local voseo conjugations.
- Use `ustedes` for plural address. Do not teach `vosotros` as a local target form.
- Explanations and instructions are in English. Target-language material is in Spanish.
- Prefer natural, useful language over artificial sentences designed only to demonstrate a rule.
- Label regional, formal or context-specific alternatives when they matter.
- Treat Buenos Aires usage as the target, not as one option among equally weighted national variants. Use local everyday words such as `colectivo`, `subte`, `vereda`, `cuadra` and `departamento` when they fit the scene.
- Keep local voseo in target speech: `vos`, `sos`, `tenés`, `estás`, `podés`, `querés`, and voseo commands such as `vení`, `seguí` and `doblá`. Use `ustedes` for a group.
- Remember that `vos` normally uses `te` and possessives such as `tu/tus`; these are not signs that the course has switched to `tú`.
- Do not present pan-Hispanic forms as Buenos Aires targets. A form such as `tienes`, `quieres`, `puedes`, `autobús` or `vosotros` may appear only when the lesson clearly labels it as a contrast or a deliberately incorrect recognition choice.
- Use the Argentine letter names taught locally: `ve corta` for V, `be` or `be larga` when distinguishing B from V, `doble ve` for W, and `i griega` for Y. Label alternatives such as `uve` or `ye` as names used in other regions, not as the Buenos Aires model.

## 2. One consistent lesson system

Every lesson uses the same application sequence: **Learn → Words → Practice → Test**. Do not create a second teaching pattern or let new lessons bypass this flow.

- **Learn:** present focused objectives in order. Each objective has its own situation, plain-English explanation, Spanish models and complete English sentence translations. Display the new words and phrases with their meanings at first use.
- **Words:** teach the lesson's vocabulary sequentially. The learner attempts or reveals each card before advancing.
- **Practice:** use the linked guided-practice and application exercises. Each exercise has a stable ID and an authored explanation.
- **Test:** present a mixed checkpoint covering new material and previously introduced concepts, with progressive clues available where specified.
- **Review:** completed lesson items enter the existing local spaced-review queue.

Objectives should remain small and focused even though the UI has one staged flow. The content model links an objective to its vocabulary, models and exercises so the whole lesson can be validated as one unit. Do not describe the current UI as interleaving each objective with an immediate exercise; it does not do that yet.

## 2a. Progressive exercise difficulty across A1

Difficulty must follow the learner-facing course order, not numeric lesson IDs. The same grammar and vocabulary goals remain in the curriculum; only the way learners are asked to retrieve and produce them changes.

- **Early A1 (course sequence 1–20):** begin with recognition, choosing a single word, and recalling one word or a short phrase. Use a small word bank to build short expressions. Do not ask learners to translate or independently write complete English sentences in Spanish.
- **Guided construction (sequence 21–60):** continue building contextual answers from a small bank of words or natural word chunks. Both practice and mixed tests use this support for sentence-level tasks. Keep banks focused: normally 3–8 options, with every correct word available and a small number of plausible distractors drawn from current or earlier material.
- **Consolidation (sequence 61–80):** keep guided word-bank construction in practice, but begin requiring short independent answers in mixed tests. The independent task must use vocabulary and patterns already taught.
- **Independent A1 production (sequence 81–100):** practise and test short independent answers in familiar contexts. Reuse the same Buenos Aires vocabulary, voseo and story; do not turn the task into an unrelated long translation exercise.
- Every phase keeps a mix of recognition, short recall and contextual production. Multiple-choice recognition alone is insufficient; learners must progressively retrieve and arrange words themselves.
- Generated recall questions ask for one vocabulary item or a short phrase, never a full example sentence. A full-sentence translation prompt is not an acceptable substitute for a lesson-specific communicative task.
- The English instruction may describe a situation, but it must be short and direct. The amount of Spanish the learner must produce must match what has already been taught.
- A word bank is not a disguise for premature translation. It should let the learner practise known Spanish building blocks in a meaningful situation, not decode a long unfamiliar English sentence.

The stage boundaries are implemented using the order returned by `getOrderedLessonIds()`. Regression tests enforce the mode progression, word-bank completeness and the ban on full-sentence translation prompts in the first 60 lessons.

## 2b. Lesson objectives and clarity

Every lesson must have at least two individually authored objectives. Objectives are instructions to the learner, not descriptions of the course's teaching philosophy.

- Begin each objective title with a concrete action verb: ask, answer, choose, describe, form, locate, order, compare, write, and so on.
- Name the actual language task and the lesson's target grammar or vocabulary. “Ask where a place is using ¿Dónde está...?” is useful; “Understand location” is not.
- Explain what the learner should produce, distinguish, select or say. Use the target forms and words from that lesson in the explanation.
- Do not use generic objective templates, course-meta language or copy such as “move from recognizing the pattern to retrieving it” or “produce a complete response using [lesson title]”.
- Do not generate objectives from a lesson title, subtitle or first two examples. Write them for the lesson's real content.
- Do not use an untaught form as if it were already known. If a useful expression must appear early as a fixed phrase, label it as a memorized chunk and explain its role.
- Examples should model the objective, not replace the instruction. The objective must still make sense when read without the example.
- Define a grammar term in plain English before asking the learner to use the label. Do not assume that a term such as “reflexive pronoun” explains itself.
- For each new grammar pattern, make the explanation answer four practical questions: **What is it?** **Which person or situation uses it?** **How is it formed and where does each part go?** **Why does the learner need to choose this form?**
- When a form changes with the subject, show the relationship explicitly (for example, `yo → me`, `vos → te`) and explain what the matching form refers to.
- Vocabulary glosses for short function words must explain their role in the current lesson, not rely on a technical label alone.
- Keep one idea per paragraph. Use a separate paragraph for a definition, the form or word order, and an important contrast or reason. Use commas, colons, semicolons and arrows to show relationships; do not put several unrelated rules into one long sentence.
- Anchor every speaking or writing task in a specific, plausible situation. State who is speaking, who is listening or reading, what the speaker needs, and what response would solve that need. A short hypothetical scene (for example, checking into a hotel, ordering food or asking for directions) is preferable to a context-free instruction such as “give a spelling”.
- Store the situation separately from the grammar explanation and render it as a distinct, clearly labelled block before the teaching paragraphs. Do not repeat the same situation as the first explanation paragraph.
- Check that every example, Practice task, Test task, clue and feedback message actually practises the objective and the situation shown on that screen. Sharing a topic is not enough: a lesson about asking where several places are must not finish with a question about one place.
- Use plain learner language in optional clues as well as the main explanation. Replace labels such as “third-person singular subject pronoun” with the action the learner should take or the Spanish form they should use.
- Long highlighted phrases must wrap on narrow screens. A target expression should remain readable as one phrase, even when it spans more than one line.
- Every lesson objective must begin with a situation or carry one forward from the previous objective. A grammar label or a sentence pattern is not a situation by itself.
- Application prompts must preserve that situation: do not reduce the task to “translate this sentence” when the learner can be asked to say, write, ask or answer something a person in that situation actually needs.
- When teaching a multi-part expression, explain each new part in plain English before asking the learner to use it. Then show the complete expression in a realistic line of dialogue and explain what the listener should understand or do.
- Do not assume that bold Markdown will be visible in lesson copy. Mark target words and phrases with the app's explicit `[[target phrase]]` highlighting syntax, and check that the published screen actually highlights them.
- Put punctuation inside examples where it teaches the learner how to read a sequence, a question or a list. Use a comma after an opening sequence word when it introduces a sentence (for example, `Primero, me levanto.`).


The application has one standard lesson flow: **Learn → Words → Practice → Test**. The existing 100 published A1 lessons remain marked `legacy-staged` while they are migrated to the stricter content contract. New lesson IDs default to `standard-staged`; they cannot use a second teaching pattern or silently inherit legacy validation. Standard objectives link their new language, models, guided-practice exercises, application exercises and cumulative-review exercises by stable IDs. This is a content/validation contract; it does not claim that the current UI interleaves each objective with its exercise.

## 2c. One continuing story across the course

The learner follows one everyday life in Buenos Aires rather than visiting unrelated textbook scenes.

- Every published lesson has a short, visible story beat. The story follows the learner from a first day at a language school through meeting classmates, finding a home, using local services, shopping, working and making plans.
- Reuse a small cast consistently. Keep names, relationships, locations and objects stable unless the story explicitly explains a change.
- A new lesson must move the story forward: a person arrives, a new need appears, a decision is made, or an earlier problem is resolved. Do not use a generic scene that could be copied into any lesson.
- Show the continuing story separately from the immediate objective task. The story explains what is happening in the learner's life; the task says what the learner must say or do in that moment.
- The objective task must belong inside the story scene. Do not introduce a hotel, clinic, showroom or unrelated tourist unless that person or place is already part of the story or the lesson explains why it appears.
- Reuse earlier language in the story and tasks. A later lesson should feel like the next step in the same life, not a fresh textbook chapter with new strangers.
- Keep story copy in simple English. Keep target Spanish in the examples, vocabulary and tasks, and introduce every new Spanish word before requiring it.
- `src/course-story.ts` is the single story source: one event per lesson in curriculum order, each with a stable ID, previous-event link, registered participants and narrative.
- Register recurring characters once and set their first-introduction sequence. The learner must be present in every story event; a character cannot appear before their introduction.
- For new standard lessons, give the story event a registered setting. Each objective must list its participants and setting; all participants must belong to the canonical event and the setting must match.
- Objectives may advance the same event, but they may not silently create a different scene. A new location or participant must be explicitly introduced in the story.
- Deterministic checks can verify these references, not story causality, realism or natural dialogue. A human reviewer must still read all 100 events in sequence.

## 2d. Form scope and grammar accuracy

- State the exact grammatical scope being taught. If a lesson teaches only singular forms, do not describe those forms as matching singular and plural nouns.
- In verb + infinitive patterns, the finite verb still changes to match its subject; only the following infinitive stays in its base form. Model both parts together (for example, `quiero comer`, `querés comer`).
- Do not generalize a spelling or inflection rule beyond the forms it covers. When endings behave differently, show the distinction explicitly (for example, `verde → verdes`, `azul → azules`).
- Model a new plural, irregular or less frequent form in a complete phrase or sentence before asking the learner to recall it in isolation.
- When a word changes according to the speaker's gender or another unstated personal feature, explain whose feature controls the form (for example, `encantado/encantada` agrees with the speaker).

## 2e. Vocabulary articles and English glosses

- Keep Spanish definite articles on noun vocabulary cards so learners can see grammatical gender: `el estudiante`, `la madre`, `los padres`.
- Include the corresponding English definite article when it is natural and needed for the noun phrase: `el estudiante` = “the student”; `la madre` = “the mother”.
- Do not force “the” into English where English normally uses no article or a different construction. Examples include `el español` = “Spanish”, `el pelo` = “hair”, `el efectivo` = “cash”, `la cena` = “dinner”, and `el lunes` = “on Monday”.
- Keep a vocabulary headword distinct from its use in a sentence. `El estudiante` means “the student”, but `Él es estudiante` means “He is a student”. After `ser`, omit an article before a general profession or role; use an article when identifying a particular person or thing.


## 2f. First-use grammar and function words

- Explain a grammatical structure when the learner first needs it. Later lessons may deepen or compare it, but must not be the first place the learner is told what an already-used structure does.
- Define technical labels in plain English at first use. For example, a preposition is “a short connecting word that shows a relationship between parts of a sentence”; an article is “a small word before a noun”; an infinitive is “the unchanged dictionary form of a verb”.
- Give short function words a role-specific explanation, not only a one-word English gloss. For example, explain that `de` marks origin in `soy de Rusia`, introduces a reference place in `delante de la casa`, and links a quantity to its product in `un kilo de tomates`.
- When a construction has several parts, explain each part and then show the natural phrase. Do not imply that a phrase is an indivisible mystery merely because it is useful to memorize as a chunk.
- Introduce a simple first-use explanation immediately, even when a fuller grammar module appears later. Label useful early phrases as fixed expressions only when necessary; do not postpone every explanation until the formal grammar lesson.
- Every objective in the Learn stage must show at least one Spanish model with a complete English translation. Grammar-heavy objectives should normally show two or more contrasting examples.
- When examples are authored at lesson level, distribute them across the objective screens so they are visible where the related explanation appears. Do not leave translated examples unused in the runtime.
- Show both a natural English translation and a component explanation when the Spanish structure differs significantly from English, including `me llamo`, `me gusta`, `tener hambre`, and verb + infinitive combinations.
- Compare expressions that English translates similarly when their Spanish use differs. Examples include `delante de` versus `enfrente de`, `ser de` versus `estar en`, `hay` versus `estar`, and `qué` versus `cuál`.
- Do not introduce extra Spanish vocabulary inside a grammar explanation without an English meaning. When a new short function word becomes a learning target, include it in the lesson vocabulary or explicitly explain it in the Learn copy.
- Use lesson-specific teaching notes to explain why the structure exists, what each component contributes, and what changes when the learner chooses a different form. Avoid generic repeated advice that could be pasted into any lesson.

## 2g. Complete English meanings for every Spanish word and phrase

- Maintain one translation registry with stable IDs. Preserve accents and distinguish homographs such as `el/él`, `esta/está` and `que/qué`.
- A word and a multiword phrase are separate learning items. For example, `colectivo` and `en colectivo` each need their own contextual English meaning.
- At first use, display the new word or phrase with its English meaning alongside the objective. Keep a full English translation beneath every Spanish model sentence.
- When a previously taught term appears later and is not translated inline, show its English meaning in an accessible tooltip above the Spanish term. It must work with mouse hover, keyboard focus, Enter/Space and touch/click.
- In mixed English instruction, annotate embedded Spanish with `[[term]]` markers. The markers tell the renderer which text is Spanish; they prevent English words such as “a”, “me” or “no” from being misidentified.
- Never rely on colour highlighting alone to teach meaning. Highlighting identifies the current target; the English translation supplies its meaning.
- Use a phrase-specific contextual gloss where literal word-by-word translations are misleading. Explain the component structure separately when it matters.
- Do not add ad-hoc React tooltip text. Add or correct the registry entry and reference it from the lesson content.
- A word or phrase that is not part of the vocabulary deck or conjugation tables must be added to `Lesson.translations` with its own contextual English meaning.

The existing 100 lessons are not yet fully migrated to this contract. Their vocabulary-card terms seed the registry, but a vocabulary-card index cannot prove coverage of every Spanish word hidden in older story text, explanations, prompts, clues and feedback. Do not claim full-course translation coverage until the legacy migration and complete audit pass.

## 3. Cumulative learning

Learning is cumulative, not a sequence of isolated topics.

Every lesson after the first must deliberately retrieve at least one concept introduced earlier. Reuse should be meaningful: a new verb lesson can reuse familiar pronouns, articles, questions or sentence structures; a description lesson can reuse nouns and earlier verbs.

Every lesson plan must declare:
- `requires`: concepts the learner must already know before starting.
- `introduces`: concepts taught for the first time in this lesson.
- `reuses`: earlier concepts deliberately retrieved in this lesson.
- `outcomes`: observable things the learner can do after the lesson.

Never use an untaught word, grammatical form or construction in an exercise answer merely because it seems obvious to an adult.

## 4. Puzzles and progressive clues

Every practice puzzle and test question must offer at least one optional clue. Every mixed-test question must have at least two authored clue levels.

Clues are revealed one at a time:

1. **Context clue:** helps identify the intended meaning, speaker, situation or problem.
2. **Rule clue:** points to the relevant grammatical or vocabulary rule.
3. **Structure clue (optional):** helps the learner organize the answer without giving the full answer.

Rules:
- A clue must reduce uncertainty without writing the complete accepted answer.
- Do not expose a recognition option as a clue.
- Clues should not simply restate the prompt.
- Use a more explicit second clue rather than showing the full answer.
- Preserve clue order and assign stable IDs to exercises.
- Legacy practice questions without authored clues may use the current mode-based scaffold temporarily. New questions must have authored, question-specific clues.

The application records whether an answer used clues and how many were revealed. Overall accuracy and unaided accuracy must remain distinguishable. A clue-assisted correct answer is a useful result, but it is not equivalent to independent retrieval.

## 5. Exercise design

Use a mixture of:
- **Recognition:** select a correct form from plausible alternatives.
- **Recall:** produce a word or form without seeing the answer.
- **Application:** use the target language in a meaningful situation.

Recognition questions need one unambiguous correct choice and plausible distractors. Recall and application should normally require typed production. Application prompts should identify a communicative context, not just say “translate this” repeatedly.

Accepted answers must contain only genuinely acceptable variants. The deterministic checker ignores case, accents and basic punctuation, so do not add alternatives that become identical after normalization.

When an answer changes with gender, number, group composition or formal/informal address, either state the relevant detail in the prompt or accept every genuinely correct form. Never assume the learner's gender. If the task uses `vos` to address another person, make that speaker/listener relationship explicit (prefer a short direct quotation); distinguish it from a task in which the learner speaks about themself. Give every fact needed to produce the accepted answer, including the destination, quality, number or person being described. Clues must refer to the current task and must not carry over stale details from a previous version of the prompt.

## 6. Assessment

- Each lesson ends with a mixed test that samples the new concepts and selected earlier concepts.
- Test questions may have optional progressive clues. The test should not automatically reveal them.
- Each chapter should ultimately have a cumulative chapter examination that draws from all units in that chapter.
- A chapter examination must include both current-chapter learning and planned retrieval of earlier material.
- A learner must be able to revisit completed lessons. Passing a later checkpoint must not lock earlier content.

Chapter examinations are part of the curriculum design target; a dedicated chapter-exam runtime and result model are not yet implemented.

## 7. Error-driven remediation

A wrong answer should be connected to the concept it tests. The long-term remediation loop is:

`Mistake → concept → recommended lesson or explanation → targeted practice → retry`

Do not recommend an arbitrary lesson based only on its title. The concept metadata must support the mapping.

The current app records recent mistakes and schedules spaced review. Concept-level recommendations are a planned extension, not an existing feature.

## 8. Spaced review

Keep spaced review distinct from immediate guided practice and remediation:
- Immediate practice follows a new explanation.
- Cumulative practice retrieves previous learning inside a later lesson.
- Spaced review schedules retrieval over time.
- Remediation responds to a specific weakness.

These mechanisms complement each other; one does not replace the others.

## 9. Quality assurance

The automated validator must run across the entire curriculum, not only the lesson currently being authored. It checks hierarchy integrity, stable IDs, concept ordering, deliberate cumulative reuse, outcomes, answer/choice integrity and clue coverage.

Human review remains necessary for naturalness, factual grammar accuracy, pedagogical clarity and contextual suitability. For a small edit, review the changed lesson and its dependencies. For a course release, sample lessons across chapters and inspect the complete learning flow.

## 10. Beginner readability gate

Before publishing or revising a lesson, read it in the learner's actual curriculum order, not in isolation. Check every objective, explanation, vocabulary card, example, practice prompt, test prompt, clue and feedback message against what the learner has already been taught.

A lesson passes only when all of the following are true:

- Every Spanish content word in an example or exercise has already been taught, appears in that lesson's vocabulary with a clear English meaning, or is explained immediately before it is used. Proper names and unavoidable function words may be handled in context, but do not assume that a common word is already known.
- A new grammar construction is explained in plain English before the learner is asked to recognize or use it. Define technical grammar labels only when they are needed; prefer a direct explanation of what the learner should say or write.
- Examples use previously learned words and constructions, or the lesson explicitly introduces and glosses the new material before the example.
- Every vocabulary card is used in that lesson's explanation, example, practice, test or a clearly identified learning outcome. Remove cards that serve no purpose in the lesson.
- Every prompt states a concrete, unambiguous task and gives the situation or information needed to answer it. Avoid generic directions such as “identify the target form” or unexplained references to a “model”.
- Highlighting marks only the term or phrase being taught in the current objective or exercise. A highlight is a visual cue, not a substitute for an English meaning or explanation.
- Each objective names an observable learner action and the language needed to perform it.
- No technical teaching or grammar terminology appears before it is defined in plain English.

Do not approve a lesson because its headings, concept IDs, answer keys or clue counts pass automated validation. Automated checks are necessary but do not establish beginner readability. A human review must follow the full learner sequence and inspect the visible copy.