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
  assert.ok(codes.has('missing-story-setting'))
  assert.ok(codes.has('missing-objective-setting'))
  assert.ok(codes.has('missing-objective-participants'))
})

test('a standard lesson cannot add a task participant outside its story scene', () => {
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
            index === 0
              ? { ...objective, settingId: 'cafe', participantIds: ['learner', 'visitor'] }
              : objective,
          ),
        }
      : lesson,
  )
  const issues = validateCurriculum(altered, definition)
  const codes = new Set(issues.map((issue) => issue.code))
  assert.ok(codes.has('objective-participant-outside-scene'))
  assert.ok(codes.has('missing-story-setting'))
  assert.ok(codes.has('objective-setting-mismatch'))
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

test('new lesson authoring cannot bypass the canonical story reference', () => {
  const altered = lessons.map((lesson) =>
    lesson.id === 39
      ? { ...lesson, objectives: lesson.objectives.map((objective, index) =>
          index === 0 ? { ...objective, storyEventId: 'story-038' } : objective,
        ) }
      : lesson,
  )
  const issues = validateCurriculum(altered)
  assert.ok(issues.some((issue) =>
    issue.code === 'objective-story-reference' && issue.path === 'lessons.39.objectives[0]',
  ))
})
