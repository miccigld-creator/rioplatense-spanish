import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'
import { emptyProgress, normalizeProgress } from '../src/storage.ts'
import { checkAnswer } from '../src/answer-check.ts'
import { getExerciseClues } from '../src/exercise-clues.ts'
import { getOrderedLessonIds, getNextAvailableLessonId, isLessonUnlocked } from '../src/curriculum.ts'

test('A1 contains 100 lessons in curriculum order and preserves stable lesson IDs', () => {
  const orderedIds = getOrderedLessonIds()
  assert.equal(lessons.length, 100)
  assert.equal(orderedIds.length, 100)
  assert.equal(new Set(orderedIds).size, 100)
  assert.deepEqual(new Set(lessons.map((lesson) => lesson.id)), new Set(orderedIds))
  assert.deepEqual(orderedIds.slice(0, 5), [1, 2, 12, 13, 14])
  assert.ok(lessons.some((lesson) => lesson.id === 1 && lesson.title === 'Personal pronouns'))
  assert.ok(lessons.some((lesson) => lesson.id === 11 && lesson.title === 'Everyday irregular verbs'))
  assert.ok(lessons.some((lesson) => lesson.id === 100))
})

test('every A1 lesson advances one visible story with recurring people and places', () => {
  assert.ok(lessons.every((lesson) => typeof lesson.story === 'string' && lesson.story.trim().length >= 40))
  assert.equal(new Set(lessons.map((lesson) => lesson.story)).size, lessons.length)

  const countMentions = (name) => lessons.filter((lesson) => lesson.story.includes(name)).length
  assert.ok(countMentions('Ana') >= 20)
  assert.ok(countMentions('Martina') >= 2)
  assert.ok(countMentions('Tomás') >= 3)

  const spelling = lessons.find((lesson) => lesson.id === 16)
  const directions = lessons.find((lesson) => lesson.id === 42)
  const finalLesson = lessons.find((lesson) => lesson.id === 100)
  assert.match(spelling.story, /Martina.*surname|surname.*Martina/iu)
  assert.match(directions.story, /Ana|station|street/iu)
  assert.match(finalLesson.story, /Ana.*work|work.*Ana/iu)
})

test('early introduction distractors do not introduce later grammar or vocabulary', () => {
  const byId = (id) => lessons.find((lesson) => lesson.id === id)
  const introductions = byId(13)
  const nameQuestions = byId(14)
  assert.ok(introductions && nameQuestions)

  const earlyChoiceText = introductions.exercises
    .concat(introductions.testExercises)
    .flatMap((exercise) => exercise.choices ?? [])
    .join(' ')
  assert.doesNotMatch(earlyChoiceText, /te llamás|se llama|nos llamamos|de dónde/iu)

  const nameChoiceText = nameQuestions.exercises
    .concat(nameQuestions.testExercises)
    .flatMap((exercise) => exercise.choices ?? [])
    .join(' ')
  assert.doesNotMatch(nameChoiceText, /se llaman|de dónde|cuál|dirección/iu)
  assert.match(nameChoiceText, /¿Cómo me llamo\?/u)
  assert.match(nameChoiceText, /¿Cómo soy\?/u)
})

test('accepted answers use Buenos Aires voseo rather than tú conjugations', () => {
  const nonLocalPresentForms = /\b(?:tienes|quieres|puedes|eres|haces|vienes|dices|sabes|hablas|comes|vives|escribes|trabajas|estudias)\b/iu
  for (const lesson of lessons) {
    for (const exercise of [...lesson.exercises, ...lesson.testExercises]) {
      for (const answer of exercise.answers) {
        assert.doesNotMatch(answer, nonLocalPresentForms, lesson.title + ': accepted target answer must use Buenos Aires forms')
      }
    }
  }
})

test('new lessons unlock sequentially only after every previous lesson is passed', () => {
  const ids = getOrderedLessonIds()

  assert.equal(getNextAvailableLessonId([]), ids[0])
  assert.equal(isLessonUnlocked(ids[0], []), true)
  assert.equal(isLessonUnlocked(ids[1], []), false)
  assert.equal(isLessonUnlocked(ids[5], []), false)

  const firstTwoPassed = ids.slice(0, 2)
  assert.equal(getNextAvailableLessonId(firstTwoPassed), ids[2])
  assert.equal(isLessonUnlocked(ids[0], firstTwoPassed), true, 'passed lessons remain available for review')
  assert.equal(isLessonUnlocked(ids[1], firstTwoPassed), true, 'passed lessons remain available for review')
  assert.equal(isLessonUnlocked(ids[2], firstTwoPassed), true)
  assert.equal(isLessonUnlocked(ids[3], firstTwoPassed), false)

  const outOfOrderLegacyProgress = [ids[0], ids[2], ids[3]]
  assert.equal(isLessonUnlocked(ids[2], outOfOrderLegacyProgress), true, 'previously passed lessons remain reviewable')
  assert.equal(isLessonUnlocked(ids[4], outOfOrderLegacyProgress), false, 'a later lesson stays locked while an earlier lesson is incomplete')
  assert.equal(getNextAvailableLessonId(ids), null)
  assert.equal(isLessonUnlocked(9999, ids), false)
})

test('article lesson teaches the feminine el agua exception explicitly', () => {
  const articles = lessons.find((lesson) => lesson.title === 'Articles and nouns')
  assert.ok(articles)
  assert.ok(articles.vocabulary.some((word) => word.spanish === 'el agua'))
  assert.ok(articles.objectives.some((objective) =>
    objective.explanation.some((paragraph) => paragraph.includes('feminine') && paragraph.includes('las aguas')),
  ))
})

test('definite-article vocabulary cards use the natural English determiner', () => {
  const zeroArticleGlosses = new Set(['el español', 'el efectivo', 'el pelo', 'la cena'])

  for (const lesson of lessons) {
    for (const word of lesson.vocabulary) {
      const spanish = word.spanish.normalize('NFC').trim().toLocaleLowerCase()
      if (!/^(?:el|la|los|las)\s+/u.test(spanish) || zeroArticleGlosses.has(spanish)) continue
      assert.match(
        word.english,
        /^(?:the|on)\b/iu,
        lesson.title + ': add the English determiner where the Spanish vocabulary phrase includes a definite article: ' + word.spanish,
      )
    }
  }

  const professions = lessons.find((lesson) => lesson.id === 19)
  const student = professions?.vocabulary.find((word) => word.spanish === 'el estudiante / la estudiante')
  assert.equal(student?.english, 'the student')

  const professionCopy = [
    professions?.rule ?? '',
    ...(professions?.objectives.flatMap((objective) => objective.explanation) ?? []),
  ].join(' ').replace(/\[\[([^\]]+)\]\]/gu, '$1')
  assert.match(professionCopy, /el estudiante means “the student”/iu)
  assert.match(professionCopy, /él es estudiante means “he is a student”/iu)

  const family = lessons.find((lesson) => lesson.id === 20)
  assert.ok(family?.examples.some((example) =>
    example.spanish === 'El hermano es estudiante.' && example.english === 'The brother is a student.',
  ))
})

test('every lesson teaches vocabulary and examples before practice', () => {
  for (const lesson of lessons) {
    assert.ok(lesson.vocabulary.length > 0, `${lesson.title} must have vocabulary`)
    assert.ok(lesson.examples.length > 0, `${lesson.title} must have examples`)
    assert.ok(lesson.exercises.length > 0, `${lesson.title} must have exercises`)
  }
})

test('every topic is divided into focused objectives and a separate mixed test', () => {
  for (const lesson of lessons) {
    assert.ok(lesson.objectives.length >= 2, `${lesson.title}: add focused objectives`)
    for (const objective of lesson.objectives) {
      assert.ok(objective.title.trim(), `${lesson.title}: objective needs a title`)
      assert.ok(Array.isArray(objective.explanation), `${lesson.title}: explanation must have explicit paragraphs`)
      assert.ok(objective.explanation.length >= 2, `${lesson.title}: split the explanation into readable paragraphs`)
      assert.ok(objective.explanation.every((paragraph) => paragraph.trim()), `${lesson.title}: explanation contains an empty paragraph`)
      if (objective.examples) {
        assert.ok(Array.isArray(objective.examples), `${lesson.title}: examples must be an array`)
        assert.ok(objective.examples.every((example) => example.spanish.trim() && example.english.trim()), `${lesson.title}: examples cannot be empty`)
      }
    }
    assert.ok(lesson.testExercises.length >= 2, `${lesson.title}: add a mixed test`)
  }
})

