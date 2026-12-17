import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'
import { getLessonAnswerTargetTerms, getLessonTargetTerms, splitLessonCopy } from '../src/lesson-highlighting.ts'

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
