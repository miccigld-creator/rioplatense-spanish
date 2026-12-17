/** Normalize an answer for beginner-level exact matching.
 * Accents and punctuation are ignored, but word order and vocabulary remain strict.
 */
export function normalizeAnswer(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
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