test('every lesson objective tells the learner what action to perform', () => {
  const actionLedTitle = /^(Accept|Add|Agree|Ask|Answer|Build|Change|Check|Choose|Classify|Combine|Compare|Complete|Confirm|Connect|Conjugate|Describe|Direct|Disagree|Distinguish|End|Explain|Express|Form|Give|Greet|Identify|Intensify|Introduce|Invite|Keep|Locate|Make|Match|Name|Negate|Open|Order|Pay|Place|Point|Produce|Quantify|Read|Recognize|Refer|Remember|Request|Respond|Return|Say|Select|Sequence|Share|Signal|Soften|Spell|State|Talk|Tell|Thank|Use|Write)\b/

  for (const lesson of lessons) {
    for (const objective of lesson.objectives) {
      assert.match(objective.title, actionLedTitle, `${lesson.title}: objective title must describe a learner action`)
      const copy = [objective.title, ...objective.explanation].join(' ')
      assert.doesNotMatch(
        copy,
        /Move from recognizing the pattern to retrieving it without copying the model|Produce a complete response using|Identify the target form or expression in this model/i,
        `${lesson.title}: generic objective boilerplate must not return`,
      )
    }
  }
})

test('recognition questions have selectable options matching an accepted answer', () => {
  for (const lesson of lessons) {
    for (const exercise of [...lesson.exercises, ...lesson.testExercises]) {
      if (exercise.mode !== 'recognize') continue
      assert.ok((exercise.choices?.length ?? 0) >= 3, `${lesson.title}: recognition needs plausible distractors`)
      assert.ok(exercise.choices?.every((choice) => !choice.includes('[[')), `${lesson.title}: recognition choices must remain plain for answer checking`)
      const matchingChoices = exercise.choices?.filter((choice) => checkAnswer(choice, exercise.answers)) ?? []
      assert.equal(matchingChoices.length, 1, `${lesson.title}: recognition must have exactly one correct choice`)
      const normalizedChoices = exercise.choices?.map((choice) => choice.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[¿?¡!.,;:]/g, '').replace(/\s+/g, ' ').trim()) ?? []
      assert.equal(new Set(normalizedChoices).size, normalizedChoices.length, `${lesson.title}: recognition choices must be unique`)
    }
  }
})

test('accepted answers and recognition choices stay free of display markup', () => {
  for (const lesson of lessons) {
    for (const exercise of [...lesson.exercises, ...lesson.testExercises]) {
      assert.ok(exercise.answers.every((answer) => !answer.includes('[[')), `${lesson.title}: accepted answers must remain plain`)
      assert.ok((exercise.choices ?? []).every((choice) => !choice.includes('[[')), `${lesson.title}: choices must remain plain`)
    }
  }
})

test('everyday irregular verb forms are explicit lesson targets', () => {
  const lesson = lessons.find((item) => item.title === 'Everyday irregular verbs')
  assert.ok(lesson)
  const visibleCopy = JSON.stringify({
    intro: lesson.intro,
    rule: lesson.rule,
    objectives: lesson.objectives,
    examples: lesson.examples,
    takeaway: lesson.takeaway,
  })
  for (const form of ['hago', 'hacés', 'hace', 'hacemos', 'hacen', 'quiero', 'querés', 'quiere', 'quieren', 'queremos', 'puedo', 'podés', 'puede', 'pueden', 'podemos']) {
    assert.ok(visibleCopy.includes(`[[${form}]]`), `${form} should be marked as a taught target`)
  }
})

test('every exercise has a prompt, at least one accepted answer, and an explanation', () => {
  for (const lesson of lessons) {
    for (const exercise of [...lesson.exercises, ...lesson.testExercises]) {
      assert.ok(exercise.prompt.trim(), `${lesson.title}: blank prompt`)
      assert.ok(exercise.answers.length > 0, `${lesson.title}: no accepted answers`)
      assert.ok(exercise.answers.every((answer) => answer.trim()), `${lesson.title}: blank accepted answer`)
      assert.ok(exercise.explanation.trim(), `${lesson.title}: missing explanation`)
    }
  }
})

test('every objective has a separately rendered situation and every application task is contextual', () => {
  for (const lesson of lessons) {
    for (const objective of lesson.objectives) {
      assert.ok(objective.scenario?.trim(), `Lesson ${lesson.id}: objective has no separate situation: ${objective.title}`)
      assert.match(
        objective.scenario,
        /^(?:At |You |A |An |Someone |Several |The |When |During |As |On |In |After |Your |Imagine |Ask (?:a |an |the |someone|your )|Tell (?:a |an |the |someone|your )|Invite (?:a |an |the |someone|your ))/iu,
        `Lesson ${lesson.id}: objective situation does not establish a scene: ${objective.title}`,
      )
      assert.ok(objective.explanation.length >= 2, `Lesson ${lesson.id}: objective needs separate teaching paragraphs`)
      assert.ok(
        !objective.explanation[0].startsWith(objective.scenario),
        `Lesson ${lesson.id}: situation has been duplicated inside the explanation`,
      )
    }

    for (const exercise of [...lesson.exercises, ...lesson.testExercises]) {
      if (exercise.mode !== 'apply') continue
      assert.match(
        exercise.prompt,
        /^(?:At |You |A |An |Someone |Several |The |When |During |As |On |In |After |Your |Imagine |Ask (?:a |an |the |someone|your )|Tell (?:a |an |the |someone|your )|Invite (?:a |an |the |someone|your ))/iu,
        `Lesson ${lesson.id}: application prompt is context-free: ${exercise.prompt}`,
      )
      assert.doesNotMatch(
        exercise.prompt,
        /^Translate:/iu,
        `Lesson ${lesson.id}: application prompt still uses a bare translation command`,
      )
    }
  }
})

