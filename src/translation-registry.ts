import type { Lesson, LessonObjective } from './data.ts'
import { lessons } from './data.ts'
import { getLessonSequenceNumber } from './curriculum.ts'
import { standardizeVocabularyGloss } from './vocabulary-glossary.ts'
import { splitLessonCopy } from './lesson-highlighting.ts'

export type TranslationEntry = {
  id: string
  term: string
  translation: string
  kind: 'word' | 'phrase'
  lessonId: number
  introducedAt: number
  context: string
}

const normalizeTerm = (value: string) => value.normalize('NFC').trim().toLocaleLowerCase()

function containsWholeTerm(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')
  const pattern = '(?<![\\p{L}\\p{N}_])' + escaped + '(?![\\p{L}\\p{N}_])'
  return new RegExp(pattern, 'iu').test(text)
}

function stripEnglishArticle(value: string): string {
  return value
    .split(/\s*\/\s*/u)
    .map((alternative) => alternative.replace(/^(?:the|a|an)\s+/iu, '').trim())
    .join(' / ')
}

const entriesByTerm = new Map<string, TranslationEntry>()

function addEntry(
  term: string,
  translation: string,
  lessonId: number,
  introducedAt: number,
  context: string,
): void {
  const cleanTerm = term.normalize('NFC').trim()
  const cleanTranslation = translation.trim()
  if (!cleanTerm || !cleanTranslation) return

  const key = normalizeTerm(cleanTerm)
  const current = entriesByTerm.get(key)
  if (current && current.introducedAt <= introducedAt) return

  const wordCount = cleanTerm.split(/\s+/u).length
  entriesByTerm.set(key, {
    id: 'translation.' + [...key].map((character) => character.codePointAt(0)!.toString(16)).join('-'),
    term: cleanTerm,
    translation: cleanTranslation,
    kind: wordCount > 1 ? 'phrase' : 'word',
    lessonId,
    introducedAt,
    context,
  })
}

function addTableEntry(
  term: string,
  translation: string,
  lessonId: number,
  introducedAt: number,
  context: string,
): void {
  const key = normalizeTerm(term)
  const current = entriesByTerm.get(key)
  if (current && current.introducedAt === introducedAt && current.context === context) {
    if (!current.translation.toLocaleLowerCase().includes(translation.toLocaleLowerCase())) {
      entriesByTerm.set(key, { ...current, translation: current.translation + '; ' + translation })
    }
    return
  }
  addEntry(term, translation, lessonId, introducedAt, context)
}

function addVocabularyEntry(lesson: Lesson, word: Lesson['vocabulary'][number]): void {
  const sequence = getLessonSequenceNumber(lesson.id)
  if (sequence === null) throw new Error('Lesson is missing from the curriculum order: ' + lesson.id)
  const spanishVariants = word.spanish.split(/\s*\/\s*/u)
  const englishVariants = word.english.split(/\s*\/\s*/u)
  const glossesAlignOneToOne = spanishVariants.length === englishVariants.length

  spanishVariants.forEach((variant, index) => {
    const fallback = glossesAlignOneToOne
      ? englishVariants[index]
      : word.english
    const translation = standardizeVocabularyGloss(variant, fallback)
    addEntry(variant, translation, lesson.id, sequence, lesson.title)

    const articleless = /^(?:el|la|los|las|un|una|unos|unas)\s+(.+)$/iu.exec(variant.trim())
    if (articleless) {
      addEntry(articleless[1], stripEnglishArticle(translation), lesson.id, sequence, lesson.title)
    }
  })
}

function cleanSpanishMarkup(value: string): string {
  return value.replace(/\[\[([^\]]+)\]\]/gu, '$1').trim()
}

