import type { ExerciseMode } from './data'

export type Mistake = {
  lessonId: number
  prompt: string
  expected: string
  given: string
  cluesUsed?: number
  at: number
}

export type LessonStageCheckpoint = 'learn' | 'words' | 'practice' | 'test' | 'complete'

export type LessonCheckpoint = {
  stage?: LessonStageCheckpoint
  objectiveIndex?: number
  exerciseIndex?: number
  answer?: string
  exerciseFeedback?: { correct: boolean; explanation: string; expected: string } | null
  hintOpen?: boolean
  revealedClues?: number
  wordIndex?: number
  wordFlipped?: boolean
  wordTypedAnswer?: string
  wordFeedback?: 'correct' | 'incorrect' | 'revealed' | null
  reviewedWords?: number[]
}

export type ReviewItem = {
  id: string
  lessonId: number
  prompt: string
  answers: string[]
  explanation: string
  mode?: ExerciseMode
  wordBank?: string[]
  dueAt: number
  intervalDays: number
  repetitions: number
  lastReviewedAt?: number
}

export type Progress = {
  completedLessons: number[]
  attempts: number
  correct: number
  assistedAttempts: number
  assistedCorrect: number
  mistakes: Mistake[]
  currentLessonId: number | null
  lessonCheckpoints: Record<number, LessonCheckpoint>
  reviewItems: ReviewItem[]
  savedAt?: number
}

const DB_NAME = 'rioplatense-learning'
const STORE_NAME = 'app-state'
const PROGRESS_KEY = 'progress'

export const emptyProgress = (): Progress => ({
  completedLessons: [],
  attempts: 0,
  correct: 0,
  assistedAttempts: 0,
  assistedCorrect: 0,
  mistakes: [],
  currentLessonId: null,
  lessonCheckpoints: {},
  reviewItems: [],
})

/** Add defaults when reading progress written by older app versions. */
export function normalizeProgress(value?: Partial<Progress> | null): Progress {
  return {
    ...emptyProgress(),
    ...value,
    assistedAttempts: value?.assistedAttempts ?? 0,
    assistedCorrect: value?.assistedCorrect ?? 0,
    lessonCheckpoints: value?.lessonCheckpoints ?? {},
    reviewItems: value?.reviewItems ?? [],
  }
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'))
      return
    }
    const request = indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME)
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Could not open local database'))
  })
}

function readLocalProgress(): Progress | undefined {
  try {
    const stored = localStorage.getItem(PROGRESS_KEY)
    return stored ? normalizeProgress(JSON.parse(stored) as Partial<Progress>) : undefined
  } catch {
    return undefined
  }
}

export async function loadProgress(): Promise<Progress> {
  const localProgress = readLocalProgress()
  try {
    const db = await openDatabase()
    const value = await new Promise<Progress | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly')
      const request = tx.objectStore(STORE_NAME).get(PROGRESS_KEY)
      request.onsuccess = () => resolve(request.result as Progress | undefined)
      request.onerror = () => reject(request.error)
    })
    db.close()
    const databaseProgress = value ? normalizeProgress(value) : undefined
    if (!databaseProgress) return localProgress ?? emptyProgress()
    if (!localProgress) return databaseProgress
    return (localProgress.savedAt ?? 0) > (databaseProgress.savedAt ?? 0)
      ? localProgress
      : databaseProgress
  } catch {
    return localProgress ?? emptyProgress()
  }
}

let saveQueue: Promise<void> = Promise.resolve()
let lastSavedAt = 0

export function saveProgress(progress: Progress): Promise<void> {
  lastSavedAt = Math.max(Date.now(), lastSavedAt + 1, (progress.savedAt ?? 0) + 1)
  const snapshot: Progress = { ...progress, savedAt: lastSavedAt }

  // Write a synchronous recovery copy so a refresh cannot outrun the IndexedDB transaction.
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(snapshot))
  } catch {
    // IndexedDB remains the primary store when localStorage is unavailable.
  }

  saveQueue = saveQueue.catch(() => undefined).then(async () => {
    let db: IDBDatabase | undefined
    try {
      db = await openDatabase()
      await new Promise<void>((resolve, reject) => {
        const tx = db!.transaction(STORE_NAME, 'readwrite')
        tx.objectStore(STORE_NAME).put(snapshot, PROGRESS_KEY)
        tx.oncomplete = () => resolve()
        tx.onerror = () => reject(tx.error ?? new Error('Could not save progress'))
        tx.onabort = () => reject(tx.error ?? new Error('Save was aborted'))
      })
    } catch {
      // The synchronous localStorage recovery copy already contains this snapshot.
    } finally {
      db?.close()
    }
  })

  return saveQueue
}
