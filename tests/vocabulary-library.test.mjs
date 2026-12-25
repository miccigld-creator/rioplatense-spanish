import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'
import { normalizeVocabularyLabel } from '../src/vocabulary-glossary.ts'
import { filterVocabularyCards, getAllVocabularyCards, getVocabularyFolders, sampleVocabularyCards, shuffleVocabularyCards } from '../src/vocabulary-library.ts'

test('vocabulary cards are distributed into non-empty unit folders', () => {
  const folders = getVocabularyFolders()
  const cards = getAllVocabularyCards()

  assert.equal(folders.length, 20)
  assert.ok(folders.every((folder) => folder.cards.length > 0))
  const authoredCards = lessons.reduce((count, lesson) => count + lesson.vocabulary.length, 0)
  const authoredTerms = new Set(lessons.flatMap((lesson) => lesson.vocabulary.map((word) => normalizeVocabularyLabel(word.spanish))))
  assert.ok(cards.length < authoredCards, 'the standalone library should remove repeated targets')
  assert.equal(cards.length, authoredTerms.size, 'every distinct authored target should appear once in the library')
  assert.equal(new Set(cards.map((card) => normalizeVocabularyLabel(card.spanish))).size, cards.length)
  assert.equal(new Set(cards.map((card) => card.id)).size, cards.length)
  assert.equal(new Set(cards.map((card) => card.folderId)).size, folders.length)
  assert.ok(cards.every((card) => card.context && card.chapterTitle && card.folderTitle))
})

test('theme and topic filters narrow the library to the matching cards', () => {
  const cards = getAllVocabularyCards()
  const peopleTheme = filterVocabularyCards(cards, { chapterId: 'people-identity' })
  const familyTopic = filterVocabularyCards(cards, { chapterId: 'people-identity', folderId: 'family-work' })

  assert.ok(peopleTheme.length > familyTopic.length)
  assert.ok(peopleTheme.length > 0)
  assert.ok(peopleTheme.every((card) => card.chapterId === 'people-identity'))
  assert.ok(familyTopic.length > 0)
  assert.ok(familyTopic.every((card) => card.chapterId === 'people-identity' && card.folderId === 'family-work'))
  assert.equal(new Set(familyTopic.map((card) => card.id)).size, familyTopic.length)
})

test('shuffling changes order without losing or duplicating vocabulary cards', () => {
  const cards = [
    { id: 'one', word: 'hola' },
    { id: 'two', word: 'chau' },
    { id: 'three', word: 'gracias' },
    { id: 'four', word: 'dale' },
  ]
  const shuffled = shuffleVocabularyCards(cards, null, () => 0)

  assert.deepEqual(new Set(shuffled.map((card) => card.id)), new Set(cards.map((card) => card.id)))
  assert.equal(shuffled.length, cards.length)
  assert.notDeepEqual(shuffled.map((card) => card.id), cards.map((card) => card.id))
})

test('the first card differs from the previous session when alternatives exist', () => {
  const cards = [
    { id: 'one', word: 'hola' },
    { id: 'two', word: 'chau' },
    { id: 'three', word: 'gracias' },
  ]
  const firstSession = shuffleVocabularyCards(cards, null, () => 0)
  const secondSession = shuffleVocabularyCards(cards, firstSession[0].id, () => 0)

  assert.notEqual(secondSession[0].id, firstSession[0].id)
  assert.equal(secondSession.length, cards.length)
  assert.deepEqual(new Set(secondSession.map((card) => card.id)), new Set(cards.map((card) => card.id)))
})

test('remixing a filtered deck changes order without changing its card membership', () => {
  const allCards = getAllVocabularyCards()
  const filteredCards = filterVocabularyCards(allCards, { chapterId: 'people-identity' })
  const deck = sampleVocabularyCards(filteredCards, 20, null, () => 0)
  const remixed = shuffleVocabularyCards(deck, null, () => 0.5)

  assert.equal(remixed.length, deck.length)
  assert.deepEqual(
    new Set(remixed.map((card) => card.id)),
    new Set(deck.map((card) => card.id)),
  )
  assert.ok(remixed.every((card) => filteredCards.some((candidate) => candidate.id === card.id)))
  assert.notDeepEqual(
    remixed.map((card) => card.id),
    deck.map((card) => card.id),
  )
})

test('a single-card folder remains usable and empty folders stay empty', () => {
  assert.deepEqual(shuffleVocabularyCards([{ id: 'only' }], 'only', () => 0), [{ id: 'only' }])
  assert.deepEqual(shuffleVocabularyCards([], null, () => 0), [])
})

test('mixed decks sample a changing subset without duplicates', () => {
  const cards = Array.from({ length: 80 }, (_, index) => ({ id: String(index) }))
  const firstMix = sampleVocabularyCards(cards, 20, null, () => 0)
  const secondMix = sampleVocabularyCards(cards, 20, firstMix[0].id, () => 0, firstMix.map((card) => card.id))

  assert.equal(firstMix.length, 20)
  assert.equal(new Set(firstMix.map((card) => card.id)).size, 20)
  assert.equal(secondMix.length, 20)
  assert.notEqual(secondMix[0].id, firstMix[0].id)
  assert.notDeepEqual(secondMix.map((card) => card.id), firstMix.map((card) => card.id))
  assert.ok(secondMix.every((card) => cards.some((source) => source.id === card.id)))
  assert.ok(secondMix.every((card) => !firstMix.some((previous) => previous.id === card.id)), 'consecutive mixes should not repeat cards when enough unseen cards remain')
})

