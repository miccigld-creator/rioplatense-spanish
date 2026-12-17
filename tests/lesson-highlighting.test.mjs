import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'
import { getLessonTargetTerms, splitLessonCopy } from '../src/lesson-highlighting.ts'

test('lesson target terms come from vocabulary entries and conjugation tables', () => {
  const ser = lessons.find((lesson) => lesson.title === 'SER')
  assert.ok(ser)
  const terms = getLessonTargetTerms(ser)

  for (const term of ['soy', 'sos', 'es', 'somos', 'son', 'diseñador', 'diseñadora', 'diseñadores', 'artista', 'argentino']) {
    assert.ok(terms.includes(term), `SER lesson is missing target term: ${term}`)
  }
})

test('the renderer highlights lesson words in context, including accented words and plural forms', () => {
  const ser = lessons.find((lesson) => lesson.title === 'SER')
  assert.ok(ser)
  const terms = getLessonTargetTerms(ser)
  const parts = splitLessonCopy('Soy diseñador. Vos sos argentino. Ella es artista.', terms)
  const highlighted = parts.filter((part) => part.highlighted).map((part) => part.text)

  assert.deepEqual(highlighted, ['Soy', 'diseñador', 'Vos', 'sos', 'argentino', 'Ella', 'es', 'artista'])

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

  assert.equal(parts.find((part) => part.text === 'a')?.highlighted, false)
  assert.ok(parts.some((part) => part.text === 'soy' && part.highlighted))
  assert.ok(parts.some((part) => part.text === 'a' && part.highlighted))
})

test('target terms are matched as whole Unicode words, not substrings', () => {
  const lesson = lessons.find((item) => item.title === 'IR')
  assert.ok(lesson)
  const parts = splitLessonCopy('We say ir, but not their.', getLessonTargetTerms(lesson))

  assert.ok(parts.some((part) => part.text === 'ir' && part.highlighted))
  assert.ok(!parts.some((part) => part.text === 'ir' && part.highlighted && parts.some((other) => other.text === 'their')))
})
