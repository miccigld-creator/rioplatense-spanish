export type Mistake = {
  lessonId: number
  prompt: string
  expected: string
  given: string
  at: number
}

export type LessonStageCheckpoint = 'learn' | 'words' | 'practice' | 'complete'

export type LessonCheckpoint = {
  stage?: LessonStageCheckpoint
  exerciseIndex?: number
  answer?: string
  exerciseFeedback?: { correct: boolean; explanation: string; expected: string } | null
  hintOpen?: boolean
  wordIndex?: number
  wordFlipped?: boolean
  wordTypedAnswer?: string
  wordFeedback?: 'correct' | 'incorrect' | 'revealed' | null
  reviewedWords?: number[]
}

export type Progress = {
  completedLessons: number[]
  attempts: number
  correct: number
  mistakes: Mistake[]
  currentLessonId: number | null
  lessonCheckpoints: Record<number, LessonCheckpoint>
}

const DB_NAME = 'rioplatense-learning'
const STORE_NAME = 'app-state'
const PROGRESS_KEY = 'progress'

export const emptyProgress = (): Progress => ({
  completedLessons: [],
  attempts: 0,
  correct: 0,
  mistakes: [],
  currentLessonId: null,
  lessonCheckpoints: {},
})

/** Add defaults when reading progress written by older app versions. */
export function normalizeProgress(value?: Partial<Progress> | null): Progress {
  return {
    ...emptyProgress(),
    ...value,
    lessonCheckpoints: value?.lessonCheckpoints ?? {},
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

export async function loadProgress(): Promise<Progress> {
  try {
    const db = await openDatabase()
    const value = await new Promise<Progress | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly')
      const request = tx.objectStore(STORE_NAME).get(PROGRESS_KEY)
      request.onsuccess = () => resolve(request.result as Progress | undefined)
      request.onerror = () => reject(request.error)
    })
    db.close()
    return normalizeProgress(value)
  } catch {
    try {
      const stored = localStorage.getItem(PROGRESS_KEY)
      return stored ? normalizeProgress(JSON.parse(stored) as Partial<Progress>) : emptyProgress()
    } catch {
      return emptyProgress()
    }
  }
}

export async function saveProgress(progress: Progress): Promise<void> {
  try {
    const db = await openDatabase()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).put(progress, PROGRESS_KEY)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error ?? new Error('Could not save progress'))
      tx.onabort = () => reject(tx.error ?? new Error('Save was aborted'))
    })
    db.close()
  } catch {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
    } catch {
      // The app remains usable even when browser storage is unavailable.
    }
  }
}
