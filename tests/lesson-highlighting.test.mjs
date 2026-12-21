import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'
import { getExerciseAnswerTargetTerms, getExerciseTargetTerms, getLessonAnswerTargetTerms, getLessonTargetTerms, getObjectiveTargetTerms, splitLessonCopy } from '../src/lesson-highlighting.ts'

test('lesson target terms come from vocabulary entries and conjugation tables', () => {
  const ser = lessons.find((lesson) => lesson.title === 'SER')
  assert.ok(ser)
  const terms = getLessonTargetTerms(ser)

  for (const term of ['soy', 'sos', 'es', 'somos', 'son', 'diseñador', 'diseñadora', 'amigos', 'artista', 'argentino']) {
    assert.ok(terms.includes(term), `SER lesson is missing target term: ${term}`)
  }
})

test('the renderer highlights lesson words in context, including accented words and plural forms', () => {
  const ser = lessons.find((lesson) => lesson.title === 'SER')
  assert.ok(ser)
  const terms = getLessonTargetTerms(ser)
  const parts = splitLessonCopy('Soy diseñador. Vos sos argentino. Ella es artista. Somos amigos.', terms)
  const highlighted = parts.filter((part) => part.highlighted).map((part) => part.text)

  assert.deepEqual(highlighted, ['Soy', 'diseñador', 'Vos', 'sos', 'argentino', 'Ella', 'es', 'artista', 'Somos', 'amigos'])

  const pronouns = lessons.find((lesson) => lesson.title === 'Personal pronouns')
  assert.ok(pronouns)
  const pronounParts = splitLessonCopy('Él and ella are third-person forms.', getLessonTargetTerms(pronouns))
  assert.deepEqual(
    pronounParts.filter((part) => part.highlighted).map((part) => part.text),
    ['Él', 'ella'],
  )
})

test('ordinary English articles remain plain while explicit single-letter Spanish targets can be marked', () => {
  const ser = lessons.find((lesson) => lesson.title === 'SER')
  assert.ok(ser)
  const terms = getLessonTargetTerms(ser)
  const parts = splitLessonCopy('Use a short example with soy. IR + [[a]] + place.', terms)

  assert.ok(parts.some((part) => !part.highlighted && part.text.includes('Use a short example')))
  assert.ok(parts.some((part) => part.text === 'soy' && part.highlighted))
  assert.ok(parts.some((part) => part.text === 'a' && part.highlighted))
})

test('explicit Spanish targets are reused in plain answer choices and feedback', () => {
  const ir = lessons.find((lesson) => lesson.title === 'IR')
  assert.ok(ir)
  const terms = getLessonTargetTerms(ir)

  assert.ok(terms.includes('al'))
  assert.ok(!terms.includes('a'), 'single-letter a must remain explicit to avoid English article matches')

  const parts = splitLessonCopy('al trabajo', terms)
  assert.deepEqual(
    parts.filter((part) => part.highlighted).map((part) => part.text),
    ['al', 'trabajo'],
  )

  const answerTerms = getLessonAnswerTargetTerms(ir)
  assert.ok(answerTerms.includes('a'))
  const answerParts = splitLessonCopy('vamos a Argentina', answerTerms)
  assert.deepEqual(
    answerParts.filter((part) => part.highlighted).map((part) => part.text),
    ['vamos', 'a', 'Argentina'],
  )
})

test('target terms are matched as whole Unicode words, not substrings', () => {
  const lesson = lessons.find((item) => item.title === 'IR')
  assert.ok(lesson)
  const parts = splitLessonCopy('We say ir, but not their.', getLessonTargetTerms(lesson))

  assert.deepEqual(
    parts.filter((part) => part.highlighted).map((part) => part.text),
    ['ir'],
  )
})


test('objective highlighting is limited to the concept taught in that objective', () => {
  const introduction = lessons.find((lesson) => lesson.id === 13)
  assert.ok(introduction)
  const [nameObjective, greetingObjective] = introduction.objectives
  const nameTerms = getObjectiveTargetTerms(introduction, nameObjective)
  const greetingTerms = getObjectiveTargetTerms(introduction, greetingObjective)

  assert.ok(nameTerms.includes('me llamo'))
  assert.ok(!nameTerms.includes('mucho gusto'))
  assert.ok(greetingTerms.includes('mucho gusto'))
  assert.ok(!greetingTerms.includes('me llamo'))

  const alphabet = lessons.find((lesson) => lesson.id === 15)
  assert.ok(alphabet)
  const [letterObjective, spellingObjective] = alphabet.objectives
  const letterTerms = getObjectiveTargetTerms(alphabet, letterObjective)
  const spellingTerms = getObjectiveTargetTerms(alphabet, spellingObjective)

  assert.ok(letterTerms.includes('eme'))
  assert.ok(!letterTerms.includes('doble'))
  assert.ok(spellingTerms.includes('doble'))
})

