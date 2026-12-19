import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'
import { getAllVocabularyCards, getVocabularyFolders, shuffleVocabularyCards } from '../src/vocabulary-library.ts'

test('vocabulary cards are distributed into non-empty unit folders', () => {
  const folders = getVocabularyFolders()
  const cards = getAllVocabularyCards()

  assert.equal(folders.length, 20)
  assert.ok(folders.every((folder) => folder.cards.length > 0))
  assert.equal(cards.length, lessons.reduce((count, lesson) => count + lesson.vocabulary.length, 0))
  assert.equal(new Set(cards.map((card) => card.id)).size, cards.length)
  assert.equal(new Set(cards.map((card) => card.folderId)).size, folders.length)
  assert.ok(cards.every((card) => card.context && card.chapterTitle && card.folderTitle))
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

test('a single-card folder remains usable and empty folders stay empty', () => {
  assert.deepEqual(shuffleVocabularyCards([{ id: 'only' }], 'only', () => 0), [{ id: 'only' }])
  assert.deepEqual(shuffleVocabularyCards([], null, () => 0), [])
})
