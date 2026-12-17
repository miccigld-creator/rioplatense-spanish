import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'

test('has the expected five beginner foundation lessons in order', () => {
  assert.deepEqual(lessons.map((lesson) => lesson.id), [1, 2, 3, 4, 5])
  assert.deepEqual(lessons.map((lesson) => lesson.title), [
    'Personal pronouns', 'SER', 'ESTAR', 'IR', 'TENER',
  ])
})

test('every lesson teaches vocabulary and examples before practice', () => {
  for (const lesson of lessons) {
    assert.ok(lesson.vocabulary.length > 0, `${lesson.title} must have vocabulary`)
    assert.ok(lesson.examples.length > 0, `${lesson.title} must have examples`)
    assert.ok(lesson.exercises.length > 0, `${lesson.title} must have exercises`)
  }
})

test('every exercise has a prompt, at least one accepted answer, and an explanation', () => {
  for (const lesson of lessons) {
    for (const exercise of lesson.exercises) {
      assert.ok(exercise.prompt.trim(), `${lesson.title}: blank prompt`)
      assert.ok(exercise.answers.length > 0, `${lesson.title}: no accepted answers`)
      assert.ok(exercise.answers.every((answer) => answer.trim()), `${lesson.title}: blank accepted answer`)
      assert.ok(exercise.explanation.trim(), `${lesson.title}: missing explanation`)
    }
  }
})

test('IR lesson teaches the natural destination phrase “a casa”', () => {
  const ir = lessons.find((lesson) => lesson.title === 'IR')
  assert.ok(ir?.vocabulary.some((word) => word.spanish === 'a casa'))
})

test('lesson tables use semantic headers instead of ambiguous PERSON / SPANISH labels', () => {
  const ser = lessons.find((lesson) => lesson.title === 'SER')
  assert.deepEqual(ser?.tableHeaders, { left: 'SUBJECT PRONOUN', right: 'SER FORM' })

  const pronouns = lessons.find((lesson) => lesson.title === 'Personal pronouns')
  assert.deepEqual(pronouns?.tableHeaders, { left: 'MEANING', right: 'PRONOUN' })

  for (const title of ['ESTAR', 'IR', 'TENER']) {
    const lesson = lessons.find((item) => item.title === title)
    assert.deepEqual(lesson?.tableHeaders, { left: 'SUBJECT PRONOUN', right: `${title} FORM` })
  }
})
