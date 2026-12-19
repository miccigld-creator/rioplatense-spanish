/**
 * Contextual phonetic transcription for the course's Buenos Aires /
 * Rioplatense teaching model.
 *
 * Curated entries and the spelling-to-sound fallback first produce a
 * phoneme-level base. The final pass converts predictable allophones and
 * returns square-bracketed phonetic IPA:
 * - /b d ɡ/ become stops [b d̪ ɡ] after a pause or a homorganic nasal; /d/
 *   is also a stop after /l/. Elsewhere they are [β̞ ð̞ ɣ̞].
 * - Nasals assimilate in place before these stops: [m] before [b], [n̪]
 *   before [d̪], and [ŋ] before [ɡ].
 * - Connected-speech context carries across word spaces and resets at
 *   punctuation breaks.
 * - Argentine seseo is represented with [s]; c/z never use [θ].
 * - Written y/ll use the common Buenos Aires rehilado [ʃ] model. Some speakers
 *   use the voiced postalveolar [ʒ] variant.
 * - Primary lexical stress is marked with ˈ.
 *
 * This is a pedagogical phonetic model, not a narrow recording of one speaker.
 * It does not encode variable coda-/s/ weakening, final-/d/ deletion,
 * gradient lenition, or full phrase-level prosody.
 */
const ipaByWord: Record<string, string> = {
  'm': 'ˈeme',
  'j': 'ˈxota',
  'v': 'ˈube',
  's': 'ˈese',
  'yo': 'ʃo',
  'vos': 'bos',
  'él': 'el',
  'ella': 'ˈeʃa',
  'usted': 'usˈted',
  'nosotros': 'noˈsotɾos',
  'nosotras': 'noˈsotɾas',
  'ustedes': 'usˈtedes',
  'ellos': 'ˈeʃos',
  'ellas': 'ˈeʃas',
  'el': 'el',
  'la': 'la',
  'los': 'los',
  'las': 'las',
  'un': 'un',
  'una': 'ˈuna',
  'unos': 'ˈunos',
  'unas': 'ˈunas',
  'diseñador': 'diseɲaˈdoɾ',
  'diseñadora': 'diseɲaˈdoɾa',
  'artista': 'aɾˈtista',
  'modelador': 'mo.de.laˈdoɾ',
  'modeladora': 'mo.de.laˈdoɾa',
  '3d': 'tɾes ˈde',
  'ruso': 'ˈruso',
  'rusa': 'ˈrusa',
  'argentino': 'aɾxenˈtino',
  'argentina': 'aɾxenˈtina',
  'amigo': 'aˈmigo',
  'amiga': 'aˈmiga',
  'cansado': 'kanˈsado',
  'cansada': 'kanˈsada',
  'feliz': 'feˈlis',
  'en': 'en',
  'casa': 'ˈkasa',
  'buenos': 'ˈbwenos',
  'aires': 'ˈaiɾes',
  'ocupado': 'okuˈpado',
  'ocupada': 'okuˈpada',
  'ir': 'iɾ',
  'a': 'a',
  'trabajo': 'tɾaˈbaxo',
  'hambre': 'ˈambɾe',
  'sed': 'sed',
  'sueño': 'ˈsweɲo',
  'tiempo': 'ˈtjempo',
  'familia': 'faˈmilja',
  'libro': 'ˈlibɾo',
  'libros': 'ˈlibɾos',
  'mesa': 'ˈmesa',
  'mesas': 'ˈmesas',
  'café': 'kaˈfe',
  'ciudad': 'sjuˈdad',
  'estación': 'estaˈsjon',
  'agua': 'ˈagwa',
  'lápiz': 'ˈlapis',
  'dos': 'dos',
  'por': 'poɾ',
  'favor': 'faˈboɾ',
  'nuevo': 'ˈnwebo',
  'nueva': 'ˈnweba',
  'pequeño': 'peˈkeɲo',
  'pequeña': 'peˈkeɲa',
  'alto': 'ˈalto',
  'alta': 'ˈalta',
  'grande': 'ˈgɾande',
  'interesante': 'inteɾeˈsante',
  'caro': 'ˈkaɾo',
  'cara': 'ˈkaɾa',
  'barato': 'baˈɾato',
  'barata': 'baˈɾata',
  'frío': 'ˈfɾi.o',
  'fría': 'ˈfɾi.a',
  'película': 'peˈlikula',
  'qué': 'ke',
  'quién': 'kjen',
  'dónde': 'ˈdonde',
  'cuándo': 'ˈkwando',
  'cómo': 'ˈkomo',
  'no': 'no',
  'sí': 'si',
  'hoy': 'oi',
  'mañana': 'maˈɲana',
  'hablar': 'aˈblaɾ',
  'trabajar': 'tɾabaˈxaɾ',
  'estudiar': 'estuˈdjaɾ',
  'comprar': 'komˈpɾaɾ',
  'caminar': 'kamiˈnaɾ',
  'español': 'espaˈɲol',
  'oficina': 'ofiˈsina',
  'centro': 'ˈsentɾo',
  'comer': 'koˈmeɾ',
  'beber': 'beˈbeɾ',
  'aprender': 'apɾenˈdeɾ',
  'vivir': 'biˈbiɾ',
  'comida': 'koˈmida',
  'barrio': 'ˈbarjo',
  'hacer': 'aˈseɾ',
  'querer': 'keˈɾeɾ',
  'poder': 'poˈdeɾ',
  'cena': 'ˈsena',
  'soy': 'soi',
  'sos': 'sos',
  'es': 'es',
  'son': 'son',
  'estoy': 'esˈtoi',
  'estás': 'esˈtas',
  'está': 'esˈta',
  'estamos': 'esˈtamos',
  'están': 'esˈtan',
  'voy': 'boi',
  'vas': 'bas',
  'va': 'ba',
  'vamos': 'ˈbamos',
  'van': 'ban',
  'tengo': 'ˈtengo',
  'tenés': 'teˈnes',
  'tiene': 'ˈtjene',
  'tenemos': 'teˈnemos',
  'tienen': 'ˈtjenen',
  'hablo': 'ˈablo',
  'hablás': 'aˈblas',
  'habla': 'ˈabla',
  'hablamos': 'aˈblamos',
  'hablan': 'ˈablan',
  'como': 'ˈkomo',
  'comés': 'koˈmes',
  'come': 'ˈkome',
  'comemos': 'koˈmemos',
  'comen': 'ˈkomen',
  'vivo': 'ˈbibo',
  'vivís': 'biˈbis',
  'vive': 'ˈbibe',
  'vivimos': 'biˈbimos',
  'viven': 'ˈbiben',
  'hago': 'ˈago',
  'hacés': 'aˈses',
  'hace': 'ˈase',
  'hacemos': 'aˈsemos',
  'hacen': 'ˈasen',
  'quiero': 'ˈkjeɾo',
  'querés': 'keˈɾes',
  'quiere': 'ˈkjeɾe',
  'queremos': 'keˈɾemos',
  'quieren': 'ˈkjeɾen',
  'puedo': 'ˈpwedo',
  'podés': 'poˈdes',
  'puede': 'ˈpwede',
  'podemos': 'poˈdemos',
  'pueden': 'ˈpweden',
}

