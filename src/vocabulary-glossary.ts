/**
 * Canonical vocabulary labels and English glosses for the learner-facing library.
 *
 * Keys preserve Spanish accent marks: qué and que, él and el, and está and
 * esta are different words and must never be merged.
 */
export function normalizeVocabularyLabel(value: string): string {
  const trimmed = value.normalize('NFC').trim()
  const normalized = trimmed
    .toLowerCase()
    .replace(/^[¿¡]\s*/u, '')
    .replace(/\s*[?!]\s*$/u, '')
    .replace(/\s*\/\s*/g, ' / ')
    .replace(/\s+/g, ' ')

  // Capitalization distinguishes the country Argentina from the feminine
  // nationality word argentina. Keep both as separate vocabulary targets.
  return trimmed === 'Argentina' ? 'proper: argentina' : normalized
}

const canonicalGlosses: Record<string, string> = {
  // Pronouns, articles and short function words.
  'él': 'he (subject pronoun)',
  'el / la': 'the (masculine / feminine singular article)',
  'un / una': 'a / an (masculine / feminine)',
  'qué': 'what (question word)',
  'que': 'than / that (connector)',
  'quién': 'who',
  'cuál': 'which / what one',
  'a': 'to (destination)',
  'de': 'from / of',
  'no': 'no / not',
  'sí': 'yes',
  'también': 'also / too',
  'tampoco': 'neither / not either',
  'me': 'me / myself (with yo; points back to the speaker in reflexive verbs)',
  'te': 'you / yourself (with vos; points back to the person addressed)',
  'se': 'himself / herself / yourself formal (with él, ella or usted; refers back to that person)',
  'nos': 'us / ourselves (with nosotros or nosotras; refers back to the group)',
  'hay': 'there is / there are',

  // Forms that are easily confused in writing.
  'está': 'is / is located (singular)',
  'esta': 'this (feminine demonstrative)',
  'este': 'this (masculine demonstrative)',
  'ese': 'that (masculine demonstrative)',
  'esa': 'that (feminine demonstrative)',
  'ese / s': 'letter S (called ese)',
  'proper: argentina': 'Argentina',
  'argentina': 'Argentine woman',

  // Shared everyday vocabulary: one consistent gloss across lessons.
  'el diseñador / la diseñadora': 'designer',
  'ruso / rusa': 'Russian',
  'argentino': 'Argentine man',
  'argentino / argentina': 'Argentine',
  'la ciudad': 'city',
  'por favor': 'please',
  'nuevo / nueva': 'new',
  'pequeño / pequeña': 'small',
  'alto / alta': 'tall / high',
  'grande': 'big / large',
  'cómo': 'how',
  'dónde': 'where',
  'de dónde sos': 'where are you from?',
  'cuánto cuesta': 'how much does it cost? (singular)',
  'cuándo': 'when',
  'hoy': 'today',
  'mañana': 'tomorrow',
  'trabajar': 'to work',
  'estudiar': 'to study',
  'aprender': 'to learn',
  'vivir': 'to live',
  'hacer': 'to do / make',
  'hago': 'I do / make',
  'querer': 'to want',
  'poder': 'can / to be able to',
  'el número': 'number',
  'la dirección': 'address / direction',
  'el supermercado': 'supermarket',
  'la entrada': 'entrance',
  'el centro': 'city centre / downtown',
  'el efectivo': 'cash',
  'la cuenta': 'bill',
  'pagar': 'to pay',
  'nunca': 'never',
  'salir': 'to leave / go out',
  'tranquilo / tranquila': 'calm / quiet',
  'querés...': 'do you want to...',

  // Shared nouns and verbs with more than one useful English rendering.
  'el trabajo': 'work / job',
  'la familia': 'family',
  'el libro': 'book',
  'el peso': 'Argentine peso',
  'la mesa': 'table',
  'el café': 'coffee',
  'el cortado': 'espresso with a little milk',
  'la estación': 'station',
  'el agua': 'water',
  'hablar': 'to speak',
  'el español': 'Spanish (the language)',
  'la oficina': 'office',
  'la comida': 'food / meal',
  'el barrio': 'neighbourhood',
  'la plaza': 'public square',
  'cerca': 'near / nearby',
  'cerca de': 'near / close to (before a place)',
  'acá': 'here (common in Buenos Aires)',
  'aquí': 'here (also used; acá is more common in Buenos Aires)',
  'el encuentro': 'encounter / meeting',
  'la reunión': 'meeting / gathering',

  // Keep the morning meaning separate from the standalone word mañana.
  'por la mañana': 'in the morning',
}

export function standardizeVocabularyGloss(spanish: string, fallback: string): string {
  return canonicalGlosses[normalizeVocabularyLabel(spanish)] ?? fallback
}
