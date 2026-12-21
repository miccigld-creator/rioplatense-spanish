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
  'l01-test-01': [{ level: 1, kind: 'context', text: 'The person being described is a woman.' }, { level: 2, kind: 'rule', text: 'Choose the Spanish person word that means “she”.' }],
  'l01-test-02': [{ level: 1, kind: 'context', text: 'You are speaking respectfully to one person.' }, { level: 2, kind: 'rule', text: 'Use the Spanish person word for formal or respectful “you”, not the everyday informal word.' }],
  'l01-test-03': [{ level: 1, kind: 'context', text: 'You are included in the group you are describing.' }, { level: 2, kind: 'rule', text: 'Use the word meaning “we” for a mixed-gender group.' }],
  'l02-test-01': [{ level: 1, kind: 'context', text: 'You are introducing more than one friend.' }, { level: 2, kind: 'rule', text: 'Use the form of SER for a group, and make the word for friends refer to more than one person.' }],
  'l02-test-02': [{ level: 1, kind: 'context', text: 'You are talking about yourself and other people.' }, { level: 2, kind: 'rule', text: 'The matching SER form for “we” ends in -mos.' }],
  'l02-test-03': [{ level: 1, kind: 'structure', text: 'The sentence is about a group of artists.' }, { level: 2, kind: 'rule', text: 'Use the SER form for “they”. The word artistas is used for a group of women or a mixed group.' }],
  'l03-test-01': [{ level: 1, kind: 'context', text: 'The sentence says where you are, not who you are or what your job is.' }, { level: 2, kind: 'rule', text: 'Use ESTAR with the form for “I”.' }],
  'l03-test-02': [{ level: 1, kind: 'context', text: 'You are speaking to several people.' }, { level: 2, kind: 'rule', text: 'Use the same ESTAR form used for “they”; keep the written accent.' }],
  'l03-test-03': [{ level: 1, kind: 'structure', text: 'You are speaking about yourself and other people.' }, { level: 2, kind: 'rule', text: 'Use the ESTAR form meaning “we”, followed by en casa.' }],
  'l04-test-01': [{ level: 1, kind: 'context', text: 'The phrase puts the short word a directly before el.' }, { level: 2, kind: 'rule', text: 'Spanish joins a + el into one word: al.' }],
  'l04-test-02': [{ level: 1, kind: 'context', text: 'Ustedes means you are speaking to a group.' }, { level: 2, kind: 'rule', text: 'Use the same IR form used when talking about “they”.' }],
  'l04-test-03': [{ level: 1, kind: 'structure', text: 'You are included in the group going home.' }, { level: 2, kind: 'rule', text: 'Use the IR form meaning “we”; the usual phrase for going home is a casa.' }],
  'l05-test-01': [{ level: 1, kind: 'context', text: 'Spanish says that a person “has hunger” rather than using the verb for “to be”.' }, { level: 2, kind: 'rule', text: 'The question speaks to one person informally, so use the Buenos Aires vos form of TENER.' }],
  'l05-test-02': [{ level: 1, kind: 'context', text: 'You are talking about yourself.' }, { level: 2, kind: 'rule', text: 'TENER has a special “I have” form that ends in -go.' }],
  'l05-test-03': [{ level: 1, kind: 'structure', text: 'The sentence combines a job and a place where the person is.' }, { level: 2, kind: 'rule', text: 'Use SER for the job and ESTAR for the location. The job word can change for the speaker.' }],
  'l05-test-04': [{ level: 1, kind: 'structure', text: 'The sentence says where someone is going and how they feel.' }, { level: 2, kind: 'rule', text: 'Use IR for going home and the Buenos Aires vos form of TENER for thirst.' }],
  'l05-test-05': [{ level: 1, kind: 'structure', text: 'The sentence says who the group is and what the group has.' }, { level: 2, kind: 'rule', text: 'Use SER for identity and TENER for possession. Both verb forms must match “we”.' }],
  'l06-test-01': [{ level: 1, kind: 'context', text: 'You are naming one city.' }, { level: 2, kind: 'rule', text: 'Ciudad uses the feminine form of “the”.' }],
  'l06-test-02': [{ level: 1, kind: 'rule', text: 'Estación ends in a consonant.' }, { level: 2, kind: 'structure', text: 'Add -es to make the word mean more than one, and use the matching feminine “the”.' }],
  'l06-test-03': [{ level: 1, kind: 'rule', text: 'Look at the last letter of the word.' }, { level: 2, kind: 'structure', text: 'For a word ending in z, change z to c before adding -es. Keep the masculine plural “the”.' }],
  'l06-test-04': [{ level: 1, kind: 'context', text: 'The map label names one specific city.' }, { level: 2, kind: 'rule', text: 'Use the feminine form of “the” before ciudad.' }],
  'l06-test-05': [{ level: 1, kind: 'context', text: 'Agua uses el before it in the singular, but the word itself belongs to the feminine group.' }, { level: 2, kind: 'rule', text: 'In the plural, use the feminine plural article before aguas.' }],
  'l07-test-01': [{ level: 1, kind: 'context', text: 'Ciudad is one feminine word.' }, { level: 2, kind: 'rule', text: 'Grande keeps the same form for a man’s or woman’s object. Keep it singular.' }],
  'l07-test-02': [{ level: 1, kind: 'rule', text: 'The describing word ends in a vowel.' }, { level: 2, kind: 'structure', text: 'Add -s to describe more than one thing.' }],
  'l07-test-03': [{ level: 1, kind: 'context', text: 'You are describing more than one table.' }, { level: 2, kind: 'rule', text: 'Use the feminine plural form of the describing word too.' }],
  'l07-test-04': [{ level: 1, kind: 'context', text: 'Agua is still a feminine word, even though el appears before it in the singular.' }, { level: 2, kind: 'rule', text: 'Choose a feminine describing word; it matches agua, not the visible form el.' }],
  'l08-test-01': [{ level: 1, kind: 'rule', text: 'To make a basic sentence negative, put no directly before the verb.' }, { level: 2, kind: 'structure', text: 'Choose the option where no comes immediately before the action or state word.' }],
  'l08-test-02': [{ level: 1, kind: 'context', text: 'You are asking for a reason.' }, { level: 2, kind: 'rule', text: 'Use the two-word question “why”; the second word carries a written accent.' }],
  'l08-test-03': [{ level: 1, kind: 'context', text: 'You are asking what someone has.' }, { level: 2, kind: 'structure', text: 'Use the question word for “what” and the Buenos Aires informal form of TENER.' }],
  'l09-test-01': [{ level: 1, kind: 'context', text: 'You are speaking to one person as vos.' }, { level: 2, kind: 'rule', text: 'Regular -AR actions use the Buenos Aires vos ending -ás.' }],
  'l09-test-02': [{ level: 1, kind: 'context', text: 'You are speaking about yourself and other people.' }, { level: 2, kind: 'rule', text: 'Regular -AR actions use -amos when you mean “we”.' }],
  'l09-test-03': [{ level: 1, kind: 'structure', text: 'The question is addressed to one informal person.' }, { level: 2, kind: 'rule', text: 'Trabajar follows the regular -AR pattern. Use the local vos ending, then add the place and time.' }],
  'l10-test-01': [{ level: 1, kind: 'context', text: 'Both sentences speak about “we”.' }, { level: 2, kind: 'rule', text: 'The “we” form of regular -ER ends in -emos; the “we” form of regular -IR ends in -imos.' }],
  'l10-test-02': [{ level: 1, kind: 'context', text: 'Beber is a regular -ER action.' }, { level: 2, kind: 'rule', text: 'Remove -er and add the ending used for “we”.' }],
  'l10-test-03': [{ level: 1, kind: 'context', text: 'The question asks where someone lives.' }, { level: 2, kind: 'structure', text: 'Use dónde and the Buenos Aires vos form of a regular -IR action.' }],
  'l11-test-01': [{ level: 1, kind: 'structure', text: 'The sentence says what a group wants to do.' }, { level: 2, kind: 'rule', text: 'Use the “we want” form of QUERER. Keep the next action in its base form, comer.' }],
  'l11-test-02': [{ level: 1, kind: 'context', text: 'You are talking about yourself.' }, { level: 2, kind: 'rule', text: 'PODER has a special “I can” form; it starts with pued- and ends in -o.' }],
  'l11-test-03': [{ level: 1, kind: 'context', text: 'You are saying what you do at home.' }, { level: 2, kind: 'rule', text: 'HACER has a special “I do / make” form. Dinner is named with la cena.' }],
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
    ? 'Look at who or what the sentence is about, then compare each option with the example from this lesson.'
    : mode === 'build'
      ? 'Choose the word or short phrase chunks from the bank and place them in the order used in Spanish.'
      : mode === 'recall'
        ? 'Think of the word or short phrase from this lesson, then write it from memory.'
        : 'Decide who is speaking, what they need to say, and which action, place or description belongs in the message.'
  return [{ level: 1, kind: 'structure', text, source: 'mode-scaffold' }]
}

export function getAuthoredTestClueKeys() {
  const inlineAuthoredKeys = lessons.flatMap((lesson) =>
    lesson.testExercises.filter((exercise) => (exercise.clues?.length ?? 0) >= 2).map((exercise) => exercise.id),
  )
  return [...new Set([...Object.keys(authoredTestClues), ...inlineAuthoredKeys])]
}