test('high-risk lesson scenarios match the objective and its application answer', () => {
  const get = (id) => lessons.find((lesson) => lesson.id === id)

  const cases = [
    { id: 12, objective: 1, scenario: /visit a friend during the afternoon|greeting that fits the time/iu, answer: 'hola' },
    { id: 13, objective: 1, scenario: /tell them your name with soy|first meet/iu, answer: 'soy ana' },
    { id: 15, objective: 1, scenario: /initials M-A|spell the initials/iu, answer: 'eme, a' },
    { id: 21, objective: 1, scenario: /shared book collection|our book/iu, answer: 'nuestro libro' },
    { id: 25, objective: 1, scenario: /thank the server|attention/iu, answer: 'disculpá' },
    { id: 34, objective: 1, scenario: /bathrooms|where they are/iu, answer: '¿dónde están los baños?' },
    { id: 35, objective: 1, scenario: /bank.*between|between.*pharmacy/iu, answer: 'el banco está entre la farmacia y la plaza' },
    { id: 36, objective: 1, scenario: /pharmacy exists|where it is/iu, answer: 'la farmacia está cerca de casa' },
    { id: 38, objective: 1, scenario: /local transport words|underground railway/iu, answer: 'el subte' },
    { id: 39, objective: 1, scenario: /you and a friend travel|two of you/iu, answer: 'vamos en colectivo' },
    { id: 42, objective: 1, scenario: /pharmacy/iu, answer: '¿cómo llego a la farmacia?' },
    { id: 46, objective: 0, scenario: /junction|which path/iu, answer: '¿es por acá?' },
    { id: 47, objective: 1, scenario: /subway line|entrance is in relation to the square/iu, answer: 'en subte, línea B; la entrada está enfrente de la plaza' },
    { id: 50, objective: 1, scenario: /pencils|plural form of lápiz/iu, answer: 'dos lápices' },
    { id: 53, objective: 1, scenario: /exactly 100 pesos/iu, answer: 'cien' },
    { id: 57, objective: 1, scenario: /finished your coffee|bill/iu, answer: 'la cuenta por favor' },
    { id: 69, objective: 1, scenario: /sister's hair|long hair/iu, answer: 'mi hermana tiene pelo largo' },
    { id: 70, objective: 1, scenario: /friends|group/iu, answer: 'mis amigos son tranquilos' },
    { id: 73, objective: 1, scenario: /office|where/iu, answer: '¿dónde está la oficina?' },
    { id: 78, objective: 1, scenario: /hot or cold|weather/iu, answer: 'hace frío hoy' },
    { id: 81, objective: 1, scenario: /do not support|disagree/iu, answer: 'no estoy de acuerdo' },
    { id: 83, objective: 1, scenario: /cannot find the square|where it is/iu, answer: '¿dónde está la plaza?' },
    { id: 97, objective: 1, scenario: /invited you|accept/iu, answer: 'dale' },
    { id: 61, objective: 1, scenario: /bookshop|where it is|nearby/iu, answer: 'la librería está cerca' },
    { id: 63, objective: 1, scenario: /shopkeeper says they have rice|one packet/iu, answer: 'un paquete de arroz por favor' },
    { id: 65, objective: 1, scenario: /half a kilo of cheese|price|pay by card/iu, answer: '¿cuánto cuesta medio kilo de queso?' },
    { id: 71, objective: 1, scenario: /several phones|which one/iu, answer: '¿cuál es tu teléfono?' },
    { id: 74, objective: 1, scenario: /work every day|never work/iu, answer: 'nunca trabajo' },
  ]

  for (const item of cases) {
    const lesson = get(item.id)
    assert.ok(lesson, `Missing lesson ${item.id}`)
    assert.match(lesson.objectives[item.objective].scenario, item.scenario, `Lesson ${item.id}: scenario does not match its objective`)
    const hasExpectedApplication = lesson.testExercises.some((exercise) =>
      (exercise.mode === 'apply' || exercise.mode === 'build') &&
      exercise.answers.includes(item.answer),
    )
    assert.ok(
      hasExpectedApplication,
      `Lesson ${item.id}: application answer does not practise the scenario`,
    )
  }
})

test('lesson 39 transport tasks stay in the classmate-to-school story', () => {
  const lesson = lessons.find((item) => item.id === 39)
  assert.ok(lesson)
  assert.match(lesson.story, /(?:classmate.*school|school.*classmate)/iu)
  assert.match(lesson.objectives[0].scenario, /classmate.*get to school/iu)
  assert.match(lesson.objectives[1].scenario, /classmate.*friend.*travel to school together/iu)
})

test('fixed phrases used in explanations are available in the vocabulary deck', () => {
  const get = (id) => lessons.find((lesson) => lesson.id === id)
  for (const [id, phrases] of [
    [64, ['o', 'aceptan']],
    [81, ['estoy de acuerdo', 'no estoy de acuerdo']],
    [97, ['hoy no puedo']],
  ]) {
    const lesson = get(id)
    assert.ok(lesson)
    for (const phrase of phrases) {
      assert.ok(
        lesson.vocabulary.some((word) => word.spanish === phrase),
        `Lesson ${id}: missing vocabulary card for ${phrase}`,
      )
    }
  }
})

test('foundation test clues use plain explanations instead of grammar labels', () => {
  const earlyLessons = lessons.filter((lesson) => lesson.id >= 1 && lesson.id <= 11)
  const visibleClues = earlyLessons.flatMap((lesson) =>
    lesson.testExercises.flatMap((exercise) =>
      getExerciseClues('test', exercise).map((clue) => clue.text),
    ),
  ).join(' ')

  for (const jargon of [
    /third[- ]person/iu,
    /first[- ]person/iu,
    /subject pronoun/iu,
    /preposition/iu,
    /noun phrase/iu,
    /infinitive/iu,
    /conjugated verb/iu,
  ]) {
    assert.doesNotMatch(visibleClues, jargon)
  }
})

test('alphabet lesson teaches written letters and spoken letter names without unrelated grammar', () => {
  const lesson = lessons.find((item) => item.id === 15)
  assert.ok(lesson)
  assert.ok(lesson.examples.some((example) => example.spanish === 'M = eme.'))
  assert.ok(lesson.examples.some((example) => example.spanish === 'M-M = doble eme.'))
  assert.ok(!JSON.stringify(lesson).includes('Mi nombre empieza con eme'))
  assert.ok(!JSON.stringify(lesson).includes('Identify the target form or expression'))
  assert.ok(lesson.vocabulary.some((word) => word.spanish === 'eme / m'))
  assert.ok(lesson.vocabulary.some((word) => word.spanish === 'jota / j'))
  assert.ok(lesson.vocabulary.some((word) => word.spanish === 've corta / v'))
  assert.ok(lesson.vocabulary.some((word) => word.spanish === 'be larga / b'))
  assert.ok(lesson.vocabulary.some((word) => word.spanish === 'doble ve / w'))
  assert.ok(lesson.vocabulary.some((word) => word.spanish === 'i griega / y'))
  assert.ok(lesson.rule.includes('V is usually ve corta'))
  assert.ok(!lesson.rule.includes('V is uve'))
  assert.ok(lesson.objectives.some((objective) => objective.explanation.some((paragraph) => paragraph.includes('written letter M') && paragraph.includes('spoken name'))))
})

test('early identity lessons do not use possessives before the possessive lesson', () => {
  const earlyLessons = lessons.filter((lesson) => [15, 16, 19, 20].includes(lesson.id))
  for (const lesson of earlyLessons) {
    const visibleCopy = JSON.stringify({ intro: lesson.intro, rule: lesson.rule, examples: lesson.examples, objectives: lesson.objectives, exercises: lesson.exercises, testExercises: lesson.testExercises })
    assert.doesNotMatch(visibleCopy, /(?<![\p{L}\p{N}_])(?:mi|mis|tu|tus|su|sus|nuestro|nuestra|nuestros|nuestras)(?![\p{L}\p{N}_])/iu, lesson.title + ': possessive used before Lesson 21')
  }
})

test('examples with newly introduced vocabulary include a vocabulary entry or an explicit explanation', () => {
  const alphabet = lessons.find((lesson) => lesson.id === 15)
  const spelling = lessons.find((lesson) => lesson.id === 16)
  const family = lessons.find((lesson) => lesson.id === 20)
  const prices = lessons.find((lesson) => lesson.id === 53)
  const comparisons = lessons.find((lesson) => lesson.id === 77)
  assert.ok(alphabet?.examples.some((example) => example.spanish === 'M = eme.'))
  assert.ok(alphabet?.examples.some((example) => example.spanish === 'V = ve corta; B = be larga.'))
  assert.ok(alphabet?.vocabulary.some((word) => word.spanish === 'be larga / b'))
  assert.ok(spelling?.vocabulary.some((word) => word.spanish === 'el apellido'))
  assert.ok(family?.examples.every((example) => !/\b(?:mi|mis|tu|tus)\b/iu.test(example.spanish)))
  assert.ok(prices?.vocabulary.some((word) => word.spanish === 'el peso'))
  assert.ok(comparisons?.examples.every((example) => !/\baquel\b/iu.test(example.spanish)))
})

test('spelling lesson explains who needs the spelling and how repeated letters are described', () => {
  const spelling = lessons.find((lesson) => lesson.id === 16)
  assert.ok(spelling)
  const objectiveText = JSON.stringify(spelling.objectives)

  assert.match(objectiveText, /language school/i)
  assert.match(objectiveText, /Martina/i)
  assert.match(objectiveText, /class list/i)
  assert.doesNotMatch(objectiveText, /hotel|receptionist/i)
  assert.doesNotMatch(objectiveText, /Give a spelling/)
  assert.ok(spelling.objectives[0].explanation.some((paragraph) => paragraph.includes('¿Cómo [[se escribe]] el apellido?')))
  assert.ok(spelling.objectives[1].explanation.some((paragraph) =>
    paragraph.includes('[[con doble ese]]')
    && paragraph.includes('[[con]]')
    && paragraph.includes('[[doble]]')
    && paragraph.includes('[[ese]]')
  ))
  assert.ok(spelling.objectives[1].examples?.some((example) => example.spanish.includes('M-A-S-S-A')))
  assert.ok(spelling.vocabulary.some((word) => word.spanish === 'con doble ese'))
  assert.ok(spelling.vocabulary.some((word) => word.spanish === 'con doble erre'))
})

test('vocabulary cards match phrases actually taught in their lesson', () => {
  const get = (id) => lessons.find((lesson) => lesson.id === id)
  assert.ok(!get(2)?.vocabulary.some((word) => /modelador|ruso/iu.test(word.spanish)))
  assert.ok(get(7)?.examples.some((example) => example.spanish === 'La mesa es alta.'))
  assert.ok(get(50)?.vocabulary.some((word) => word.spanish === 'el lápiz / los lápices'))
  assert.ok(!get(9)?.vocabulary.some((word) => word.spanish === 'caminar'))
  assert.ok(get(16)?.vocabulary.some((word) => word.spanish === '¿cómo se escribe el nombre?'))
  assert.ok(get(18)?.vocabulary.some((word) => word.spanish === '¿de dónde sos?'))
  assert.ok(get(23)?.vocabulary.some((word) => word.spanish === 'cuál'))
  assert.ok(get(63)?.vocabulary.some((word) => word.spanish === '¿tenés leche?'))
  assert.ok(get(65)?.vocabulary.some((word) => word.spanish === '¿tenés un kilo de tomates?'))
  assert.ok(get(83)?.vocabulary.some((word) => word.spanish === 'enfrente del banco'))
  assert.ok(!get(88)?.vocabulary.some((word) => word.spanish === 'vestirse'))
  assert.ok(get(88)?.objectives.some((objective) => objective.explanation.some((paragraph) => paragraph.includes('base form on the vocabulary card is acostarse'))))
  assert.ok(get(97)?.vocabulary.some((word) => word.spanish === '¿querés ir al cine?'))
})

test('nationality vocabulary specifies gender when Spanish forms change', () => {
  const ser = lessons.find((lesson) => lesson.id === 2)
  const nationalities = lessons.find((lesson) => lesson.id === 17)
  assert.ok(ser && nationalities)

  const hasCard = (lesson, spanish, english) => lesson.vocabulary.some((word) =>
    word.spanish === spanish && word.english === english,
  )
  assert.ok(hasCard(ser, 'argentino', 'Argentine man'))
  assert.ok(hasCard(ser, 'argentina', 'Argentine woman'))

  for (const [spanish, english] of [
    ['argentino', 'Argentine man'],
    ['argentina', 'Argentine woman'],
    ['ruso', 'Russian man'],
    ['rusa', 'Russian woman'],
    ['brasileño', 'Brazilian man'],
    ['brasileña', 'Brazilian woman'],
  ]) {
    assert.ok(hasCard(nationalities, spanish, english), nationalities.title + ': missing ' + english)
  }

  assert.ok(!nationalities.vocabulary.some((word) => word.spanish.includes('/')),
    'Do not combine masculine and feminine forms behind one gender-neutral English prompt.')

  const brazilianWoman = nationalities.testExercises.find((exercise) =>
    (exercise.mode === 'apply' || exercise.mode === 'build') && exercise.prompt.includes('Brazilian'),
  )
  assert.ok(brazilianWoman, 'Lesson 08 must include the Brazilian-woman sentence task.')
  assert.match(brazilianWoman.prompt, /Use \[\[ella\]\] \+ es/u)
  assert.deepEqual(brazilianWoman.answers, ['ella es brasileña'])
  assert.match(brazilianWoman.explanation, /\[\[ella\]\] \+ es \+ brasileña/u)
  assert.ok(!brazilianWoman.answers.includes('soy brasileña'),
    'Soy brasileña means “I am Brazilian”, not “She is Brazilian”.')
})

test('application prompts remove ambiguity about perspective, gender and required details', () => {
  const exercise = (lessonId, exerciseId, phase = 'exercises') => {
    const lesson = lessons.find((item) => item.id === lessonId)
    assert.ok(lesson, 'Missing lesson ' + lessonId)
    const item = lesson[phase].find((candidate) => candidate.id === exerciseId)
    assert.ok(item, 'Missing exercise ' + exerciseId)
    return item
  }

  assert.match(exercise(1, 'l01-test-02', 'testExercises').prompt, /formal singular/iu)
  assert.match(exercise(2, 'l02-test-01', 'testExercises').prompt, /male friends/iu)
  assert.deepEqual(
    exercise(2, 'l02-test-03', 'testExercises').answers,
    ['son artistas', 'ellos son artistas'],
    'A mixed group cannot be referred to with ellas.',
  )
  assert.ok(exercise(2, 'l02-practice-04').prompt.includes('addressing them as [[vos]]'))
  assert.ok(exercise(3, 'l03-practice-06').prompt.includes('“You are happy today.”'))
  assert.match(exercise(4, 'l04-practice-04').prompt, /Argentina/iu)
  assert.ok(exercise(4, 'l04-practice-05').prompt.includes('addressing her as [[vos]]'))
  assert.ok(exercise(5, 'l05-practice-04').prompt.includes('“You are thirsty.”'))
  assert.match(exercise(5, 'l05-test-03', 'testExercises').prompt, /designer.*Buenos Aires/iu)
  assert.ok(exercise(5, 'l05-test-04', 'testExercises').prompt.includes('“You are going home and you are thirsty.”'))
  assert.ok(exercise(8, 'l08-test-03', 'testExercises').prompt.includes('“What do you have?”'))
  assert.ok(exercise(9, 'l09-test-03', 'testExercises').prompt.includes('“You work downtown today.”'))
  assert.ok(exercise(10, 'l10-test-03', 'testExercises').prompt.includes('“Where do you live?”'))
  const soyIntroduction = exercise(13, 'l13-test-02', 'testExercises')
  assert.ok(soyIntroduction.prompt.includes('soy + name'))
  assert.deepEqual(soyIntroduction.answers, ['soy ana'])
  assert.match(exercise(29, 'l29-test-02', 'testExercises').prompt, /Me llamo Ana/iu)
  assert.match(exercise(18, 'l18-practice-03').prompt, /using soy de/iu)
  assert.match(exercise(24, 'l24-test-02', 'testExercises').prompt, /Use soy de/iu)
  assert.match(exercise(42, 'l42-practice-03').prompt, /using ¿Cómo llego a/iu)
  assert.match(exercise(42, 'l42-test-02', 'testExercises').prompt, /Use ¿Cómo llego a/iu)
  assert.match(exercise(43, 'l43-practice-03').prompt, /local word acá/iu)
  assert.match(exercise(43, 'l43-test-02', 'testExercises').prompt, /Use allá/iu)
  assert.ok(exercise(75, 'l75-practice-03').prompt.includes('Include [[yo]]'))
  assert.ok(exercise(75, 'l75-test-02', 'testExercises').prompt.includes('Include [[yo]]'))
  assert.match(exercise(78, 'l78-practice-03').prompt, /Use hay sol/iu)

  assert.match(exercise(22, 'l22-practice-03').prompt, /grandfather and grandmother/iu)
  assert.match(exercise(28, 'l28-test-02', 'testExercises').prompt, /feminine form médica/iu)
  assert.match(exercise(67, 'l67-practice-03').prompt, /phrase.*a small table/iu)
  assert.match(exercise(70, 'l70-test-02', 'testExercises').prompt, /mixed-gender group/iu)
  assert.match(exercise(71, 'l71-practice-03').prompt, /friend/iu)
  assert.match(exercise(71, 'l71-test-02', 'testExercises').prompt, /your friend/iu)
  assert.match(exercise(72, 'l72-practice-03').prompt, /group includes men and women/iu)
  assert.match(exercise(73, 'l73-practice-03').prompt, /Ask a friend/iu)
  assert.doesNotMatch(exercise(73, 'l73-practice-03').hint, /reunión/iu)
  assert.match(exercise(73, 'l73-practice-03').hint, /cumpleaños/iu)
  assert.match(exercise(79, 'l79-test-02', 'testExercises').prompt, /the neighborhood/iu)
  assert.match(exercise(83, 'l83-test-02', 'testExercises').prompt, /need to find the square/iu)
  assert.doesNotMatch(exercise(87, 'l87-practice-03').hint, /Sundays/iu)
  assert.match(exercise(96, 'l96-practice-03').prompt, /you and your friend.*together/iu)

  assert.doesNotMatch(exercise(23, 'l23-practice-03').hint, /his or her|your/iu)
  assert.match(exercise(23, 'l23-practice-03').hint, /mi/iu)
})

test('early lessons explain short grammar words before using technical labels', () => {
  const get = (id) => lessons.find((lesson) => lesson.id === id)
  assert.ok(get(17)?.rule.includes('Some nationality words change depending on the person'))
  assert.ok(!JSON.stringify(get(17)).toLowerCase().includes('adjective'))
  assert.ok(!JSON.stringify(get(20)).toLowerCase().includes('article'))
  assert.ok(!JSON.stringify(get(30)).toLowerCase().includes('article'))
  assert.ok(get(31)?.rule.includes('whether you mention one place or several'))
  assert.ok(get(41)?.objectives.some((objective) => objective.explanation.some((paragraph) => paragraph.includes('A command tells someone what to do'))))
  assert.ok(get(85)?.rule.includes('person word followed by the action'))
})

test('IR lesson teaches the natural destination phrase “a casa”', () => {
  const ir = lessons.find((lesson) => lesson.title === 'IR')
  assert.ok(ir?.vocabulary.some((word) => word.spanish === 'a casa'))
})

test('lesson tables use semantic headers instead of ambiguous PERSON / SPANISH labels', () => {
  const ser = lessons.find((lesson) => lesson.title === 'SER')
  assert.deepEqual(ser?.tableHeaders, { left: 'PERSON WORD', right: 'SER FORM' })

  const pronouns = lessons.find((lesson) => lesson.title === 'Personal pronouns')
  assert.deepEqual(pronouns?.tableHeaders, { left: 'PRONOUN', right: 'MEANING' })

  for (const title of ['ESTAR', 'IR', 'TENER']) {
    const lesson = lessons.find((item) => item.title === title)
    assert.deepEqual(lesson?.tableHeaders, { left: 'PERSON WORD', right: `${title} FORM` })
  }
})

test('legacy saved progress receives current resume-state defaults', () => {
  const legacy = normalizeProgress({
    completedLessons: [1],
    attempts: 4,
    correct: 3,
    mistakes: [],
  })

  assert.equal(legacy.currentLessonId, null)
  assert.deepEqual(legacy.lessonCheckpoints, {})
  assert.deepEqual(legacy.reviewItems, [])
  assert.deepEqual(legacy.completedLessons, [1])
  assert.equal(legacy.attempts, 4)
})

test('saved lesson checkpoints preserve vocabulary and practice position', () => {
  const progress = normalizeProgress({
    ...emptyProgress(),
    currentLessonId: 2,
    lessonCheckpoints: {
      2: {
        stage: 'test',
        objectiveIndex: 1,
        exerciseIndex: 2,
        answer: 'vos sos',
        exerciseFeedback: null,
        wordIndex: 4,
        wordTypedAnswer: 'diseñador',
        reviewedWords: [0, 1, 2, 3],
      },
    },
  })

  assert.equal(progress.currentLessonId, 2)
  assert.equal(progress.lessonCheckpoints[2].stage, 'test')
  assert.equal(progress.lessonCheckpoints[2].objectiveIndex, 1)
  assert.equal(progress.lessonCheckpoints[2].exerciseIndex, 2)
  assert.equal(progress.lessonCheckpoints[2].answer, 'vos sos')
  assert.equal(progress.lessonCheckpoints[2].wordIndex, 4)
  assert.equal(progress.lessonCheckpoints[2].wordTypedAnswer, 'diseñador')
  assert.deepEqual(progress.lessonCheckpoints[2].reviewedWords, [0, 1, 2, 3])
})

test('pronoun lesson marks only explicit vocabulary terms and does not repeat its mapping table', () => {
  const pronouns = lessons.find((lesson) => lesson.title === 'Personal pronouns')
  assert.ok(pronouns)

  const firstObjective = pronouns.objectives[0]
  const firstObjectiveCopy = firstObjective.explanation.join(' ')
  assert.ok(firstObjectiveCopy.includes('[[yo]]'))
  assert.ok(firstObjectiveCopy.includes('[[I]]'))
  assert.ok(firstObjectiveCopy.includes('when you speak'))
  assert.ok(!firstObjectiveCopy.includes('[[you]]'), 'generic instructional “you” must remain ordinary text')

  assert.deepEqual(firstObjective.examples, undefined)
  assert.ok(pronouns.objectives.every((objective) => !objective.examples), 'pronoun objectives must not repeat the table as examples')
  assert.deepEqual(pronouns.table?.slice(0, 2), [
    { person: '[[I]]', form: '[[yo]]' },
    { person: '[[you]] (informal, singular)', form: '[[vos]]' },
  ])

  const secondObjective = pronouns.objectives[1]
  const secondObjectiveCopy = secondObjective.explanation.join(' ')
  assert.ok(secondObjectiveCopy.includes('[[él]]'))
  assert.ok(secondObjectiveCopy.includes('[[ella]]'))
  assert.ok(pronouns.table?.some((row) => row.person === '[[he]]' && row.form === '[[él]]'))
  assert.ok(pronouns.table?.some((row) => row.person === '[[she]]' && row.form === '[[ella]]'))
})

test('personal pronoun table highlights each meaning term but not its descriptions', () => {
  const pronouns = lessons.find((lesson) => lesson.title === 'Personal pronouns')
  assert.ok(pronouns)

  assert.deepEqual(
    pronouns.table?.map((row) => row.person),
    [
      '[[I]]',
      '[[you]] (informal, singular)',
      '[[he]]',
      '[[she]]',
      '[[you]] (formal, singular)',
      '[[we]]',
      '[[you]] (plural)',
      '[[they]]',
    ],
  )
  const descriptions = ['informal', 'formal', 'singular', 'plural']
  assert.ok(pronouns.table?.every((row) => descriptions.every((word) => !row.person.includes('[[' + word + ']]'))))
})

test('personal pronoun table includes formal singular usted', () => {
  const pronouns = lessons.find((lesson) => lesson.title === 'Personal pronouns')
  assert.ok(pronouns?.table?.some((row) => row.person === '[[you]] (formal, singular)' && row.form === '[[usted]]'))
})

test('target pronouns are marked in visible curriculum copy, not in checker data', () => {
  const visibleStrings = []
  const visit = (value, key = '') => {
    if (key === 'answers' || key === 'choices' || key === 'vocabulary' || key === 'wordBank') return
    if (typeof value === 'string') {
      visibleStrings.push(value)
      return
    }
    if (Array.isArray(value)) {
      value.forEach((item) => visit(item, key))
      return
    }
    if (value && typeof value === 'object') {
      Object.entries(value).forEach(([childKey, childValue]) => visit(childValue, childKey))
    }
  }
  visit(lessons)

  for (const copy of visibleStrings) {
    const unmarkedCopy = copy.replace(/\[\[(yo|vos|tú|él|ella)\]\]/giu, '')
    assert.doesNotMatch(
      unmarkedCopy,
      /(?<![\p{L}\p{N}_])(?:yo|vos|tú|él|ella)(?![\p{L}\p{N}_])/iu,
      'Visible target pronouns must be explicitly marked: ' + copy,
    )
  }

  const firstObjective = lessons[0].objectives[0]
  const firstObjectiveCopy = firstObjective.explanation.join(' ')
  assert.ok(firstObjectiveCopy.includes('when you speak'), 'ordinary instructional “you” stays plain')
  assert.ok(!firstObjectiveCopy.includes('[[you]]'), 'do not style ordinary instructional “you” as vocabulary')
})


test('reflexive lessons explain the meaning, subject match and sentence order', () => {
  const infinitives = lessons.find((lesson) => lesson.id === 88)
  const pronouns = lessons.find((lesson) => lesson.id === 89)
  const routines = lessons.find((lesson) => lesson.id === 90)
  assert.ok(infinitives && pronouns && routines)

  const cardGloss = (term) => pronouns.vocabulary.find((word) => word.spanish === term)?.english ?? ''
  const nameIntroduction = lessons.find((lesson) => lesson.id === 13)
  const nameQuestions = lessons.find((lesson) => lesson.id === 14)
  assert.ok(nameIntroduction && nameQuestions)
  const introductionCopy = nameIntroduction.objectives.flatMap((objective) => objective.explanation).join(' ')
  assert.match(introductionCopy, /me refers to the speaker/iu)
  assert.match(introductionCopy, /My name is Ana/iu)
  const nameQuestionCopy = nameQuestions.objectives.flatMap((objective) => objective.explanation).join(' ')
  assert.match(nameQuestionCopy, /te matches \[\[vos\]\]/iu)
  assert.match(nameQuestionCopy, /se matches usted/iu)

  assert.match(cardGloss('me'), /yo.*speaker/iu)
  assert.match(cardGloss('te'), /vos.*person addressed/iu)
  assert.match(cardGloss('se'), /él.*ella.*usted/iu)
  assert.match(cardGloss('nos'), /nosotros.*nosotras/iu)

  const infinitiveCopy = infinitives.objectives.flatMap((objective) => objective.explanation).join(' ')
  assert.match(infinitiveCopy, /actions? a person does to themself/iu)
  assert.match(infinitiveCopy, /base form.*ends in -se/iu)

  const pronounCopy = pronouns.objectives.flatMap((objective) => objective.explanation).join(' ')
  assert.match(pronounCopy, /\[\[yo\]\] → me.*\[\[vos\]\] → te.*se.*nos/iu)
  assert.match(pronounCopy, /immediately before the action/iu)

  const routineCopy = routines.objectives.flatMap((objective) => objective.explanation).join(' ')
  assert.match(routineCopy, /Primero,.*después.*finalmente/iu)
  assert.match(routineCopy, /me acuesto.*nos acostamos/iu)

  for (const lesson of [infinitives, pronouns, routines]) {
    for (const objective of lesson.objectives) {
      assert.ok(objective.explanation.length >= 2, lesson.title + ': separate definition, usage and reason into readable paragraphs')
      assert.ok(objective.scenario?.trim(), lesson.title + ': add a separate situation before teaching')
      assert.ok(objective.explanation.every((paragraph) => paragraph.trim()), lesson.title + ': explanation contains an empty paragraph')
    }
  }
})

const answerTokens = (value) => value
  .normalize('NFC')
  .replace(/[¿?¡!.,;:()[\]]/gu, ' ')
  .split(/\s+/u)
  .filter(Boolean)

test('practice and tests follow the staged beginner progression across all 100 lessons', () => {
  const sequenceById = new Map(getOrderedLessonIds().map((id, index) => [id, index + 1]))

  for (const lesson of lessons) {
    const sequence = sequenceById.get(lesson.id)
    assert.ok(sequence, `${lesson.title}: missing course sequence number`)

    const practiceModes = new Set(lesson.exercises.map((exercise) => exercise.mode ?? 'apply'))
    const testModes = new Set(lesson.testExercises.map((exercise) => exercise.mode ?? 'apply'))

    assert.ok(practiceModes.has('recognize'), `${lesson.title}: missing recognition practice`)
    assert.ok(practiceModes.has('recall'), `${lesson.title}: missing typed vocabulary recall`)
    assert.ok(testModes.has('recognize'), `${lesson.title}: mixed test is missing recognition`)
    assert.ok(testModes.has('recall'), `${lesson.title}: mixed test is missing short recall`)

    if (sequence <= 60) {
      assert.ok(practiceModes.has('build'), `${lesson.title}: early practice must include word-bank construction`)
      assert.ok(testModes.has('build'), `${lesson.title}: early mixed test must use guided word-bank construction`)
      assert.ok(!practiceModes.has('apply'), `${lesson.title}: independent sentence production is too early in practice`)
      assert.ok(!testModes.has('apply'), `${lesson.title}: independent sentence production is too early in the mixed test`)
    } else if (sequence <= 80) {
      assert.ok(practiceModes.has('build'), `${lesson.title}: guided practice should remain available in the consolidation phase`)
      assert.ok(testModes.has('apply'), `${lesson.title}: test should begin checking independent production`)
    } else {
      assert.ok(practiceModes.has('apply'), `${lesson.title}: final A1 phase should include independent production`)
      assert.ok(testModes.has('apply'), `${lesson.title}: final A1 test should include independent production`)
    }

    for (const exercise of [...lesson.exercises, ...lesson.testExercises]) {
      if (exercise.mode === 'build') {
        assert.ok(Array.isArray(exercise.wordBank) && exercise.wordBank.length >= 3, `${lesson.title}: build exercise needs a word bank with useful alternatives`)
        assert.ok(!exercise.choices?.length, `${lesson.title}: build exercise should not also use recognition choices`)
      }
      if (sequence <= 60 && exercise.mode === 'recall') {
        assert.ok(answerTokens(exercise.answers[0]).length <= 4, `${lesson.title}: early recall must ask for a word or short phrase, not a sentence`)
      }
    }
  }
})

test('every guided word bank contains the full answer plus a small number of distractors', () => {
  const sequenceById = new Map(getOrderedLessonIds().map((id, index) => [id, index + 1]))
  const counts = (items) => items.reduce((result, item) => {
    const key = item.toLocaleLowerCase()
    result.set(key, (result.get(key) ?? 0) + 1)
    return result
  }, new Map())

  for (const lesson of lessons) {
    const sequence = sequenceById.get(lesson.id)
    for (const exercise of [...lesson.exercises, ...lesson.testExercises]) {
      if (exercise.mode !== 'build') continue
      const answer = answerTokens(exercise.answers[0])
      const bank = exercise.wordBank ?? []
      const bankWords = bank.flatMap(answerTokens)
      const bankCounts = counts(bankWords)
      const isAnswerChunk = (item) => {
        const chunk = answerTokens(item).map((token) => token.toLocaleLowerCase())
        return chunk.length > 0 && answer.some((_, index) =>
          chunk.every((token, offset) => answer[index + offset]?.toLocaleLowerCase() === token),
        )
      }

      assert.ok(bank.length >= 3, `${lesson.title}: word bank needs distractors`)
      assert.ok(bank.length <= 8, `${lesson.title}: word bank is too large for a beginner`)
      assert.ok(bank.some((item) => !isAnswerChunk(item)), `${lesson.title}: word bank needs at least one plausible alternative`)
      for (const token of answer) {
        const tokenCount = answer.filter((candidate) => candidate.toLocaleLowerCase() === token.toLocaleLowerCase()).length
        assert.ok((bankCounts.get(token.toLocaleLowerCase()) ?? 0) >= tokenCount, `${lesson.title}: word bank is missing answer token ${token}`)
      }
      if (sequence <= 40) {
        assert.ok(bank.length <= 8, `${lesson.title}: early word bank should not overwhelm a beginner`)
      }
    }
  }
})

test('the first 60 lessons do not ask beginners to translate full English sentences', () => {
  const sequenceById = new Map(getOrderedLessonIds().map((id, index) => [id, index + 1]))
  const sentenceTranslationPrompt = /write the spanish version|write (?:this|the following) (?:sentence|text|paragraph) in spanish/iu

  for (const lesson of lessons) {
    if ((sequenceById.get(lesson.id) ?? 999) > 60) continue
    for (const exercise of [...lesson.exercises, ...lesson.testExercises]) {
      assert.doesNotMatch(exercise.prompt, sentenceTranslationPrompt, `${lesson.title}: full-sentence translation prompt is too early`)
    }
  }
})

test('no lesson frames its Spanish production task as translation from English', () => {
  const translationInstruction = /\btranslate\b|write the spanish version/iu
  for (const lesson of lessons) {
    for (const exercise of [...lesson.exercises, ...lesson.testExercises]) {
      assert.doesNotMatch(exercise.prompt, translationInstruction, `${lesson.title}: replace translation framing with a communicative task`)
    }
  }
})

test('objective examples add context instead of repeating lesson-level examples', () => {
  for (const lesson of lessons) {
    const lessonExamples = new Set(lesson.examples.map((example) => example.spanish.trim().toLocaleLowerCase()))
    for (const objective of lesson.objectives) {
      for (const example of objective.examples ?? []) {
        assert.ok(!lessonExamples.has(example.spanish.trim().toLocaleLowerCase()), `${lesson.title}: repeated example ${example.spanish}`)
      }
    }
  }
})

test('conjugation tables are not restated as bare subject-and-verb examples', () => {
  for (const title of ['SER', 'ESTAR', 'IR', 'TENER']) {
    const lesson = lessons.find((item) => item.title === title)
    assert.ok(lesson)
    for (const objective of lesson.objectives.filter((item) => item.tableRows)) {
      assert.equal(objective.examples, undefined, `${title}: use the conjugation table instead of repeating bare forms`)
    }
  }
})

test('el agua explanation specifies stressed initial /a/ and keeps the noun feminine', () => {
  const articles = lessons.find((lesson) => lesson.title === 'Articles and nouns')
  assert.ok(articles)
  const explanation = articles.objectives.flatMap((objective) => objective.explanation).join(' ')
  assert.match(explanation, /Use el before singular agua because its first a is pronounced strongly/iu)
  assert.match(explanation, /Agua is still feminine/iu)
  assert.match(explanation, /las aguas/iu)
})

test('adjective agreement explicitly keeps el agua feminine', () => {
  const adjectives = lessons.find((lesson) => lesson.title === 'Describing words: match the noun')
  assert.ok(adjectives)
  assert.ok(adjectives.vocabulary.some((word) => word.spanish === 'frío / fría'))
  assert.ok(adjectives.objectives.some((objective) =>
    objective.examples?.some((example) => example.spanish === 'el agua fría') &&
    objective.examples?.some((example) => example.spanish === 'las aguas frías'),
  ))
  assert.ok(adjectives.exercises.some((exercise) => exercise.prompt.includes('El agua está') && exercise.answers.includes('fría')))

  const tableDescription = adjectives.testExercises.find((exercise) => exercise.id === 'l07-test-03')
  assert.ok(tableDescription)
  assert.match(tableDescription.prompt, /small/iu, 'The task must state the adjective the learner is expected to produce.')
  assert.ok(tableDescription.answers.includes('las mesas son pequeñas'))
})

test('regular -ER lesson models the tested nosotros form of beber before practice', () => {
  const lesson = lessons.find((item) => item.title === 'Regular -ER and -IR verbs')
  assert.ok(lesson)
  assert.ok(lesson.objectives.some((objective) => objective.examples?.some((example) => example.spanish === 'Bebemos agua en casa.')))
})

test('irregular verb lesson provides a side-by-side reference for all three verbs', () => {
  const lesson = lessons.find((item) => item.title === 'Everyday irregular verbs')
  assert.deepEqual(lesson?.tableHeaders, { left: 'PERSON', right: 'HACER · QUERER · PODER' })
  assert.ok(lesson?.table?.some((row) => row.person === '[[vos]]' && row.form === '[[hacés]] · [[querés]] · [[podés]]'))
  assert.ok(lesson?.vocabulary.some((word) => word.spanish === 'la cena'))
})


test('TENER practice does not require vocabulary from the later article lesson', () => {
  const lesson = lessons.find((item) => item.title === 'TENER')
  assert.ok(lesson)
  assert.ok(lesson.vocabulary.some((word) => word.spanish === 'sueño'))
  assert.doesNotMatch(JSON.stringify(lesson.exercises), /una hermana|un hermano/u)
  assert.ok(lesson.exercises.some((exercise) =>
    /Ana is sleepy/iu.test(exercise.prompt) && exercise.answers.includes('ella tiene sueño'),
  ))
})


test('noun plural examples match their stated ending patterns', () => {
  const articles = lessons.find((lesson) => lesson.title === 'Articles and nouns')
  assert.ok(articles)
  const pluralRule = articles.objectives.find((objective) => objective.title === 'Change a noun from one thing to more than one')
  assert.ok(pluralRule)
  const explanation = pluralRule.explanation.join(' ')
  assert.match(explanation, /nouns ending in a vowel, add -s \(libro → libros\)/u)
  assert.match(explanation, /nouns ending in a consonant, add -es \(ciudad → ciudades\)/u)
  assert.match(explanation, /nouns ending in z, change z to c/u)
})


test('personal pronoun vocabulary deck matches the pronoun lesson', () => {
  const pronouns = lessons.find((lesson) => lesson.title === 'Personal pronouns')
  assert.deepEqual(
    pronouns?.vocabulary.map((word) => word.spanish),
    ['yo', 'vos', 'él', 'ella', 'usted', 'nosotros / nosotras', 'ustedes', 'ellos / ellas'],
  )
})

test('accepted-answer alternatives are unique after answer normalization', () => {
  const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[¿?¡!.,;:]/g, '').replace(/\s+/g, ' ').trim()
  for (const lesson of lessons) {
    for (const exercise of [...lesson.exercises, ...lesson.testExercises]) {
      const normalized = exercise.answers.map(normalize)
      assert.equal(new Set(normalized).size, normalized.length, lesson.title + ': redundant accepted answer in ' + exercise.prompt)
    }
  }
})

