import type { Exercise } from './data'
import { lessons } from './data.ts'

export type ExercisePhase = 'practice' | 'test'
export type ExerciseClue = {
  level: number
  kind: 'context' | 'rule' | 'structure'
  text: string
  source: 'authored' | 'existing-hint' | 'mode-scaffold'
}

const authoredTestClues: Record<string, Omit<ExerciseClue, 'source'>[]> = {
  'l01-test-01': [{ level: 1, kind: 'context', text: 'First identify the gender of the person being described.' }, { level: 2, kind: 'rule', text: 'The prompt needs the feminine singular third-person subject pronoun.' }],
  'l01-test-02': [{ level: 1, kind: 'context', text: 'The prompt specifies respectful or formal address to one person.' }, { level: 2, kind: 'rule', text: 'Recall the singular pronoun used with formal address, not the everyday informal form.' }],
  'l01-test-03': [{ level: 1, kind: 'context', text: 'You are part of the group you are describing.' }, { level: 2, kind: 'rule', text: 'For a mixed-gender group, use the masculine or mixed first-person plural pronoun.' }],
  'l02-test-01': [{ level: 1, kind: 'context', text: 'Two friends are being introduced as a group.' }, { level: 2, kind: 'rule', text: 'Use the third-person plural form of SER; the noun phrase must also be plural.' }],
  'l02-test-02': [{ level: 1, kind: 'context', text: 'The requested subject is nosotros or nosotras.' }, { level: 2, kind: 'rule', text: 'The first-person plural form of SER is the form ending in -mos.' }],
  'l02-test-03': [{ level: 1, kind: 'structure', text: 'Start with the plural form of SER for ellos or ellas.' }, { level: 2, kind: 'rule', text: 'Artista has the same singular form for men and women; the verb must agree with the plural subject.' }],
  'l03-test-01': [{ level: 1, kind: 'context', text: 'The sentence tells where someone is, not what their identity or profession is.' }, { level: 2, kind: 'rule', text: 'Choose ESTAR, then use its first-person singular form.' }],
  'l03-test-02': [{ level: 1, kind: 'context', text: 'Ustedes is a plural subject.' }, { level: 2, kind: 'rule', text: 'Use the same ESTAR form as ellos and ellas; preserve its written accent.' }],
  'l03-test-03': [{ level: 1, kind: 'structure', text: 'The subject is nosotros or nosotras, so retrieve that ESTAR form.' }, { level: 2, kind: 'rule', text: 'The natural phrase for being at home is en casa.' }],
  'l04-test-01': [{ level: 1, kind: 'context', text: 'The phrase contains the preposition a followed immediately by a masculine singular article.' }, { level: 2, kind: 'rule', text: 'In this position, a + el contracts into one written word.' }],
  'l04-test-02': [{ level: 1, kind: 'context', text: 'Ustedes takes the same verb form as ellos and ellas.' }, { level: 2, kind: 'rule', text: 'Recall the irregular present-tense form of IR used with a plural third-person subject.' }],
  'l04-test-03': [{ level: 1, kind: 'structure', text: 'The speaker is included in the group, so use the nosotros or nosotras verb form.' }, { level: 2, kind: 'rule', text: 'The destination phrase for home is a casa.' }],
  'l05-test-01': [{ level: 1, kind: 'context', text: 'Spanish describes hunger with TENER rather than ESTAR or SER.' }, { level: 2, kind: 'rule', text: 'The prompt addresses one person informally, so retrieve the Buenos Aires vos form of TENER.' }],
  'l05-test-02': [{ level: 1, kind: 'context', text: 'The requested subject is yo.' }, { level: 2, kind: 'rule', text: 'TENER has an irregular first-person singular form ending in -go.' }],
  'l05-test-03': [{ level: 1, kind: 'structure', text: 'This sentence needs two different meanings: profession and physical location.' }, { level: 2, kind: 'rule', text: 'Use SER for the profession and ESTAR for the location; the profession noun can agree with the speaker.' }],
  'l05-test-04': [{ level: 1, kind: 'structure', text: 'Separate the movement to a destination from the expression of thirst.' }, { level: 2, kind: 'rule', text: 'Use IR for movement and the Buenos Aires vos form of TENER for thirst.' }],
  'l05-test-05': [{ level: 1, kind: 'structure', text: 'The sentence combines group identity with possession.' }, { level: 2, kind: 'rule', text: 'Use SER for identity and TENER for possession; both forms must agree with the group.' }],
  'l06-test-01': [{ level: 1, kind: 'context', text: 'Treat the noun as a vocabulary item whose gender must be learned with it.' }, { level: 2, kind: 'rule', text: 'Ciudad is feminine singular, so it takes the feminine singular definite article.' }],
  'l06-test-02': [{ level: 1, kind: 'rule', text: 'Estación ends in a consonant sound for plural formation.' }, { level: 2, kind: 'structure', text: 'Add -es to the noun and change the definite article to its feminine plural form.' }],
  'l06-test-03': [{ level: 1, kind: 'rule', text: 'Pay attention to the final letter of the noun.' }, { level: 2, kind: 'structure', text: 'Nouns ending in z change z to c before adding -es; keep the masculine plural article.' }],
  'l06-test-04': [{ level: 1, kind: 'context', text: 'The map label refers to one specific city.' }, { level: 2, kind: 'rule', text: 'Use the definite article that agrees with the feminine singular noun.' }],
  'l06-test-05': [{ level: 1, kind: 'context', text: 'Agua remains grammatically feminine even when singular el appears before it.' }, { level: 2, kind: 'rule', text: 'In the plural, the article shows the noun’s feminine gender.' }],
  'l07-test-01': [{ level: 1, kind: 'context', text: 'The noun is ciudad, which is feminine singular.' }, { level: 2, kind: 'rule', text: 'Grande has the same form for masculine and feminine nouns; keep it singular.' }],
  'l07-test-02': [{ level: 1, kind: 'rule', text: 'The adjective ends in a vowel.' }, { level: 2, kind: 'structure', text: 'For the regular plural, add -s without changing the adjective’s gender form.' }],
  'l07-test-03': [{ level: 1, kind: 'context', text: 'Mesas is feminine plural.' }, { level: 2, kind: 'rule', text: 'The adjective must be feminine plural as well.' }],
  'l07-test-04': [{ level: 1, kind: 'context', text: 'Agua is still feminine even though the singular article is el.' }, { level: 2, kind: 'rule', text: 'The adjective agrees with the noun’s gender, not the visible article form.' }],
  'l08-test-01': [{ level: 1, kind: 'rule', text: 'Spanish basic negation uses no directly before the conjugated verb.' }, { level: 2, kind: 'structure', text: 'Look for the option where no comes immediately before the verb, not after it.' }],
  'l08-test-02': [{ level: 1, kind: 'context', text: 'This asks for a reason.' }, { level: 2, kind: 'rule', text: 'The direct question expression for “why” has two words and an accent on the second word.' }],
  'l08-test-03': [{ level: 1, kind: 'context', text: 'The question asks for a thing or information.' }, { level: 2, kind: 'structure', text: 'Use the question word for “what” and the Buenos Aires informal singular form of TENER.' }],
  'l09-test-01': [{ level: 1, kind: 'context', text: 'The subject is vos and the verb is regular -AR.' }, { level: 2, kind: 'rule', text: 'The Buenos Aires present-tense vos ending for regular -AR verbs is -ás.' }],
  'l09-test-02': [{ level: 1, kind: 'context', text: 'The requested subject is nosotros or nosotras.' }, { level: 2, kind: 'rule', text: 'Regular -AR verbs use the first-person plural ending -amos.' }],
  'l09-test-03': [{ level: 1, kind: 'structure', text: 'Identify the informal singular subject before choosing the verb ending.' }, { level: 2, kind: 'rule', text: 'Trabajar is a regular -AR verb; use the Buenos Aires vos ending, then add the familiar place and time phrases.' }],
  'l10-test-01': [{ level: 1, kind: 'context', text: 'Both requested subjects are nosotros or nosotras.' }, { level: 2, kind: 'rule', text: 'Regular -ER uses -emos with nosotros; regular -IR uses -imos.' }],
  'l10-test-02': [{ level: 1, kind: 'context', text: 'Beber is a regular -ER verb.' }, { level: 2, kind: 'rule', text: 'Remove -er and add the first-person plural present-tense ending.' }],
  'l10-test-03': [{ level: 1, kind: 'context', text: 'The question asks about a place.' }, { level: 2, kind: 'structure', text: 'Use dónde and the Buenos Aires vos form of a regular -IR verb.' }],
  'l11-test-01': [{ level: 1, kind: 'structure', text: 'The sentence expresses a desire to perform a second action.' }, { level: 2, kind: 'rule', text: 'Use the first-person plural form of QUERER, then keep the second verb in the infinitive.' }],
  'l11-test-02': [{ level: 1, kind: 'context', text: 'The requested subject is yo.' }, { level: 2, kind: 'rule', text: 'PODER changes its stem in the yo form; the form ends in -o.' }],
  'l11-test-03': [{ level: 1, kind: 'context', text: 'The speaker is talking about an action they perform.' }, { level: 2, kind: 'rule', text: 'HACER has an irregular yo form; dinner is expressed with a feminine noun phrase.' }],
}

