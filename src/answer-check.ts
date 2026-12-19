/** Normalize an answer for beginner-level exact matching.
 * Case, punctuation and spacing are normalized; Spanish accent marks remain significant.
 */
export function normalizeAnswer(value: string): string {
  return value
    .normalize('NFC')
    .toLowerCase()
    .replace(/[¿?¡!.,;:]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function checkAnswer(value: string, acceptedAnswers: readonly string[]): boolean {
  const normalized = normalizeAnswer(value)
  return normalized.length > 0 && acceptedAnswers.some(
    (candidate) => normalizeAnswer(candidate) === normalized,
  )
}

/** Vocabulary labels may show gender or article variants separated by a slash. */
export function checkVocabularyAnswer(value: string, vocabularyLabel: string): boolean {
  const acceptedVariants = vocabularyLabel.split(/\s*\/\s*/).filter(Boolean)
  return checkAnswer(value, acceptedVariants)
}