function subjectGroup(personText: string): 'yo' | 'vos' | 'third' | 'we' | 'you-plural' | 'they' | 'plural-mixed' | null {
  const person = cleanSpanishMarkup(personText).toLocaleLowerCase()
  if (/\byo\b/u.test(person)) return 'yo'
  if (/\bvos\b/u.test(person)) return 'vos'
  if (/\bnosotros\b|\bnosotras\b/u.test(person)) return 'we'
  if (/\bustedes\b/u.test(person) && /\bellos\b|\bellas\b/u.test(person)) return 'plural-mixed'
  if (/\bustedes\b/u.test(person)) return 'you-plural'
  if (/\bellos\b|\bellas\b/u.test(person)) return 'they'
  if (/\bél\b|\bella\b|\busted\b/u.test(person)) return 'third'
  return null
}

function conjugatedFormMeaning(lessonId: number, person: string, form: string): string | undefined {
  const group = subjectGroup(person)
  if (!group) return undefined
  const subject = {
    yo: 'I',
    vos: 'you (informal singular)',
    third: 'he / she / you (formal)',
    we: 'we',
    'you-plural': 'you (plural)',
    they: 'they',
    'plural-mixed': 'you (plural) / they',
  }[group]
  const cleanForm = cleanSpanishMarkup(form).toLocaleLowerCase()

  if (lessonId === 2 || lessonId === 3) {
    if (group === 'yo') return 'I am'
    if (group === 'third') return 'is / are (he / she / formal you)'
    return subject + ' are'
  }
  if (lessonId === 4) {
    if (group === 'third') return 'goes / go (he / she / formal you)'
    return subject + ' go'
  }
  if (lessonId === 5) {
    if (group === 'third') return 'has / have (he / she / formal you)'
    return subject + ' have'
  }
  if (lessonId === 9) {
    if (group === 'third') return 'speaks / speak (he / she / formal you)'
    return subject + ' speak'
  }
  if (lessonId === 10) {
    const isEr = /-er/iu.test(person)
    const isIr = /-ir/iu.test(person)
    if (!isEr && !isIr) return undefined
    const infinitiveMeaning = isEr ? 'eat' : 'live'
    if (group === 'third') {
      return isEr
        ? 'eats / eat (he / she / formal you)'
        : 'lives / live (he / she / formal you)'
    }
    return subject + ' ' + infinitiveMeaning
  }
  if (lessonId === 11) {
    const meanings: Record<string, string> = {
      hago: 'do / make',
      hacés: 'do / make',
      hace: 'does / makes / do / make',
      hacemos: 'do / make',
      hacen: 'do / make',
      quiero: 'want',
      querés: 'want',
      quiere: 'wants / want',
      queremos: 'want',
      quieren: 'want',
      puedo: 'can / be able to',
      podés: 'can / be able to',
      puede: 'can / be able to',
      podemos: 'can / be able to',
      pueden: 'can / be able to',
    }
    const meaning = meanings[cleanForm]
    if (!meaning) return undefined
    return group === 'third'
      ? meaning + ' (he / she / formal you)'
      : subject + ' ' + meaning
  }
  return undefined
}

for (const lesson of lessons) {
  for (const word of lesson.vocabulary) addVocabularyEntry(lesson, word)

  const sequence = getLessonSequenceNumber(lesson.id)
  if (sequence === null || !lesson.table) continue

  // Personal pronoun vocabulary cards already carry complete contextual
  // meanings. The remaining tables introduce conjugated forms that need
  // their own English entries.
  if (lesson.id === 1) continue

  for (const row of lesson.table) {
    for (const form of cleanSpanishMarkup(row.form).split(/\s*·\s*/u)) {
      const translation = conjugatedFormMeaning(lesson.id, row.person, form)
      if (translation) addTableEntry(form, translation, lesson.id, sequence, lesson.title)
    }
  }
}

// Store the dictionary forms themselves as individual learning items as
// well as their conjugated table forms.
const verbInfinitivesByLesson: Record<number, Array<[string, string]>> = {
  2: [['ser', 'to be']],
  3: [['estar', 'to be (location / state)']],
  4: [['ir', 'to go']],
  5: [['tener', 'to have']],
  9: [['hablar', 'to speak']],
  10: [['comer', 'to eat'], ['vivir', 'to live']],
  11: [['hacer', 'to do / make'], ['querer', 'to want'], ['poder', 'can / to be able to']],
}
for (const lesson of lessons) {
  const sequence = getLessonSequenceNumber(lesson.id)
  if (sequence === null) continue
  for (const [term, translation] of verbInfinitivesByLesson[lesson.id] ?? []) {
    addEntry(term, translation, lesson.id, sequence, lesson.title)
  }
}

