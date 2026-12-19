import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data.ts'
import { ipaForSpanish } from '../src/ipa.ts'

test('every vocabulary entry has a complete square-bracketed phonetic IPA transcription', () => {
  for (const lesson of lessons) {
    for (const item of lesson.vocabulary) {
      const result = ipaForSpanish(item.spanish)
      assert.ok(result, lesson.title + ': missing IPA for "' + item.spanish + '"')
      assert.ok(result.startsWith('[') && result.endsWith(']'), lesson.title + ': malformed phonetic IPA')
    }
  }
})

test('uses the Buenos Aires teaching model for rehilamiento and seseo', () => {
  assert.equal(ipaForSpanish('yo'), '[ʃo]')
  assert.equal(ipaForSpanish('ella'), '[ˈeʃa]')
  assert.equal(ipaForSpanish('lápiz'), '[ˈlapis]')
  assert.equal(ipaForSpanish('un agua'), '[un ˈaɣ̞wa]')
  assert.equal(ipaForSpanish('modelador'), '[mo.ð̞e.laˈð̞oɾ]')
})

test('marks stress and represents the standard Buenos Aires voseo endings phonetically', () => {
  assert.equal(ipaForSpanish('hablás'), '[aˈβ̞las]')
  assert.equal(ipaForSpanish('comés'), '[koˈmes]')
  assert.equal(ipaForSpanish('vivís'), '[biˈβ̞is]')
  assert.equal(ipaForSpanish('tenés'), '[teˈnes]')
  assert.equal(ipaForSpanish('querés'), '[keˈɾes]')
  assert.equal(ipaForSpanish('podés'), '[poˈð̞es]')
})

test('preserves phrases and slash-separated gender alternatives', () => {
  assert.equal(ipaForSpanish('el agua'), '[el ˈaɣ̞wa]')
  assert.equal(ipaForSpanish('ruso / rusa'), '[ˈruso] · [ˈrusa]')
  assert.equal(ipaForSpanish('Buenos Aires'), '[ˈbwenos ˈaiɾes]')
})

test('transcribes uncovered vocabulary with Buenos Aires spelling and stress rules', () => {
  assert.equal(ipaForSpanish('hola'), '[ˈola]')
  assert.equal(ipaForSpanish('¿Cómo llego?'), '[ˈkomo ˈʃeɣ̞o]')
  assert.equal(ipaForSpanish('buen día'), '[bwen̪ ˈd̪ia]')
  assert.equal(ipaForSpanish('aceite'), '[aˈseite]')
  assert.equal(ipaForSpanish('eme / m'), '[ˈeme] · [ˈeme]')
})

test('renders voiced stops and approximants according to phonetic context', () => {
  assert.equal(ipaForSpanish('vino'), '[ˈbino]')
  assert.equal(ipaForSpanish('vos'), '[bos]')
  assert.equal(ipaForSpanish('vivo'), '[ˈbiβ̞o]')
  assert.equal(ipaForSpanish('vida'), '[ˈbið̞a]')
  assert.equal(ipaForSpanish('la vida'), '[la ˈβ̞ið̞a]')
  assert.equal(ipaForSpanish('hablar'), '[aˈβ̞laɾ]')
  assert.equal(ipaForSpanish('dado'), '[ˈd̪að̞o]')
  assert.equal(ipaForSpanish('lodo'), '[ˈloð̞o]')
  assert.equal(ipaForSpanish('aldea'), '[alˈd̪ea]')
  assert.equal(ipaForSpanish('agua'), '[ˈaɣ̞wa]')
  assert.equal(ipaForSpanish('amigo'), '[aˈmiɣ̞o]')
  assert.equal(ipaForSpanish('algo'), '[ˈalɣ̞o]')
})

test('assimilates nasals and carries allophonic context across connected words', () => {
  assert.equal(ipaForSpanish('un vaso'), '[um ˈbaso]')
  assert.equal(ipaForSpanish('un día'), '[un̪ ˈd̪ia]')
  assert.equal(ipaForSpanish('un gato'), '[uŋ ˈgato]')
  assert.equal(ipaForSpanish('tengo'), '[ˈteŋgo]')
  assert.equal(ipaForSpanish('el día'), '[el ˈd̪ia]')
  assert.equal(ipaForSpanish('hola, buen día'), '[ˈola bwen̪ ˈd̪ia]')
  assert.equal(ipaForSpanish('un, vaso'), '[un ˈbaso]')
  assert.equal(ipaForSpanish('la, vida'), '[la ˈbið̞a]')
})
