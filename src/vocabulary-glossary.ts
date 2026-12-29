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
  'los / las': 'the (masculine / feminine plural article)',
  'un / una': 'a / an (masculine / feminine)',
  'qué': 'what (question word)',
  'que': 'than / that (connector)',
  'quién': 'who',
  'cuál': 'which / what one',
  'a': 'to (preposition marking a destination; also used in other fixed constructions)',
  'de': 'from / of (preposition connecting a place, owner, material or quantity to another word)',
  'en': 'in / on / at (preposition marking location or means of transport)',
  'con': 'with (preposition showing accompaniment or what something is used with)',
  'sin': 'without (preposition showing absence)',
  'por': 'for / through / by (preposition; meaning depends on the expression)',
  'para': 'for / in order to (preposition showing purpose or recipient)',
  'al': 'to the (contraction of a + el)',
  'del': 'of the / from the (contraction of de + el)',
  'enfrente de': 'opposite / across from (location phrase)',
  'delante de': 'in front of / ahead of (location phrase)',
  'detrás de': 'behind (location phrase)',
  'al lado de': 'next to / beside (location phrase)',
  'cerca de': 'near / close to (before a reference place)',
  'lejos de': 'far from (before a reference place)',
  'frente a': 'opposite / facing (location phrase)',
  'entre': 'between (preposition; usually followed by two reference points)',
  'y': 'and (joins words or ideas)',
  'e': 'and (used instead of y before an i sound)',
  'pero': 'but (joins contrasting ideas)',
  'porque': 'because (introduces a reason)',
  'después': 'afterwards / later',
  'luego': 'then / afterwards',
  'primero': 'first',
  'no': 'no / not',
  'sí': 'yes',
  'también': 'also / too',
  'tampoco': 'neither / not either',
  'me': 'me / to me (short pronoun; in reflexive verbs it refers back to the speaker)',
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
  'el diseñador / la diseñadora': 'the designer',
  'ruso / rusa': 'Russian',
  'argentino': 'Argentine man',
  'argentino / argentina': 'Argentine',
  'la ciudad': 'the city',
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
  'el número': 'the number',
  'la dirección': 'the address / the direction',
  'el supermercado': 'the supermarket',
  'la entrada': 'the entrance',
  'el centro': 'the city centre / downtown',
  'el efectivo': 'cash',
  'la cuenta': 'the bill',
  'pagar': 'to pay',
  'nunca': 'never',
  'salir': 'to leave / go out',
  'tranquilo / tranquila': 'calm / quiet',
  'querés...': 'do you want to...',

  // Shared nouns and verbs with more than one useful English rendering.
  'el trabajo': 'the job / work',
  'la familia': 'the family',
  'el libro': 'the book',
  'el peso': 'the Argentine peso',
  'la mesa': 'the table',
  'el café': 'the coffee',
  'el cortado': 'the cortado (espresso with a little milk)',
  'la estación': 'the station',
  'el agua': 'the water',
  'hablar': 'to speak',
  'el español': 'Spanish (the language)',
  'la oficina': 'the office',
  'la comida': 'the food / the meal',
  'el barrio': 'the neighbourhood',
  'la plaza': 'the public square',
  'cerca': 'near / nearby',
  'cerca de': 'near / close to (before a place)',
  'acá': 'here (common in Buenos Aires)',
  'aquí': 'here (also used; acá is more common in Buenos Aires)',
  'el encuentro': 'the encounter / the meeting',
  'la reunión': 'the meeting / gathering',

  // Weekday articles are expressed with an English preposition, not 'the'.
  'el lunes': 'on Monday',
  'el martes': 'on Tuesday',
  'el miércoles': 'on Wednesday',
  'el viernes': 'on Friday',
  'el domingo': 'on Sunday',
  'los lunes': 'on Mondays',
  'los martes': 'on Tuesdays',
  'los sábados': 'on Saturdays',

  // Keep the morning meaning separate from the standalone word mañana.
  'por la mañana': 'in the morning',
}

// Spanish vocabulary cards keep the definite article so learners can see noun gender.
// In English, use "the" for the corresponding noun phrase when natural. A few
// lexical items use zero articles in English, and weekdays use "on" instead.
const zeroArticleGlosses = new Set([
  'el español', // Language names normally have no article in English.
  'el efectivo', // Cash is an uncountable payment category in English.
  'el pelo', // Hair is normally uncountable in English.
  'la cena', // Meal names normally have no article in English.
])

function addEnglishDefiniteArticle(gloss: string): string {
  if (/^(?:the|a|an|on|in|at|to|from|by|with|without|my|your|his|her|its|our|their|this|that|these|those)\b/iu.test(gloss.trim())) {
    return gloss
  }
  return gloss.split(/\s+\/\s+/u).map((alternative) => {
    const trimmed = alternative.trim()
    if (/^(?:the|a|an|on|in|at|to|from|by|with|without|my|your|his|her|its|our|their|this|that|these|those)\b/iu.test(trimmed)) {
      return trimmed
    }
    return 'the ' + trimmed
  }).join(' / ')
}

export function standardizeVocabularyGloss(spanish: string, fallback: string): string {
  const label = normalizeVocabularyLabel(spanish)
  const canonical = canonicalGlosses[label]
  if (canonical) return canonical
  if (!/^(?:el|la|los|las)\s+/u.test(label) || zeroArticleGlosses.has(label)) return fallback
  return addEnglishDefiniteArticle(fallback)
}