// Lesson-authored translations are the escape hatch for vocabulary,
 // conjugated forms and fixed phrases that should not be forced into the
 // sequential vocabulary-card deck.
for (const lesson of lessons) {
  const sequence = getLessonSequenceNumber(lesson.id)
  if (sequence === null) continue
  for (const authored of lesson.translations ?? []) {
    addEntry(authored.term, authored.translation, lesson.id, sequence, authored.context ?? lesson.title)
  }
}

export const translationEntries: TranslationEntry[] = [...entriesByTerm.values()]
  .sort((left, right) =>
    right.term.length - left.term.length ||
    left.introducedAt - right.introducedAt ||
    left.term.localeCompare(right.term),
  )

const translationByTerm = new Map(
  translationEntries.map((entry) => [normalizeTerm(entry.term), entry]),
)

export function getTranslationEntry(term: string): TranslationEntry | undefined {
  return translationByTerm.get(normalizeTerm(term))
}

/** All words, phrases and conjugated forms first introduced in this lesson. */
export function getLessonGlossary(lesson: Lesson): TranslationEntry[] {
  return translationEntries
    .filter((entry) => entry.lessonId === lesson.id)
    .sort((left, right) => left.term.localeCompare(right.term, 'es'))
}

const identityTranslationTokens = new Set(
  translationEntries
    .filter((entry) => normalizeTerm(entry.term) === normalizeTerm(entry.translation))
    .flatMap((entry) => entry.term.split(/\s+/u))
    .map(normalizeTerm),
)
// Proper names used in examples are allowed in Spanish-only copy, but they
// are not a recurring character registry or a course narrative dependency.
const properNameTokens = new Set(
  ['ana', 'pablo', 'paula', 'elena', 'miki', 'martín', 'massa', 'herrera'].map(normalizeTerm),
)

/**
 * Returns Spanish words in Spanish-only copy that have no individual
 * translation entry. Phrase entries do not conceal untranslated components:
 * each word must also be registered or be an explicitly known proper name.
 */
export function getUnregisteredSpanishTerms(copy: string): string[] {
  const tokens = copy
    .replace(/\[\[([^\]]+)\]\]/gu, '$1')
    .match(/[\p{L}\p{N}]+/gu) ?? []
  const missing = new Map<string, string>()

  for (const token of tokens) {
    const normalized = normalizeTerm(token)
    if (!normalized || /^\d+$/u.test(normalized)) continue
    if (translationByTerm.has(normalized) || identityTranslationTokens.has(normalized) || properNameTokens.has(normalized)) continue
    missing.set(normalized, token)
  }

  return [...missing.values()].sort((left, right) => left.localeCompare(right))
}

export function getPreviousTranslationTerms(sequence: number): string[] {
  return translationEntries
    .filter((entry) => entry.introducedAt <= sequence)
    .map((entry) => entry.term)
    .sort((left, right) => right.length - left.length)
}

const englishWordCollisions = new Set([
  'a',
  'i',
  'me',
  'no',
  'pan',
  'sin',
  'son',
  'bar',
  'pie',
])

/**
 * Finds known Spanish vocabulary accidentally left unmarked in mixed
 * English authoring copy. Authors must wrap embedded Spanish in [[...]] so
 * the renderer can supply its contextual tooltip without mistaking English
 * words such as "a", "me" or "no" for Spanish vocabulary.
 */
export function getUnmarkedSpanishTerms(copy: string, sequence: number): string[] {
  const unmarkedCopy = copy.replace(/\[\[[^\]]+\]\]/gu, ' ')
  const matches = translationEntries
    .filter((entry) => entry.introducedAt <= sequence)
    .filter((entry) => !(entry.kind === 'word' && englishWordCollisions.has(normalizeTerm(entry.term))))
    .filter((entry) => normalizeTerm(entry.translation) !== normalizeTerm(entry.term))
    .filter((entry) => containsWholeTerm(unmarkedCopy, entry.term))
    .map((entry) => entry.term)

  return [...new Set(matches)].sort((left, right) => right.length - left.length)
}

