import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'
import { curriculumDefinition } from '../src/curriculum.ts'
import { validateCurriculum } from '../src/curriculum-validation.ts'

test('future standard-staged lessons must declare the complete objective teaching contract', () => {
  const definition = {
    ...curriculumDefinition,
    plans: curriculumDefinition.plans.map((plan) =>
      plan.lessonId === 39 ? { ...plan, teachingPattern: 'standard-staged' } : plan,
    ),
  }

  const issues = validateCurriculum(lessons, definition)
  const codes = new Set(issues.map((issue) => issue.code))

  assert.ok(codes.has('missing-objective-id'))
  assert.ok(codes.has('missing-new-language-registry'))
  assert.ok(codes.has('missing-guided-practice'))
  assert.ok(codes.has('missing-application-practice'))
  assert.ok(codes.has('missing-cumulative-review'))
  assert.ok(codes.has('unmarked-spanish-term'))
  assert.ok(codes.has('missing-objective-scene'))
})

test('a standard lesson must give each objective a standalone practical situation', () => {
  const definition = {
    ...curriculumDefinition,
    plans: curriculumDefinition.plans.map((plan) =>
      plan.lessonId === 39 ? { ...plan, teachingPattern: 'standard-staged' } : plan,
    ),
  }
  const altered = lessons.map((lesson) =>
    lesson.id === 39
      ? {
          ...lesson,
          objectives: lesson.objectives.map((objective, index) =>
            index === 0 ? { ...objective, scenario: '   ' } : objective,
          ),
        }
      : lesson,
  )
  const issues = validateCurriculum(altered, definition)
  assert.ok(issues.some((issue) =>
    issue.code === 'missing-objective-scene' && issue.path === 'lessons.39.objectives[0]',
  ))
})

test('standard lessons cannot hide untranslated words in examples or marked Spanish copy', () => {
  const definition = {
    ...curriculumDefinition,
    plans: curriculumDefinition.plans.map((plan) =>
      plan.lessonId === 39 ? { ...plan, teachingPattern: 'standard-staged' } : plan,
    ),
  }
  const altered = lessons.map((lesson) => {
    if (lesson.id !== 39) return lesson
    return {
      ...lesson,
      examples: lesson.examples.map((example, index) =>
        index === 0 ? { ...example, spanish: example.spanish + ' brumosa' } : example,
      ),
      objectives: lesson.objectives.map((objective, index) =>
        index === 0
          ? { ...objective, explanation: [...objective.explanation, 'The marked term [[brumosa]] needs a meaning.'] }
          : objective,
      ),
    }
  })
  const issues = validateCurriculum(altered, definition)
  const codes = new Set(issues.map((issue) => issue.code))
  assert.ok(codes.has('missing-spanish-translation'))
  assert.ok(codes.has('missing-marked-term-translation'))
})

test('published lesson objects have no course-story metadata', () => {
  assert.ok(lessons.every((lesson) => !Object.hasOwn(lesson, 'story')))
  assert.ok(lessons.every((lesson) => !Object.hasOwn(lesson, 'storyEventId')))
  assert.ok(lessons.every((lesson) =>
    lesson.objectives.every((objective) =>
      !Object.hasOwn(objective, 'storyEventId')
      && !Object.hasOwn(objective, 'participantIds')
      && !Object.hasOwn(objective, 'settingId'),
    ),
  ))
})