test('practice and mixed-test prompts do not repeat the same question', () => {
  for (const lesson of lessons) {
    const practice = new Set(lesson.exercises.map((exercise) => exercise.prompt.normalize('NFC').toLowerCase().trim()))
    for (const exercise of lesson.testExercises) {
      assert.ok(!practice.has(exercise.prompt.normalize('NFC').toLowerCase().trim()), lesson.title + ': repeated prompt ' + exercise.prompt)
    }
  }
})

test('every lesson includes a contextual production task, guided or independent according to its stage', () => {
  const context = /\b(?:at|in|on|during|before|after|when|as you|someone|a friend|your friend|a coworker|a colleague|a classmate|a receptionist|a cashier|a guest|a visitor|a tourist|a delivery driver|a shop assistant|a property agent|a neighbour|you are|you get|you see|you show|you enter|you point|asks?|ask|tell|reply|answer|introducing|server|station|café|shop|bookshop|gym)\b/iu
  for (const lesson of lessons) {
    const applications = lesson.exercises.filter((exercise) => ['build', 'apply'].includes(exercise.mode ?? 'apply'))
    assert.ok(applications.length > 0, lesson.title + ': missing contextual production')
    assert.ok(applications.some((exercise) => context.test(exercise.prompt)), lesson.title + ': no contextual production prompt')
  }
})