test('mix size is capped to the selected folders and zero produces no cards', () => {
  const cards = [{ id: 'one' }, { id: 'two' }, { id: 'three' }]
  assert.equal(sampleVocabularyCards(cards, 10, null, () => 0).length, 3)
  assert.equal(sampleVocabularyCards(cards, 0, null, () => 0).length, 0)
})

test('a new mix falls back to all cards when the unseen pool is too small', () => {
  const cards = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]
  const mix = sampleVocabularyCards(cards, 3, null, () => 0, ['a', 'b', 'c'])
  assert.equal(mix.length, 3)
  assert.deepEqual(new Set(mix.map((card) => card.id)), new Set(cards.map((card) => card.id)))
})

test('lesson 94 irregular yo forms remain in its lesson-specific vocabulary deck', () => {
  const lesson = lessons.find((item) => item.id === 94)
  assert.ok(lesson, 'lesson 94 must exist')
  const cards = lesson.vocabulary
  const expectedCards = [
    ['tener', 'to have'],
    ['tengo', 'I have'],
    ['hacer', 'to do / make'],
    ['hago', 'I do / make'],
    ['poner', 'to put'],
    ['pongo', 'I put'],
    ['salir', 'to leave / go out'],
    ['salgo', 'I leave'],
  ]

  for (const [spanish, english] of expectedCards) {
    assert.ok(
      cards.some((card) => card.spanish === spanish && card.english === english),
      'Missing separate vocabulary card: ' + spanish + ' / ' + english,
    )
  }

  assert.ok(cards.every((card) => !card.spanish.includes('→')), 'vocabulary prompts must not combine multiple Spanish answers')
})

test('repeated vocabulary remains in lessons but appears once in the standalone library', () => {
  const lesson91 = lessons.find((lesson) => lesson.id === 91)
  const lesson94 = lessons.find((lesson) => lesson.id === 94)
  assert.ok(lesson91?.vocabulary.some((word) => word.spanish === 'hago'))
  assert.ok(lesson94?.vocabulary.some((word) => word.spanish === 'hago'))

  const libraryHago = getAllVocabularyCards().filter((card) => normalizeVocabularyLabel(card.spanish) === 'hago')
  assert.equal(libraryHago.length, 1)
  assert.equal(libraryHago[0].lessonId, 91, 'the first curriculum occurrence is retained')
})

test('repeated Spanish labels share one standardized English gloss', () => {
  const glossByTarget = new Map()
  for (const lesson of lessons) {
    for (const word of lesson.vocabulary) {
      const key = normalizeVocabularyLabel(word.spanish)
      const previous = glossByTarget.get(key)
      if (previous !== undefined) {
        assert.equal(word.english, previous, 'inconsistent gloss for ' + word.spanish + ' in lesson ' + lesson.id)
      } else {
        glossByTarget.set(key, word.english)
      }
    }
  }
})

test('accented homographs and contextual phrases remain distinct vocabulary cards', () => {
  const cards = getAllVocabularyCards()
  const has = (spanish, english) => cards.some((card) => (
    normalizeVocabularyLabel(card.spanish) === normalizeVocabularyLabel(spanish)
    && card.english === english
  ))

  assert.notEqual(normalizeVocabularyLabel('él'), normalizeVocabularyLabel('el'))
  assert.notEqual(normalizeVocabularyLabel('qué'), normalizeVocabularyLabel('que'))
  assert.notEqual(normalizeVocabularyLabel('está'), normalizeVocabularyLabel('esta'))
  assert.notEqual(normalizeVocabularyLabel('Argentina'), normalizeVocabularyLabel('argentina'))
  assert.ok(has('él', 'he (subject pronoun)'))
  assert.ok(has('el / la', 'the (masculine / feminine singular article)'))
  assert.ok(has('qué', 'what (question word)'))
  assert.ok(has('que', 'than / that (connector)'))
  assert.ok(has('está', 'is / is located (singular)'))
  assert.ok(has('esta', 'this (feminine demonstrative)'))
  assert.ok(has('argentina', 'Argentine woman'))
  assert.ok(has('Argentina', 'Argentina'))
  assert.ok(has('mañana', 'tomorrow'))
  assert.ok(has('por la mañana', 'in the morning'))
  assert.ok(has('ese / s', 'letter S (called ese)'))
  assert.ok(has('ese', 'that (masculine demonstrative)'))
  assert.ok(has('acá', 'here (common in Buenos Aires)'))
  assert.ok(has('aquí', 'here (also used; acá is more common in Buenos Aires)'))
  assert.ok(has('el encuentro', 'the encounter / the meeting'))
  assert.ok(has('la reunión', 'the meeting / gathering'))
  assert.ok(has('cerca', 'near / nearby'))
  assert.ok(has('cerca de', 'near / close to (before a place)'))
  assert.ok(cards.some((card) => card.spanish === 'el libro'))
  assert.ok(cards.some((card) => card.spanish === 'el libro / los libros'))
  assert.ok(cards.some((card) => card.spanish === 'un / una'))
  assert.ok(cards.some((card) => card.spanish === 'un'))
  assert.ok(cards.some((card) => card.spanish === 'una'))
})

test('question punctuation is normalized for a single-word label without merging a phrase template', () => {
  assert.equal(normalizeVocabularyLabel('¿Cuál?'), normalizeVocabularyLabel('cuál'))
  assert.notEqual(normalizeVocabularyLabel('¿Querés...?'), normalizeVocabularyLabel('querés'))
})
