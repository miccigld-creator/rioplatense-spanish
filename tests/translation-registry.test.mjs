import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'
import { getLessonSequenceNumber } from '../src/curriculum.ts'
import {
  getNewTranslationsForObjective,
  getTranslationEntry,
  getUnmarkedSpanishTerms,
  getUnregisteredSpanishTerms,
  splitCopyWithTranslations,
} from '../src/translation-registry.ts'

test('every authored vocabulary headword and slash variant has a translation entry', () => {
  for (const lesson of lessons) {
    const sequence = getLessonSequenceNumber(lesson.id)
    assert.notEqual(sequence, null)

    for (const word of lesson.vocabulary) {
      for (const variant of word.spanish.split(/\s*\/\s*/u)) {
        const entry = getTranslationEntry(variant)
        assert.ok(entry, `Lesson ${lesson.id}: missing translation entry for “${variant}”`)
        assert.ok(entry.translation.trim(), `Lesson ${lesson.id}: empty translation for “${variant}”`)
        assert.ok(entry.introducedAt <= sequence, `Lesson ${lesson.id}: “${variant}” is marked as introduced too late`)
      }
    }
  }
})

test('individual words and multiword phrases have separate translation identities', () => {
  const word = getTranslationEntry('colectivo')
  const phrase = getTranslationEntry('en colectivo')

  assert.ok(word)
  assert.ok(phrase)
  assert.equal(word.kind, 'word')
  assert.equal(phrase.kind, 'phrase')
  assert.match(word.translation, /city bus/iu)
  assert.equal(phrase.translation, 'by bus')
  assert.ok(word.introducedAt < phrase.introducedAt)
})

test('one Spanish headword keeps all English gloss alternatives', () => {
  const entry = getTranslationEntry('el encuentro')
  const articleless = getTranslationEntry('encuentro')

  assert.ok(entry)
  assert.ok(articleless)
  assert.equal(entry.translation, 'the encounter / the meeting')
  assert.equal(articleless.translation, 'encounter / meeting')
})

test('first-use objective translations expose newly introduced phrases', () => {
  const lesson = lessons.find((item) => item.id === 39)
  assert.ok(lesson)
  const objective = lesson.objectives[0]
  const entries = getNewTranslationsForObjective(lesson, objective)

  assert.ok(entries.some((entry) => entry.term === 'en colectivo' && entry.translation === 'by bus'))
  assert.ok(entries.some((entry) => entry.term === 'en tren' && entry.translation === 'by train'))
  assert.ok(entries.some((entry) => entry.term === 'en subte' && entry.translation === 'by subway'))
})

test('pronouns and conjugated verb forms have English meanings in the registry', () => {
  assert.equal(getTranslationEntry('yo')?.translation, 'I (the speaker)')
  assert.equal(getTranslationEntry('vos')?.translation, 'you (one person, informal)')
  assert.equal(getTranslationEntry('soy')?.translation, 'I am')
  assert.equal(getTranslationEntry('sos')?.translation, 'you (informal singular) are')
  assert.equal(getTranslationEntry('es')?.translation, 'is / are (he / she / formal you)')
  assert.equal(getTranslationEntry('como')?.translation, 'I eat')
  assert.equal(getTranslationEntry('puedo')?.translation, 'I can / be able to')
  assert.ok((getTranslationEntry('son')?.translation ?? '').includes('you (plural) are'))
  assert.match(getTranslationEntry('son')?.translation ?? '', /they are/u)
})

test('previously taught words and phrases receive translations in Spanish-only models', () => {
  const parts = splitCopyWithTranslations('Me gusta el café.', [], 60, true)
  const translated = new Map(
    parts.filter((part) => part.translation).map((part) => [part.text.toLocaleLowerCase(), part.translation]),
  )

  assert.equal(translated.get('me gusta'), 'I like (singular / verb)')
  assert.equal(translated.get('el café'), 'the coffee')
})

test('mixed English teaching copy does not mistake ordinary English words for Spanish terms', () => {
  const parts = splitCopyWithTranslations('Tell me no, please.', [], 60, false)
  assert.equal(parts.filter((part) => part.translation).length, 0)
})

test('explicitly marked short Spanish function words can reveal their previous meaning', () => {
  const entry = getTranslationEntry('a')
  assert.ok(entry)
  const sequence = getLessonSequenceNumber(39)
  assert.notEqual(sequence, null)
  assert.ok(entry.introducedAt < sequence)

  const parts = splitCopyWithTranslations('Use [[a]] before a destination.', [], sequence, false)
  assert.ok(parts.some((part) => part.text === 'a' && part.translation === entry.translation))
})

test('mixed English copy must mark embedded Spanish words for translation tooltips', () => {
  assert.ok(getUnmarkedSpanishTerms('Travel by colectivo today.', 39).includes('colectivo'))
  assert.deepEqual(getUnmarkedSpanishTerms('Travel by [[colectivo]] today.', 39), [])
  assert.deepEqual(getUnmarkedSpanishTerms('Tell me no, please.', 39), [])
  assert.deepEqual(getUnmarkedSpanishTerms('I live in Buenos Aires.', 39), [])
})

test('Spanish-only copy rejects words that have no individual English meaning', () => {
  assert.deepEqual(getUnregisteredSpanishTerms('La casa es grande.'), [])
  assert.deepEqual(getUnregisteredSpanishTerms('Ana está en Buenos Aires.'), [])
  assert.deepEqual(getUnregisteredSpanishTerms('una casa brumosa'), ['brumosa'])
})