test('exercise answers use vocabulary and forms introduced by the current lesson or an earlier lesson', () => {
  const functionWords = new Set(['a', 'al', 'de', 'del', 'en', 'y', 'o', 'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'por', 'para', 'con', 'no', 'sí', 'yo', 'vos', 'él', 'ella', 'usted', 'nosotros', 'nosotras', 'ustedes', 'ellos', 'ellas', 'before', 'the', 'conjugated', 'verb'])
  const words = (value) => value.replace(/\[\[([^\]]+)\]\]/gu, '$1').normalize('NFD').replace(/[\u0300-\u036f]/gu, '').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []
  const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]))
  const orderedIds = getOrderedLessonIds()
  const sequenceIndex = new Map(orderedIds.map((id, index) => [id, index]))

  for (const lesson of lessons) {
    const known = new Set(functionWords)
    const add = (value) => words(value).forEach((word) => known.add(word))
    const currentIndex = sequenceIndex.get(lesson.id)
    assert.notEqual(currentIndex, undefined, lesson.title + ': missing from curriculum order')
    for (const priorId of orderedIds.slice(0, currentIndex + 1)) {
      const prior = lessonById.get(priorId)
      assert.ok(prior, 'Curriculum references missing lesson ' + priorId)
      for (const item of prior.vocabulary) {
        add(item.spanish)
        for (const variant of item.spanish.split(/\s*\/\s*/u)) {
          const bare = variant.replace(/^(?:el|la|los|las|un|una|unos|unas)\s+/iu, '')
          for (const word of words(bare)) {
            if (/^[\p{L}]+$/u.test(word) && !/(?:ar|er|ir)$/u.test(word)) {
              const plural = word.endsWith('z') ? word.slice(0, -1) + 'ces' : /[aeiou]$/u.test(word) ? word + 's' : word + 'es'
              known.add(plural)
            }
            const infinitive = word.endsWith('se') ? word.slice(0, -2) : word
            if (/ar$/u.test(infinitive)) {
              const stem = infinitive.slice(0, -2)
              ;['o', 'ás', 'a', 'amos', 'an'].forEach((ending) => add(stem + ending))
              if (infinitive !== word) {
                ;['me', 'te', 'se', 'nos', 'se'].forEach((pronoun, index) => {
                  add([pronoun, stem + ['o', 'ás', 'a', 'amos', 'an'][index]].join(' '))
                })
              }
            }
            if (/er$/u.test(infinitive)) {
              const stem = infinitive.slice(0, -2)
              ;['o', 'és', 'e', 'emos', 'en'].forEach((ending) => add(stem + ending))
              if (infinitive !== word) {
                ;['me', 'te', 'se', 'nos', 'se'].forEach((pronoun, index) => {
                  add([pronoun, stem + ['o', 'és', 'e', 'emos', 'en'][index]].join(' '))
                })
              }
            }
            if (/ir$/u.test(infinitive)) {
              const stem = infinitive.slice(0, -2)
              ;['o', 'ís', 'e', 'imos', 'en'].forEach((ending) => add(stem + ending))
              if (infinitive !== word) {
                ;['me', 'te', 'se', 'nos', 'se'].forEach((pronoun, index) => {
                  add([pronoun, stem + ['o', 'ís', 'e', 'imos', 'en'][index]].join(' '))
                })
              }
            }
          }
        }
      }
      for (const row of prior.table ?? []) { add(row.person); add(row.form) }
      for (const example of [...prior.examples, ...prior.objectives.flatMap((objective) => objective.examples ?? [])]) add(example.spanish)
      for (const copy of [prior.intro, prior.rule, prior.takeaway, ...prior.objectives.flatMap((objective) => objective.explanation)]) {
        for (const match of copy.matchAll(/\[\[([^\]]+)\]\]/gu)) add(match[1])
      }
    }
    for (const exercise of [...lesson.exercises, ...lesson.testExercises]) {
      const exerciseTargets = exercise.answers.join(' ')
      const unknown = [...new Set(words(exerciseTargets).filter((word) => !known.has(word)))]
      assert.deepEqual(unknown, [], lesson.title + ': accepted answer includes not-yet-taught token(s) in ' + exercise.prompt)
    }
  }
})