type PronunciationGrapheme = {
  source: string
  ipa: string
  vowel: boolean
  weak: boolean
  explicitStress: boolean
  position: number
}

function isAllowedOnset(cluster: string): boolean {
  return /^(?:pl|bl|cl|gl|fl|pr|br|tr|dr|cr|gr|fr|gü)$/u.test(cluster)
}

function vowelValue(char: string): string {
  return ({ á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' } as Record<string, string>)[char] ?? char
}

/**
 * Fallback for vocabulary not yet listed in the hand-authored reference.
 * It follows broad Spanish spelling-to-sound rules and the course's
 * Buenos Aires seseo /ʃ/ model. Irregular or dialect-sensitive forms
 * should remain explicit entries in ipaByWord.
 */
function transcribeUnknownSpanishWord(word: string): string {
  const chars = Array.from(word)
  const graphemes: PronunciationGrapheme[] = []

  for (let i = 0; i < chars.length;) {
    const current = chars[i]
    const next = chars[i + 1] ?? ''
    const afterNext = chars[i + 2] ?? ''

    if (current === 'h') {
      i += 1
      continue
    }
    if (current === 'c' && next === 'h') {
      graphemes.push({ source: 'ch', ipa: 'tʃ', vowel: false, weak: false, explicitStress: false, position: i })
      i += 2
      continue
    }
    if (current === 'l' && next === 'l') {
      graphemes.push({ source: 'll', ipa: 'ʃ', vowel: false, weak: false, explicitStress: false, position: i })
      i += 2
      continue
    }
    if (current === 'r' && next === 'r') {
      graphemes.push({ source: 'rr', ipa: 'r', vowel: false, weak: false, explicitStress: false, position: i })
      i += 2
      continue
    }
    if (current === 'q' && next === 'u' && 'eiéí'.includes(afterNext)) {
      graphemes.push({ source: 'q', ipa: 'k', vowel: false, weak: false, explicitStress: false, position: i })
      i += 2
      continue
    }
    if (current === 'g' && next === 'u' && 'eiéí'.includes(afterNext)) {
      graphemes.push({ source: 'g', ipa: 'g', vowel: false, weak: false, explicitStress: false, position: i })
      i += 2
      continue
    }
    if (current === 'g' && next === 'ü' && 'eiéí'.includes(afterNext)) {
      graphemes.push({ source: 'g', ipa: 'g', vowel: false, weak: false, explicitStress: false, position: i })
      graphemes.push({ source: 'ü', ipa: 'w', vowel: false, weak: false, explicitStress: false, position: i + 1 })
      i += 2
      continue
    }

    const accentedVowel = 'áéíóú'.includes(current)
    const baseVowel = vowelValue(current)
    if ('aeiou'.includes(baseVowel)) {
      graphemes.push({
        source: current,
        ipa: baseVowel,
        vowel: true,
        weak: baseVowel === 'i' || baseVowel === 'u',
        explicitStress: accentedVowel,
        position: i,
      })
      i += 1
      continue
    }

    let ipa = current
    if (current === 'c') ipa = 'eiéí'.includes(next) ? 's' : 'k'
    else if (current === 'z') ipa = 's'
    else if (current === 'g') ipa = 'eiéí'.includes(next) ? 'x' : 'g'
    else if (current === 'j') ipa = 'x'
    else if (current === 'ñ') ipa = 'ɲ'
    else if (current === 'v' || current === 'b') ipa = 'b'
    else if (current === 'y') {
      if (i === chars.length - 1) {
        graphemes.push({ source: current, ipa: 'i', vowel: true, weak: true, explicitStress: false, position: i })
        i += 1
        continue
      }
      ipa = 'ʃ'
    } else if (current === 'r') {
      const previous = chars[i - 1] ?? ''
      ipa = i === 0 || 'lns'.includes(previous) ? 'r' : 'ɾ'
    } else if (current === 'x') ipa = 'ks'
    else if (current === 'w') ipa = 'w'
    else if (current === 'ü') ipa = 'u'

    graphemes.push({ source: current, ipa, vowel: false, weak: false, explicitStress: false, position: i })
    i += 1
  }

  const nuclei: number[][] = []
  for (let i = 0; i < graphemes.length; i += 1) {
    const item = graphemes[i]
    if (!item.vowel) continue

    const previousNucleus = nuclei[nuclei.length - 1]
    const previousIndex = previousNucleus?.[previousNucleus.length - 1]
    const previous = previousIndex === undefined ? undefined : graphemes[previousIndex]
    const silentHGap = previous
      ? chars.slice(previous.position + 1, item.position).every(char => char === 'h')
      : false
    const adjacentVowels = previous && (item.position === previous.position + 1 || silentHGap)
    const weakAccent = (previous?.weak && previous.explicitStress) || (item.weak && item.explicitStress)
    const twoStrongVowels = previous && !previous.weak && !item.weak
    const canJoin = Boolean(adjacentVowels && !weakAccent && !twoStrongVowels)

    if (canJoin && previousNucleus && previousNucleus.length < 3) previousNucleus.push(i)
    else nuclei.push([i])
  }

  if (nuclei.length === 0) return graphemes.map(item => item.ipa).join('')

  const syllables = nuclei.map(() => ({ onset: '', nucleus: '', coda: '' }))
  const nucleusPhoneme = (index: number, nucleus: number[]): string => {
    const item = graphemes[index]
    if (nucleus.length > 1 && item.weak && index === nucleus[0] && index !== nucleus[nucleus.length - 1]) {
      return item.ipa === 'i' ? 'j' : 'w'
    }
    return item.ipa
  }

  syllables[0].onset = graphemes.slice(0, nuclei[0][0]).map(item => item.ipa).join('')

  for (let n = 0; n < nuclei.length; n += 1) {
    syllables[n].nucleus = nuclei[n].map(index => nucleusPhoneme(index, nuclei[n])).join('')
    if (n === nuclei.length - 1) continue

    const gapStart = nuclei[n][nuclei[n].length - 1] + 1
    const gapEnd = nuclei[n + 1][0]
    const consonants = graphemes.filter((_, index) => index >= gapStart && index < gapEnd)
    const cluster = consonants.map(item => item.source).join('')
    let onsetCount = 0

    if (consonants.length === 1) onsetCount = 1
    else if (consonants.length === 2) onsetCount = isAllowedOnset(cluster) ? 2 : 1
    else if (consonants.length >= 3) {
      const lastTwo = consonants.slice(-2).map(item => item.source).join('')
      onsetCount = isAllowedOnset(lastTwo) ? 2 : 1
    }

    const codaCount = consonants.length - onsetCount
    syllables[n].coda = consonants.slice(0, codaCount).map(item => item.ipa).join('')
    syllables[n + 1].onset = consonants.slice(codaCount).map(item => item.ipa).join('')
  }

  const lastNucleusEnd = nuclei[nuclei.length - 1][nuclei[nuclei.length - 1].length - 1]
  syllables[syllables.length - 1].coda = graphemes.slice(lastNucleusEnd + 1).map(item => item.ipa).join('')

  let stressedSyllable = -1
  const accentedIndex = graphemes.findIndex(item => item.explicitStress)
  if (accentedIndex >= 0) {
    stressedSyllable = nuclei.findIndex(nucleus => nucleus.includes(accentedIndex))
  } else if (syllables.length > 1) {
    const endsInVowelNOrS = /[aeiousnyáéíóú]$/u.test(word)
    stressedSyllable = endsInVowelNOrS ? syllables.length - 2 : syllables.length - 1
  }

  return syllables.map((syllable, index) =>
    (index === stressedSyllable ? 'ˈ' : '') + syllable.onset + syllable.nucleus + syllable.coda
  ).join('')
}

function cleanVocabularyToken(token: string): string {
  return token
    .replace(/^[¿¡"'“‘([{]+/u, '')
    .replace(/[?!.,;:…'"”’)\]}]+$/u, '')
}

/** Return IPA for a word, phrase, or slash-separated gender alternatives. */
type PhoneticWord = {
  ipa: string
  pauseAfter: boolean
}

const voicedStopApproximants: Record<string, string> = {
  b: 'β̞',
  d: 'ð̞',
  g: 'ɣ̞',
}

function isNasalSound(sound: string | null): boolean {
  return sound !== null && ['m', 'n', 'ɲ', 'ŋ', 'ɱ', 'ɳ'].includes(sound)
}

function nextSound(chars: string[], from: number): string | null {
  for (let index = from + 1; index < chars.length; index += 1) {
    const char = chars[index]
    if (char === '‖') return null
    if (char === ' ' || char === '.' || char === 'ˈ' || char === 'ˌ') continue
    return char
  }
  return null
}

/**
 * Convert phoneme-level /b d g/ and adjacent nasals into their predictable
 * surface realizations. Word spaces remain transparent; prosodic breaks do not.
 */
function renderPhoneticIPA(words: PhoneticWord[]): string {
  const chars: string[] = []
  words.forEach((word, index) => {
    if (index > 0) chars.push(' ')
    chars.push(...Array.from(word.ipa))
    if (word.pauseAfter && index < words.length - 1) chars.push('‖')
  })

  const rendered: string[] = []
  let previousSound: string | null = null

  for (let index = 0; index < chars.length; index += 1) {
    const char = chars[index]

    if (char === '‖') {
      previousSound = null
      continue
    }
    if (char === ' ' || char === '.' || char === 'ˈ' || char === 'ˌ') {
      rendered.push(char)
      continue
    }

    const followingSound = nextSound(chars, index)

    // Spanish nasals normally share the place of articulation of a following
    // homorganic voiced stop, including across an unbroken word boundary.
    if (isNasalSound(char) && followingSound && ['b', 'd', 'g'].includes(followingSound)) {
      const assimilatedNasal = followingSound === 'b'
        ? 'm'
        : followingSound === 'd'
          ? 'n̪'
          : 'ŋ'
      rendered.push(assimilatedNasal)
      previousSound = followingSound === 'b' ? 'm' : followingSound === 'd' ? 'n' : 'ŋ'
      continue
    }

    if (char === 'b' || char === 'd' || char === 'g') {
      const isStop = previousSound === null
        || isNasalSound(previousSound)
        || (char === 'd' && previousSound === 'l')
      const realization = isStop
        ? (char === 'd' ? 'd̪' : char)
        : voicedStopApproximants[char]
      rendered.push(realization)
      previousSound = char
      continue
    }

    rendered.push(char)
    previousSound = char
  }

  return '[' + rendered.join('') + ']'
}

/** Return contextual phonetic IPA for a word, phrase, or slash-separated alternatives. */
export function ipaForSpanish(value: string): string | null {
  const alternatives = value.split(/\\s*\\/\\s*/u).map((part) => part.trim()).filter(Boolean)
  if (alternatives.length === 0) return null

  const transcriptions: string[] = []
  for (const alternative of alternatives) {
    const rawWords = alternative.toLocaleLowerCase('es-AR').split(/\\s+/u).filter(Boolean)
    const words: PhoneticWord[] = []

    for (const rawWord of rawWords) {
      const word = cleanVocabularyToken(rawWord)
      if (!word || word === '+' || word === '→') continue
      const transcription = ipaByWord[word] ?? transcribeUnknownSpanishWord(word)
      if (!transcription) return null
      words.push({
        ipa: transcription,
        pauseAfter: /[,;:.!?][)\\]}»"']*$/u.test(rawWord),
      })
    }

    if (words.length === 0) return null
    transcriptions.push(renderPhoneticIPA(words))
  }

  return transcriptions.join(' · ')
}
