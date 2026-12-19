import assert from 'node:assert/strict'
import test from 'node:test'
import { checkAnswer, checkVocabularyAnswer, normalizeAnswer } from '../src/answer-check.ts'

test('normalizes case, punctuation, canonical Unicode and repeated spaces', () => {
  assert.equal(normalizeAnswer('  ¿VOS   ESTÁS?  '), 'vos estás')
  assert.equal(normalizeAnswer('Tenés sed.'), 'tenés sed')
  assert.equal(normalizeAnswer('esta\u0301s'), 'estás')
})

test('preserves accent marks as meaningful Spanish spelling', () => {
  assert.equal(checkAnswer('estás', ['estás']), true)
  assert.equal(checkAnswer('estas', ['estás']), false)
  assert.equal(checkAnswer('está', ['esta']), false)
  assert.equal(checkAnswer('él', ['el']), false)
  assert.equal(checkAnswer('el', ['él']), false)
  assert.equal(checkAnswer('qué', ['que']), false)
  assert.equal(checkAnswer('que', ['qué']), false)
})

test('accepts authored answer variants', () => {
  assert.equal(checkAnswer('Yo estoy en casa.', ['estoy en casa', 'yo estoy en casa']), true)
})

test('rejects word-order and conjugation errors', () => {
  assert.equal(checkAnswer('estamos casa en', ['estamos en casa']), false)
  assert.equal(checkAnswer('estemos en casa', ['estamos en casa']), false)
})

test('rejects blank answers', () => {
  assert.equal(checkAnswer('   ', ['soy diseñador']), false)
})

test('accepts one of the authored vocabulary slash variants', () => {
  assert.equal(checkVocabularyAnswer('la amiga', 'el amigo / la amiga'), true)
  assert.equal(checkVocabularyAnswer('el amigo', 'el amigo / la amiga'), true)
  assert.equal(checkVocabularyAnswer('amigo', 'el amigo / la amiga'), false)
  assert.equal(checkVocabularyAnswer('esta', 'está'), false)
})
