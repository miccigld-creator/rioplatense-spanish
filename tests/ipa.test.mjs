import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'
import { ipaForSpanish } from '../src/ipa.ts'

test('every vocabulary entry has a complete IPA transcription', () => {
  for (const lesson of lessons) {
    for (const item of lesson.vocabulary) {
      const result = ipaForSpanish(item.spanish)
      assert.ok(result, lesson.title + ': missing IPA for "' + item.spanish + '"')
      assert.ok(result.startsWith('/') && result.endsWith('/'), lesson.title + ': malformed broad IPA')
    }
  }
})

test('uses the Buenos Aires teaching model for rehilamiento and seseo', () => {
  assert.equal(ipaForSpanish('yo'), '/ʃo/')
  assert.equal(ipaForSpanish('ella'), '/ˈeʃa/')
  assert.equal(ipaForSpanish('lápiz'), '/ˈlapis/')
  assert.equal(ipaForSpanish('un agua'), '/un ˈagwa/')
  assert.equal(ipaForSpanish('modelador'), '/mo.de.laˈdoɾ/')
})

test('marks stress and represents the standard Buenos Aires voseo endings', () => {
  assert.equal(ipaForSpanish('hablás'), '/aˈblas/')
  assert.equal(ipaForSpanish('comés'), '/koˈmes/')
  assert.equal(ipaForSpanish('vivís'), '/biˈbis/')
  assert.equal(ipaForSpanish('tenés'), '/teˈnes/')
  assert.equal(ipaForSpanish('querés'), '/keˈɾes/')
  assert.equal(ipaForSpanish('podés'), '/poˈdes/')
})

test('preserves complete phrases and slash-separated gender alternatives', () => {
  assert.equal(ipaForSpanish('el agua'), '/el ˈagwa/')
  assert.equal(ipaForSpanish('ruso / rusa'), '/ˈruso/ · /ˈrusa/')
  assert.equal(ipaForSpanish('Buenos Aires'), '/ˈbwenos ˈaiɾes/')
})

test('transcribes uncovered vocabulary with Buenos Aires spelling and stress rules', () => {
  assert.equal(ipaForSpanish('hola'), '/ˈola/')
  assert.equal(ipaForSpanish('¿Cómo llego?'), '/ˈkomo ˈʃego/')
  assert.equal(ipaForSpanish('buen día'), '/bwen ˈdia/')
  assert.equal(ipaForSpanish('aceite'), '/aˈseite/')
  assert.equal(ipaForSpanish('eme / m'), '/ˈeme/ · /ˈeme/')
})
