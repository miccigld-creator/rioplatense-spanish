import { curriculumChapters, curriculumUnits } from './curriculum.ts'
import { lessons, type Vocab } from './data.ts'
import { normalizeVocabularyLabel } from './vocabulary-glossary.ts'

export type VocabularyCard = Vocab & {
  id: string
  lessonId: number
  context: string
  folderId: string
  folderTitle: string
  chapterId: string
  chapterTitle: string
}

export type VocabularyFolder = {
  id: string
  title: string
  chapterId: string
  chapterTitle: string
  cards: VocabularyCard[]
}

/** Build stable unit folders from the course's authored lesson structure. */
export function getVocabularyFolders(): VocabularyFolder[] {
  const seenTerms = new Set<string>()
  const chapterById = new Map(curriculumChapters.map((chapter) => [chapter.id, chapter]))
  return curriculumUnits.map((unit) => {
    const chapter = chapterById.get(unit.chapterId)
    const cards = unit.lessonIds.flatMap((lessonId) => {
      const lesson = lessons.find((item) => item.id === lessonId)
      if (!lesson) return []
      return lesson.vocabulary.flatMap((word, wordIndex) => {
        const termKey = normalizeVocabularyLabel(word.spanish)
        if (seenTerms.has(termKey)) return []
        seenTerms.add(termKey)
        return [{
          ...word,
          id: `${lesson.id}:${wordIndex}`,
          lessonId: lesson.id,
          context: lesson.title,
          folderId: unit.id,
          folderTitle: unit.title,
          chapterId: unit.chapterId,
          chapterTitle: chapter?.title ?? 'Other vocabulary',
        }]
      })
    })
    return {
      id: unit.id,
      title: unit.title,
      chapterId: unit.chapterId,
      chapterTitle: chapter?.title ?? 'Other vocabulary',
      cards,
    }
  })
}

/** One card per distinct Spanish target, retaining its first curriculum occurrence. */
export function getAllVocabularyCards(): VocabularyCard[] {
  return getVocabularyFolders().flatMap((folder) => folder.cards)
}

/** Filter the library by a broad theme (chapter) and/or a specific topic (unit). */
export function filterVocabularyCards(
  cards: readonly VocabularyCard[],
  filters: { chapterId?: string | null; folderId?: string | null } = {},
): VocabularyCard[] {
  return cards.filter((card) =>
    (!filters.chapterId || card.chapterId === filters.chapterId)
    && (!filters.folderId || card.folderId === filters.folderId),
  )
}

/** Return a random sample without replacement, capped at the available card count. */
export function sampleVocabularyCards<T extends { id: string }>(
  cards: readonly T[],
  count: number,
  previousFirstCardId: string | null = null,
  random: () => number = Math.random,
  recentlySeenIds: readonly string[] = [],
): T[] {
  const size = Math.max(0, Math.min(Math.floor(count), cards.length))
  const recent = new Set(recentlySeenIds)
  const unseenCards = cards.filter((card) => !recent.has(card.id))
  const source = unseenCards.length >= size ? unseenCards : cards
  return shuffleVocabularyCards(source, previousFirstCardId, random).slice(0, size)
}

/**
 * Fisher–Yates shuffle. The previous first card is moved away from the top
 * when another card is available, preventing identical session starts.
 * The injectable random source makes the function deterministic in tests.
 */
export function shuffleVocabularyCards<T extends { id: string }>(
  cards: readonly T[],
  previousFirstCardId: string | null = null,
  random: () => number = Math.random,
): T[] {
  const shuffled = [...cards]
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const sample = random()
    const safeSample = Number.isFinite(sample) ? Math.min(Math.max(sample, 0), 0.999999999) : 0
    const swapIndex = Math.floor(safeSample * (index + 1))
    ;[shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]]
  }

  if (shuffled.length > 1 && shuffled[0].id === previousFirstCardId) {
    const replacementIndex = shuffled.findIndex((card, index) => index > 0 && card.id !== previousFirstCardId)
    if (replacementIndex > 0) {
      ;[shuffled[0], shuffled[replacementIndex]] = [shuffled[replacementIndex], shuffled[0]]
    }
  }
  return shuffled
}