test('stressed-initial-a feminine nouns use un in the singular indefinite form', () => {
  const articles = lessons.find((lesson) => lesson.title === 'Articles and nouns')
  assert.ok(articles)
  const explanation = articles.objectives.flatMap((objective) => objective.explanation).join(' ')
  assert.match(explanation, /Use un before agua because the first a is pronounced strongly at the start/iu)
  assert.ok(articles.objectives.some((objective) =>
    objective.examples?.some((example) => example.spanish === 'un agua'),
  ))
  assert.ok(articles.exercises.some((exercise) =>
    exercise.choices?.includes('un agua') && exercise.answers.includes('un agua'),
  ))
})


test('QUERER and PODER conjugate the first verb before an infinitive', () => {
  const lesson = lessons.find((item) => item.id === 11)
  assert.ok(lesson)
  const copy = lesson.objectives.flatMap((objective) => objective.explanation).join(' ')
  assert.match(copy, /change querer to match the person and keep the second verb in the base form/iu)
  assert.match(copy, /change poder to match the person and keep the second verb in the base form/iu)
  assert.match(copy, /stem vowel e changes to ie/iu)
  assert.match(copy, /stem vowel o changes to ue/iu)
  assert.doesNotMatch(copy, /do not change the first verb to match the person/iu)
})