test('spelling objectives visibly highlight the phrases being taught', () => {
  const spelling = lessons.find((lesson) => lesson.id === 16)
  assert.ok(spelling)
  const [askObjective, repeatedLetterObjective] = spelling.objectives
  const askTerms = getObjectiveTargetTerms(spelling, askObjective)
  const repeatedTerms = getObjectiveTargetTerms(spelling, repeatedLetterObjective)

  assert.ok(askTerms.includes('se escribe'))
  assert.ok(repeatedTerms.includes('se escribe'))
  assert.ok(repeatedTerms.includes('con doble ese'))
  assert.ok(repeatedTerms.includes('con doble erre'))

  const parts = splitLessonCopy('Se escribe con doble ese: M-A-S-S-A.', repeatedTerms)
  const highlighted = parts.filter((part) => part.highlighted).map((part) => part.text)
  assert.ok(highlighted.includes('Se escribe'))
  assert.ok(highlighted.includes('con doble ese'))
})

test('new multi-part lesson phrases are highlighted in their active objectives', () => {
  const cases = [
    { lessonId: 39, objectiveIndex: 0, phrases: ['en colectivo', 'en tren', 'en subte', 'a pie'] },
    { lessonId: 41, objectiveIndex: 0, phrases: ['seguí derecho'] },
    { lessonId: 41, objectiveIndex: 1, phrases: ['doblá a la derecha', 'doblá a la izquierda'] },
    { lessonId: 47, objectiveIndex: 1, phrases: ['en subte'] },
    { lessonId: 64, objectiveIndex: 0, phrases: ['¿Efectivo o tarjeta?', '¿Aceptan tarjeta?'] },
    { lessonId: 64, objectiveIndex: 1, phrases: ['en efectivo', 'con tarjeta'] },
    { lessonId: 77, objectiveIndex: 0, phrases: ['más caro que'] },
    { lessonId: 77, objectiveIndex: 1, phrases: ['menos caro que'] },
    { lessonId: 80, objectiveIndex: 1, phrases: ['¿Cómo se dice?'] },
    { lessonId: 81, objectiveIndex: 0, phrases: ['estoy de acuerdo'] },
    { lessonId: 96, objectiveIndex: 0, phrases: ['voy a estudiar'] },
    { lessonId: 96, objectiveIndex: 1, phrases: ['¿Vas a trabajar mañana?'] },
  ]

  for (const item of cases) {
    const lesson = lessons.find((candidate) => candidate.id === item.lessonId)
    assert.ok(lesson, `Missing lesson ${item.lessonId}`)
    const objective = lesson.objectives[item.objectiveIndex]
    assert.ok(objective)
    const terms = getObjectiveTargetTerms(lesson, objective)
    const copy = [
      objective.title,
      ...objective.explanation,
      ...(objective.examples ?? []).flatMap((example) => [example.spanish, example.english]),
    ].join(' ')
    const highlighted = splitLessonCopy(copy, terms)
      .filter((part) => part.highlighted)
      .map((part) => part.text.toLocaleLowerCase())

    for (const phrase of item.phrases) {
      assert.ok(
        highlighted.includes(phrase.toLocaleLowerCase()),
        `Lesson ${item.lessonId}: target phrase “${phrase}” is not highlighted`,
      )
    }
  }
})

test('exercise highlighting uses only vocabulary present in its prompt, explanation, clues or word bank', () => {
  const alphabet = lessons.find((lesson) => lesson.id === 15)
  assert.ok(alphabet)
  const question = alphabet.exercises[0]
  const terms = getExerciseTargetTerms(alphabet, question)

  assert.ok(terms.includes('eme'))
  assert.ok(!terms.includes('doble'))
  assert.ok(!terms.includes('jota'))

  const answerTerms = getExerciseAnswerTargetTerms(alphabet, question)
  assert.ok(answerTerms.includes('m'))
  assert.ok(!answerTerms.includes('j'))
})

test('guided word-bank options highlight known lesson vocabulary', () => {
  let match

  for (const lesson of lessons) {
    const knownTerms = getLessonTargetTerms(lesson)
    for (const exercise of [...lesson.exercises, ...lesson.testExercises]) {
      if (exercise.mode !== 'build') continue
      const option = exercise.wordBank?.find((word) => knownTerms.includes(word.toLocaleLowerCase()))
      if (!option) continue
      match = { lesson, exercise, option }
      break
    }
    if (match) break
  }

  assert.ok(match, 'the course should have a guided bank item that is current lesson vocabulary')
  const terms = getExerciseTargetTerms(match.lesson, match.exercise)
  const parts = splitLessonCopy(match.option, terms)
  assert.ok(parts.some((part) => part.highlighted && part.text.toLocaleLowerCase() === match.option.toLocaleLowerCase()))
})

test('single-letter answer vocabulary variants are available only for Spanish answers', () => {
  const alphabet = lessons.find((lesson) => lesson.id === 15)
  assert.ok(alphabet)
  const question = alphabet.exercises[0]
  const answerTerms = getExerciseAnswerTargetTerms(alphabet, question)
  const parts = splitLessonCopy('m', answerTerms)
  assert.deepEqual(parts.filter((part) => part.highlighted).map((part) => part.text), ['m'])

  const promptTerms = getExerciseTargetTerms(alphabet, question)
  const englishParts = splitLessonCopy('A person asks for a letter.', promptTerms)
  assert.ok(englishParts.every((part) => !part.highlighted))
})