export function getExerciseClues(phase: ExercisePhase, exercise: Exercise): ExerciseClue[] {
  if (exercise.clues?.length) {
    return exercise.clues.map((clue) => ({ ...clue, source: 'authored' }))
  }
  const authored = authoredTestClues[exercise.id]
  if (authored) return authored.map((clue) => ({ ...clue, source: 'authored' }))
  if (phase === 'test') return []
  if (exercise.hint?.trim()) return [{ level: 1, kind: 'rule', text: exercise.hint, source: 'existing-hint' }]

  const mode = exercise.mode ?? 'apply'
  const text = mode === 'recognize'
    ? 'Identify the subject or noun in the prompt first, then compare each option with the rule from this lesson.'
    : mode === 'recall'
      ? 'Start with the person or grammatical pattern named in the prompt, then retrieve its matching form.'
      : 'Break the message into the person, action or state, and any destination or description before forming the sentence.'
  return [{ level: 1, kind: 'structure', text, source: 'mode-scaffold' }]
}

export function getAuthoredTestClueKeys() {
  const inlineAuthoredKeys = lessons.flatMap((lesson) =>
    lesson.testExercises.filter((exercise) => (exercise.clues?.length ?? 0) >= 2).map((exercise) => exercise.id),
  )
  return [...new Set([...Object.keys(authoredTestClues), ...inlineAuthoredKeys])]
}
