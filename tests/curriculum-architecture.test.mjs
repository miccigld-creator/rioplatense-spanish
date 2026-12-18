import test from 'node:test'
import assert from 'node:assert/strict'
import { lessons } from '../src/data.ts'
import { curriculumDefinition, curriculumConcepts, curriculumChapters, curriculumLevels, curriculumUnits, getLessonSequenceNumber, getNextLessonId, getOrderedLessonIds, lessonPlans } from '../src/curriculum.ts'
import { getAuthoredTestClueKeys, getExerciseClues } from '../src/exercise-clues.ts'
import { validateCurriculum } from '../src/curriculum-validation.ts'
import { emptyProgress, normalizeProgress } from '../src/storage.ts'

function containsCompleteAnswer(text, answer) {
  const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[¿?¡!.,;:]/g, '').replace(/\s+/g, ' ').trim()
  const textWords = normalize(text).split(' ').filter(Boolean)
  const answerWords = normalize(answer).split(' ').filter(Boolean)
  if (!answerWords.length || answerWords.length > textWords.length) return false
  return textWords.some((_, index) => answerWords.every((word, offset) => textWords[index + offset] === word))
}

test('the active course is organized as levels, chapters, units and focused lessons', () => {
  const activeLevels = curriculumLevels.filter((level) => level.status === 'active')
  assert.ok(activeLevels.length > 0)
  assert.ok(activeLevels.every((level) => level.outcomes.length > 0))
  assert.ok(curriculumChapters.length > 0)
  assert.ok(curriculumChapters.every((chapter) => chapter.outcomes.length > 0))
  assert.ok(curriculumUnits.length > 0)
  assert.ok(curriculumUnits.every((unit) => unit.outcomes.length > 0))
  assert.ok(curriculumUnits.every((unit) => unit.lessonIds.length > 0))
  assert.deepEqual(new Set(curriculumUnits.flatMap((unit) => unit.lessonIds)), new Set(lessons.map((lesson) => lesson.id)))
  for (const chapter of curriculumChapters.filter((item) => activeLevels.some((level) => level.id === item.levelId))) {
    const lessonCount = chapter.unitIds.flatMap((unitId) => curriculumUnits.find((unit) => unit.id === unitId)?.lessonIds ?? []).length
    assert.ok(lessonCount >= 20, `${chapter.title} has only ${lessonCount} lessons; active chapters need at least 20.`)
    assert.equal(chapter.unitIds.length, 4, `${chapter.title} should be structured into four focused units.`)
  }
})


test('A1 contains 100 lessons in chapter order while preserving legacy lesson IDs', () => {
  const orderedIds = getOrderedLessonIds()
  assert.equal(orderedIds.length, 100)
  assert.equal(new Set(orderedIds).size, 100)
  assert.deepEqual(orderedIds.slice(0, 5), [1, 2, 12, 13, 14])
  assert.equal(getNextLessonId(2), 12)
  assert.equal(getNextLessonId(29), 3)
  assert.equal(getNextLessonId(100), null)
  assert.equal(getLessonSequenceNumber(1), 1)
  assert.equal(getLessonSequenceNumber(12), 3)
  assert.equal(getLessonSequenceNumber(3), 21)
  assert.equal(getLessonSequenceNumber(100), 100)
  assert.ok(lessons.some((lesson) => lesson.id === 1))
  assert.ok(lessons.some((lesson) => lesson.id === 100))
})

test('every lesson has observable outcomes and explicit concept introduction/reuse metadata', () => {
  assert.equal(lessonPlans.length, lessons.length)
  for (const plan of lessonPlans) {
    assert.ok(plan.outcomes.length > 0, `Lesson ${plan.lessonId} needs an outcome.`)
    assert.ok(plan.introduces.length > 0, `Lesson ${plan.lessonId} must introduce a concept.`)
    if (plan.lessonId > lessons[0].id) assert.ok(plan.reuses.length > 0, `Lesson ${plan.lessonId} must retrieve earlier learning.`)
  }
  assert.ok(curriculumConcepts.length >= lessonPlans.length)
})

test('every practice puzzle offers a clue and every test question has two authored progressive clues', () => {
  for (const lesson of lessons) {
    lesson.exercises.forEach((exercise, index) => {
      assert.ok(getExerciseClues('practice', exercise).length >= 1, `Practice clue missing: ${lesson.title} #${index + 1}`)
    })
    lesson.testExercises.forEach((exercise, index) => {
      const clues = getExerciseClues('test', exercise)
      assert.equal(clues.length, 2, `Test needs two clues: ${lesson.title} #${index + 1}`)
      assert.deepEqual(clues.map((clue) => clue.level), [1, 2])
      for (const clue of clues) {
        assert.ok(clue.text.trim())
        assert.ok(!exercise.answers.some((answer) => containsCompleteAnswer(clue.text, answer)), 'A clue must not reveal a complete answer.')
      }
    })
  }
})

test('every exercise has a unique stable ID and every test clue is attached to a known question', () => {
  const allExercises = lessons.flatMap((lesson) => [...lesson.exercises, ...lesson.testExercises])
  const ids = allExercises.map((exercise) => exercise.id)
  assert.ok(ids.every((id) => /^l\d{2,3}-(practice|test)-\d{2}$/u.test(id)))
  assert.equal(new Set(ids).size, ids.length)
  const testIds = new Set(lessons.flatMap((lesson) => lesson.testExercises.map((exercise) => exercise.id)))
  assert.deepEqual(new Set(getAuthoredTestClueKeys()), testIds)
})

test('legacy saved progress defaults new clue metrics to zero', () => {
  const legacy = normalizeProgress({ completedLessons: [1], attempts: 3, correct: 2, mistakes: [] })
  assert.equal(legacy.assistedAttempts, 0)
  assert.equal(legacy.assistedCorrect, 0)
  assert.equal(emptyProgress().assistedAttempts, 0)
})

test('the complete current curriculum passes the shared validator', () => {
  assert.deepEqual(validateCurriculum(), [])
})

test('the validator requires authored practice clues when a lesson adopts the teacher cycle', () => {
  const alteredDefinition = {
    ...curriculumDefinition,
    plans: curriculumDefinition.plans.map((plan) => plan.lessonId === 1 ? { ...plan, teachingPattern: 'teacher-cycle' } : plan),
  }
  assert.ok(validateCurriculum(lessons, alteredDefinition).some((issue) => issue.code === 'unauthored-practice-clue'))
})

test('the validator detects chapters or units detached from their parent', () => {
  const alteredDefinition = {
    ...curriculumDefinition,
    levels: curriculumDefinition.levels.map((level) => level.id === 'a1' ? { ...level, chapterIds: level.chapterIds.slice(1) } : level),
    chapters: curriculumDefinition.chapters.map((chapter) => chapter.id === 'people-identity' ? { ...chapter, unitIds: chapter.unitIds.slice(1) } : chapter),
  }
  const codes = validateCurriculum(lessons, alteredDefinition).map((issue) => issue.code)
  assert.ok(codes.includes('chapter-placement'))
  assert.ok(codes.includes('unit-placement'))
})

test('the validator detects a lesson that is not placed in exactly one unit', () => {
  const alteredDefinition = {
    ...curriculumDefinition,
    units: curriculumDefinition.units.map((unit, index) => index === 0 ? { ...unit, lessonIds: [] } : unit),
  }
  assert.ok(validateCurriculum(lessons, alteredDefinition).some((issue) => issue.code === 'lesson-placement'))
})
