import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'
import { courseCharacters, courseStoryEvents, courseStoryLessonOrder, storyParticipantsByLessonId } from '../src/course-story.ts'
import { getOrderedLessonIds } from '../src/curriculum.ts'
import { validateCurriculum } from '../src/curriculum-validation.ts'

test('all 100 lessons use one canonical chronological story timeline', () => {
  assert.equal(courseStoryEvents.length, 100)
  assert.equal(new Set(courseStoryEvents.map((event) => event.id)).size, 100)
  assert.equal(new Set(courseStoryEvents.map((event) => event.lessonId)).size, 100)
  assert.deepEqual([...courseStoryLessonOrder], getOrderedLessonIds())
  assert.deepEqual(courseStoryEvents.map((event) => event.lessonId), getOrderedLessonIds())

  for (const [index, event] of courseStoryEvents.entries()) {
    assert.equal(event.sequence, index + 1)
    assert.equal(event.previousEventId, index === 0 ? null : courseStoryEvents[index - 1].id)
    assert.ok(event.narrative.trim().length >= 40)
    assert.ok(event.participantIds.includes('learner'))
    assert.deepEqual(event.participantIds, storyParticipantsByLessonId[event.lessonId])
    assert.equal(new Set(event.participantIds).size, event.participantIds.length)
    for (const participantId of event.participantIds) {
      assert.ok(courseCharacters.some((character) => character.id === participantId))
    }
  }

  const firstMentions = new Map()
  for (const event of courseStoryEvents) {
    for (const character of courseCharacters) {
      if (character.id === 'learner') continue
      if (event.narrative.toLocaleLowerCase().includes(character.displayName.toLocaleLowerCase()) && !firstMentions.has(character.id)) {
        firstMentions.set(character.id, event.sequence)
      }
    }
  }
  for (const character of courseCharacters.filter((item) => item.id !== 'learner')) {
    assert.equal(firstMentions.get(character.id), character.introducedAtSequence, `${character.displayName}: incorrect first story appearance`)
  }
})

test('every lesson and every objective reference their canonical story event', () => {
  const eventByLessonId = new Map(courseStoryEvents.map((event) => [event.lessonId, event]))
  assert.equal(lessons.length, 100)

  for (const lesson of lessons) {
    const event = eventByLessonId.get(lesson.id)
    assert.ok(event, `Lesson ${lesson.id}: missing canonical story event`)
    assert.equal(lesson.storyEventId, event.id, `Lesson ${lesson.id}: wrong story event ID`)
    assert.equal(lesson.story, event.narrative, `Lesson ${lesson.id}: story copy is not sourced from the timeline`)

    for (const [index, objective] of lesson.objectives.entries()) {
      assert.equal(
        objective.storyEventId,
        event.id,
        `Lesson ${lesson.id}, objective ${index + 1}: task is detached from its story event`,
      )
    }
  }
})

test('the curriculum validator rejects a lesson detached from its story event', () => {
  const altered = lessons.map((lesson) =>
    lesson.id === 39 ? { ...lesson, storyEventId: 'story-038' } : lesson,
  )
  const issues = validateCurriculum(altered)
  assert.ok(issues.some((issue) =>
    issue.code === 'story-event-reference' && issue.path === 'lessons.39',
  ))
})