test('singular demonstrative lesson does not claim to teach plural forms', () => {
  const lesson = lessons.find((item) => item.id === 51)
  assert.ok(lesson)
  assert.match(lesson.rule, /These four forms are singular/iu)
  assert.ok(lesson.vocabulary.some((word) => word.spanish === 'este'))
  assert.ok(lesson.vocabulary.some((word) => word.spanish === 'esta'))
  assert.ok(lesson.vocabulary.some((word) => word.spanish === 'ese'))
  assert.ok(lesson.vocabulary.some((word) => word.spanish === 'esa'))
  assert.ok(!lesson.vocabulary.some((word) => /^(estos|estas|esos|esas)$/u.test(word.spanish)))
})

test('color lesson distinguishes azul and verde plural spelling', () => {
  const lesson = lessons.find((item) => item.id === 66)
  assert.ok(lesson)
  assert.match(lesson.rule, /verde adds -s \(verdes\), while azul adds -es \(azules\)/u)
  assert.ok(lesson.exercises.some((exercise) =>
    exercise.answers.includes('azules') && /plural of azul/iu.test(exercise.prompt),
  ))
})

test('possessive lesson models and practises plural nuestro forms', () => {
  const lesson = lessons.find((item) => item.id === 21)
  assert.ok(lesson)
  assert.ok(lesson.vocabulary.some((word) => word.spanish === 'nuestros / nuestras'))
  assert.ok(lesson.examples.some((example) => example.spanish === 'Nuestros libros.'))
  assert.ok(lesson.examples.some((example) => example.spanish === 'Nuestras mesas.'))
  assert.ok(lesson.exercises.some((exercise) =>
    exercise.answers.includes('nuestros libros') && /our books/iu.test(exercise.prompt),
  ))
})

