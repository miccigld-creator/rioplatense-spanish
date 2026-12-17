import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'
import { emptyProgress, normalizeProgress } from '../src/storage.ts'
import { checkAnswer } from '../src/answer-check.ts'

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

test('every topic is divided into focused objectives and a separate mixed test', () => {
  for (const lesson of lessons) {
    assert.ok(lesson.objectives.length >= 2, `${lesson.title}: add focused objectives`)
    for (const objective of lesson.objectives) {
      assert.ok(objective.title.trim(), `${lesson.title}: objective needs a title`)
      assert.ok(Array.isArray(objective.explanation), `${lesson.title}: explanation must have explicit paragraphs`)
      assert.ok(objective.explanation.length >= 2, `${lesson.title}: split the explanation into readable paragraphs`)
      assert.ok(objective.explanation.every((paragraph) => paragraph.trim()), `${lesson.title}: explanation contains an empty paragraph`)
      assert.ok(objective.examples.length > 0, `${lesson.title}: objective needs an example`)
    }
    assert.ok(lesson.testExercises.length >= 2, `${lesson.title}: add a mixed test`)
  }
})

test('recognition questions have selectable options matching an accepted answer', () => {
  for (const lesson of lessons) {
    for (const exercise of [...lesson.exercises, ...lesson.testExercises]) {
      if (exercise.mode !== 'recognize') continue
      assert.ok((exercise.choices?.length ?? 0) >= 3, `${lesson.title}: recognition needs plausible distractors`)
      assert.ok(exercise.choices?.some((choice) => checkAnswer(choice, exercise.answers)), `${lesson.title}: no choice matches the accepted answer`)
    }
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
