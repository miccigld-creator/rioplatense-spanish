import type { Lesson } from './data'
import type { ReviewItem } from './storage'

const DAY_MS = 24 * 60 * 60 * 1000
const REVIEW_INTERVALS_DAYS = [3, 7, 14, 30, 60]

/** Queue every lesson exercise once, for its first retrieval one day after completion. */
export function scheduleLessonReview(
  current: ReviewItem[],
  lesson: Lesson,
  now = Date.now(),
): ReviewItem[] {
  const existing = new Set(current.map((item) => item.id))
  const additions: ReviewItem[] = []

  lesson.exercises.forEach((exercise, index) => {
    const id = `${lesson.id}:practice:${index}`
    if (existing.has(id)) return
    additions.push({
      id,
      lessonId: lesson.id,
      prompt: exercise.prompt,
      answers: [...exercise.answers],
      explanation: exercise.explanation,
      mode: exercise.mode,
      wordBank: exercise.wordBank,
      dueAt: now + DAY_MS,
      intervalDays: 1,
      repetitions: 0,
    })
  })

  lesson.vocabulary.forEach((word, index) => {
    const id = `${lesson.id}:vocab:${index}`
    if (existing.has(id)) return
    additions.push({
      id,
      lessonId: lesson.id,
      prompt: `Write the Spanish for: “${word.english}”.`,
      answers: word.spanish.split(/\s*\/\s*/).filter(Boolean),
      explanation: word.note ?? 'Recall the Spanish word or phrase. Gender and article alternatives shown in the lesson are accepted.',
      dueAt: now + DAY_MS,
      intervalDays: 1,
      repetitions: 0,
    })
  })

  lesson.testExercises.forEach((exercise, index) => {
    const id = `${lesson.id}:test:${index}`
    if (existing.has(id)) return
    additions.push({
      id,
      lessonId: lesson.id,
      prompt: exercise.prompt,
      answers: [...exercise.answers],
      explanation: exercise.explanation,
      mode: exercise.mode,
      wordBank: exercise.wordBank,
      dueAt: now + DAY_MS,
      intervalDays: 1,
      repetitions: 0,
    })
  })

  return [...current, ...additions]
}

/** Correct reviews move through 3, 7, 14, 30 and 60-day intervals. A miss resets to one day. */
export function recordReviewResult(
  items: ReviewItem[],
  itemId: string,
  correct: boolean,
  now = Date.now(),
): ReviewItem[] {
  return items.map((item) => {
    if (item.id !== itemId) return item

    const repetitions = correct ? item.repetitions + 1 : 0
    const intervalDays = correct
      ? REVIEW_INTERVALS_DAYS[Math.min(item.repetitions, REVIEW_INTERVALS_DAYS.length - 1)]
      : 1

    return {
      ...item,
      repetitions,
      intervalDays,
      dueAt: now + intervalDays * DAY_MS,
      lastReviewedAt: now,
    }
  })
}

export function getDueReviewItems(items: ReviewItem[], now = Date.now()): ReviewItem[] {
  return items
    .filter((item) => item.dueAt <= now)
    .sort((a, b) => a.dueAt - b.dueAt)
}
