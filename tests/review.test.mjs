import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'
import { emptyProgress, normalizeProgress } from '../src/storage.ts'
import { getDueReviewItems, recordReviewResult, scheduleLessonReview } from '../src/review.ts'

const DAY = 24 * 60 * 60 * 1000

test('lesson completion schedules every practice and test item one day later', () => {
  const lesson = lessons[0]
  const now = 1_800_000_000_000
  const scheduled = scheduleLessonReview([], lesson, now)

  assert.equal(scheduled.length, lesson.vocabulary.length + lesson.exercises.length + lesson.testExercises.length)
  assert.equal(scheduled.filter((item) => item.id.includes(':vocab:')).length, lesson.vocabulary.length)
  const firstVocabularyReview = scheduled.find((item) => item.id === lesson.id + ':vocab:0')
  assert.deepEqual(firstVocabularyReview?.answers, lesson.vocabulary[0].spanish.split(/\s*\/\s*/).filter(Boolean))
  assert.ok(scheduled.every((item) => item.dueAt === now + DAY))
  assert.ok(scheduled.every((item) => item.repetitions === 0))
  assert.equal(getDueReviewItems(scheduled, now).length, 0)
  assert.equal(getDueReviewItems(scheduled, now + DAY).length, scheduled.length)
})

test('scheduled exercise reviews retain guided word banks', () => {
  const lesson = lessons.find((candidate) =>
    candidate.exercises.some((exercise) => exercise.mode === 'build') &&
    candidate.testExercises.some((exercise) => exercise.mode === 'build'),
  )
  assert.ok(lesson, 'the course should include a lesson with guided practice and test exercises')

  const now = 1_800_000_000_000
  const scheduled = scheduleLessonReview([], lesson, now)

  for (const [phase, exercises] of [['practice', lesson.exercises], ['test', lesson.testExercises]]) {
    const index = exercises.findIndex((exercise) => exercise.mode === 'build')
    const exercise = exercises[index]
    const review = scheduled.find((item) => item.id === `${lesson.id}:${phase}:${index}`)

    assert.ok(review, `${phase} build exercise should be scheduled`)
    assert.equal(review.mode, 'build')
    assert.deepEqual(review.wordBank, exercise.wordBank)
    assert.deepEqual(review.answers, exercise.answers)
  }
})

test('scheduling a completed lesson again does not duplicate or reset existing review items', () => {
  const lesson = lessons[1]
  const first = scheduleLessonReview([], lesson, 1_800_000_000_000)
  const reviewed = recordReviewResult(first, first[0].id, true, 1_800_000_000_000 + DAY)
  const repeated = scheduleLessonReview(reviewed, lesson, 1_800_000_000_000 + 2 * DAY)

  assert.equal(repeated.length, first.length)
  assert.deepEqual(repeated[0], reviewed[0])
})

test('successful reviews increase intervals from 3 to 7 days', () => {
  const lesson = lessons[0]
  const now = 1_800_000_000_000
  const first = scheduleLessonReview([], lesson, now)[0]
  const afterFirst = recordReviewResult([first], first.id, true, now + DAY)[0]

  assert.equal(afterFirst.repetitions, 1)
  assert.equal(afterFirst.intervalDays, 3)
  assert.equal(afterFirst.dueAt, now + DAY + 3 * DAY)

  const afterSecond = recordReviewResult([afterFirst], first.id, true, afterFirst.dueAt)[0]
  assert.equal(afterSecond.repetitions, 2)
  assert.equal(afterSecond.intervalDays, 7)
})

test('a missed review resets mastery and schedules the item one day later', () => {
  const lesson = lessons[0]
  const now = 1_800_000_000_000
  const first = scheduleLessonReview([], lesson, now)[0]
  const mastered = recordReviewResult([first], first.id, true, now + DAY)[0]
  const missed = recordReviewResult([mastered], first.id, false, now + 4 * DAY)[0]

  assert.equal(missed.repetitions, 0)
  assert.equal(missed.intervalDays, 1)
  assert.equal(missed.dueAt, now + 5 * DAY)
})

test('due review items are filtered and ordered by due date', () => {
  const items = [
    { id: 'later', dueAt: 300 },
    { id: 'due-second', dueAt: 200 },
    { id: 'future', dueAt: 500 },
    { id: 'due-first', dueAt: 100 },
  ].map((item) => ({ ...item, lessonId: 1, prompt: '', answers: [], explanation: '', intervalDays: 1, repetitions: 0 }))

  assert.deepEqual(getDueReviewItems(items, 250).map((item) => item.id), ['due-first', 'due-second'])
})

test('old progress records migrate to an empty review queue', () => {
  const progress = normalizeProgress({
    completedLessons: [1],
    attempts: 1,
    correct: 1,
    mistakes: [],
  })
  assert.deepEqual(progress.reviewItems, [])
  assert.deepEqual(emptyProgress().reviewItems, [])
})