function markedSpanishTerms(copy: string): string[] {
  return [...copy.matchAll(/\[\[([^\]]+)\]\]/gu)]
    .map((match) => match[1]?.trim() ?? '')
    .filter(Boolean)
}

/**
 * New lexical items are surfaced beside the objective that first teaches
 * them. Single words are matched against Spanish models; phrases may also be
 * introduced explicitly in mixed English teaching copy with [[markers]].
 */
export function getNewTranslationsForObjective(
  lesson: Lesson,
  objective: LessonObjective,
): TranslationEntry[] {
  const sequence = getLessonSequenceNumber(lesson.id)
  if (sequence === null) return []

  // New lessons declare translation IDs explicitly. Legacy lessons retain
  // content-derived discovery until their objective data is migrated.
  if (Array.isArray(objective.newLanguageIds)) {
    return objective.newLanguageIds.flatMap((id) => {
      const entry = translationEntries.find((item) => item.id === id)
      return entry ? [entry] : []
    })
  }

  const spanishModels = [
    ...(objective.examples ?? []).map((example) => example.spanish),
    ...(objective.referenceExamples ?? []).map((example) => example.spanish),
    ...(objective.tableRows ?? []).flatMap((index) => {
      const row = lesson.table?.[index]
      return row ? [row.form] : []
    }),
  ].join(' ')
  const markedTerms = [
    ...markedSpanishTerms(objective.title),
    ...markedSpanishTerms(objective.scenario ?? ''),
    ...objective.explanation.flatMap(markedSpanishTerms),
  ].map(normalizeTerm)

  const mixedCopy = [
    objective.title,
    objective.scenario ?? '',
    ...objective.explanation,
  ].join(' ')

  return translationEntries.filter((entry) => {
    if (entry.introducedAt !== sequence) return false
    if (normalizeTerm(entry.translation) === normalizeTerm(entry.term)) return false
    const inSpanishModel = containsWholeTerm(spanishModels, entry.term)
    const explicitlyIntroduced = markedTerms.includes(normalizeTerm(entry.term))
    const phraseExplained = entry.kind === 'phrase' && containsWholeTerm(mixedCopy, entry.term)
    return inSpanishModel || explicitlyIntroduced || phraseExplained
  })
}

export type TranslatedCopyPart = {
  text: string
  highlighted: boolean
  translation?: string
}

/**
 * Adds contextual translations to previously taught language without
 * turning ordinary English words into Spanish tooltips. In mixed English
 * teaching copy, only phrases and explicitly marked Spanish terms are
 * eligible. Spanish-only models can expose every known word and phrase.
 */
export function splitCopyWithTranslations(
  copy: string,
  targetTerms: string[],
  sequence: number,
  spanishOnly = false,
): TranslatedCopyPart[] {
  const explicitTerms = markedSpanishTerms(copy).map(normalizeTerm)
  const previousTerms = translationEntries
    .filter((entry) => entry.introducedAt <= sequence)
    .filter((entry) =>
      spanishOnly ||
      entry.kind === 'phrase' ||
      explicitTerms.includes(normalizeTerm(entry.term)),
    )
    .map((entry) => entry.term)

  const allTerms = [...new Set([...targetTerms, ...previousTerms])]
    .sort((left, right) => right.length - left.length)
  const targetSet = new Set(targetTerms.map(normalizeTerm))

  return splitLessonCopy(copy, allTerms).map((part) => {
    const normalized = normalizeTerm(part.text)
    const explicit = explicitTerms.includes(normalized)
    const target = targetSet.has(normalized) || explicit
    const entry = getTranslationEntry(part.text)
    const canTranslate = Boolean(
      entry &&
      entry.introducedAt <= sequence &&
      (spanishOnly || entry.kind === 'phrase' || explicit),
    )

    return {
      text: part.text,
      highlighted: target,
      ...(canTranslate && entry ? { translation: entry.translation } : {}),
    }
  })
}