test('plural cuál is modelled with a complete question', () => {
  const lesson = lessons.find((item) => item.id === 71)
  assert.ok(lesson)
  assert.ok(lesson.vocabulary.some((word) => word.spanish === 'cuáles'))
  assert.ok(lesson.examples.some((example) => example.spanish === '¿Cuáles son tus libros?'))
})

test('first-meeting greeting explains speaker agreement in encantado and encantada', () => {
  const lesson = lessons.find((item) => item.id === 13)
  assert.ok(lesson)
  const copy = lesson.objectives.flatMap((objective) => objective.explanation).join(' ')
  assert.match(copy, /encantado if the speaker is male and encantada if the speaker is female/iu)
})

test('contact-detail exercises stay within the class group-chat story', () => {
  const lesson = lessons.find((item) => item.id === 23)
  assert.ok(lesson)
  assert.match(lesson.story, /group chat/iu)
  assert.ok(lesson.exercises.some((exercise) => /group chat/iu.test(exercise.prompt)))
  assert.ok(lesson.testExercises.some((exercise) => /group chat/iu.test(exercise.prompt)))
})

test('object-description task matches the photo story', () => {
  const lesson = lessons.find((item) => item.id === 68)
  assert.ok(lesson)
  assert.match(lesson.story, /photo/iu)
  assert.ok(lesson.exercises.some((exercise) => /photo clearly/iu.test(exercise.prompt)))
})

test('hair description accepts the common article form and the grammatical articleless form', () => {
  const lesson = lessons.find((item) => item.id === 69)
  assert.ok(lesson)
  const exercise = lesson.testExercises.find((item) => item.prompt.includes('My sister has long hair'))
  assert.ok(exercise)
  assert.deepEqual(exercise.answers, [
    'mi hermana tiene el pelo largo',
    'mi hermana tiene pelo largo',
  ])
})

test('never-frequency exercises specify the taught nunca-before-verb order', () => {
  const negation = lessons.find((item) => item.id === 74)
  const frequency = lessons.find((item) => item.id === 87)
  assert.ok(negation && frequency)
  const negativeTask = negation.testExercises.find((exercise) => exercise.answers.includes('nunca trabajo'))
  const frequencyTask = frequency.exercises.find((exercise) => exercise.answers.includes('nunca trabajo'))
  assert.ok(negativeTask)
  assert.ok(frequencyTask)
  assert.match(negativeTask.prompt, /Put nunca before trabajo/iu)
  assert.match(frequencyTask.prompt, /Put nunca before trabajo/iu)
})

test('possessive su and sus include the meaning their', () => {
  const lesson = lessons.find((item) => item.id === 21)
  assert.ok(lesson)
  assert.match(lesson.rule, /his.*her.*their.*formal.*your/iu)
  assert.ok(lesson.vocabulary.some((word) =>
    word.spanish === 'su / sus' && /their/iu.test(word.english),
  ))
  const herFriends = lesson.testExercises.find((exercise) => exercise.answers.includes('sus amigos'))
  assert.ok(herFriends)
  assert.match(herFriends.explanation, /their/iu)
})

test('verb definition includes states as well as actions', () => {
  const lesson = lessons.find((item) => item.id === 85)
  assert.ok(lesson)
  const copy = lesson.objectives.flatMap((objective) => objective.explanation).join(' ')
  assert.match(copy, /A verb tells what someone does or what is happening/iu)
  assert.ok(lesson.vocabulary.some((word) =>
    word.spanish === 'el verbo' && /action or state word/iu.test(word.english),
  ))
  assert.doesNotMatch(copy, /The verb is the action word/iu)
  const verbTask = lesson.exercises.find((exercise) => exercise.prompt.includes('Which Spanish word is the verb'))
  assert.ok(verbTask)
  assert.match(verbTask.explanation, /Trabajo is the verb/iu)
})


test('time-expression distractors and frequency tasks use only taught wording', () => {
  const time = lessons.find((item) => item.id === 84)
  const frequency = lessons.find((item) => item.id === 87)
  assert.ok(time && frequency)
  const tomorrow = time.testExercises.find((exercise) => /can mean “tomorrow”/iu.test(exercise.prompt))
  assert.ok(tomorrow)
  assert.ok(tomorrow.choices.includes('todos los días'))
  assert.ok(!tomorrow.choices.includes('ayer'))
  const normally = frequency.testExercises.find((exercise) => exercise.answers.includes('normalmente estudio por la mañana'))
  assert.ok(normally)
  assert.match(normally.prompt, /Place normalmente before estudio/iu)
})

test('number lesson limits cien and ciento to the correct ranges', () => {
  const lesson = lessons.find((item) => item.title === 'Numbers from 31 to 100')
  assert.ok(lesson)
  assert.match(lesson.rule, /Cien means exactly one hundred/iu)
  assert.match(lesson.rule, /Ciento is used from 101 to 199/iu)
  assert.match(lesson.rule, /From 200, the hundreds have forms such as doscientos/iu)
})

test('Lesson 65 purchase test asks for one manageable price question', () => {
  const lesson = lessons.find((item) => item.id === 65)
  assert.ok(lesson)
  const task = lesson.testExercises.find((exercise) => exercise.answers.includes('¿cuánto cuesta medio kilo de queso?'))
  assert.ok(task)
  assert.match(task.prompt, /how much half a kilo of cheese costs/iu)
  assert.ok(!/check whether you can pay by card/iu.test(task.prompt))
})
