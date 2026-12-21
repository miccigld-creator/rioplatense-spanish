import type { Exercise, Lesson, LessonObjective } from './data'

export type HighlightPart = {
  text: string
  highlighted: boolean
}

function cleanTerm(value: string) {
  return value.replace(/\[\[([^\]]+)\]\]/g, '$1').trim()
}

function addTerm(terms: Set<string>, value: string) {
  const term = cleanTerm(value)
  if (term.length > 1) terms.add(term)
}

function pluralize(term: string) {
  if (/z$/iu.test(term)) return term.slice(0, -1) + 'ces'
  if (/[aeiouáéíóú]$/iu.test(term)) return term + 's'
  return term + 'es'
}

function collectExplicitTerms(value: unknown, terms: Set<string>) {
  if (typeof value === 'string') {
    for (const match of value.matchAll(/\[\[([^\]]+)\]\]/gu)) {
      const markedTerm = match[1]
      if (!markedTerm) continue
      const term = cleanTerm(markedTerm)
      // English cue words such as "I" and instructional "you" are not
      // Spanish target vocabulary and must not be highlighted automatically.
      if (!/^(?:i|you)$/iu.test(term)) addTerm(terms, term)
    }
    return
  }

  if (Array.isArray(value)) {
    value.forEach((item) => collectExplicitTerms(item, terms))
    return
  }

  if (value && typeof value === 'object') {
    Object.values(value).forEach((item) => collectExplicitTerms(item, terms))
  }
}

/**
 * Collects the Spanish terms taught by a lesson.
 * Vocabulary entries supply lexical items; conjugation table forms supply
 * grammar targets. Explicit [[term]] markup adds other targets to the set.
 */
export function getLessonTargetTerms(lesson: Lesson): string[] {
  const terms = new Set<string>()
  const lessonText = JSON.stringify(lesson) ?? ''
  collectExplicitTerms(lesson, terms)

  for (const row of lesson.table ?? []) {
    for (const form of row.form.split(/\s*\/\s*/u)) addTerm(terms, form)
  }

  for (const item of lesson.vocabulary) {
    for (const variant of item.spanish.split(/\s*\/\s*/u)) {
      addTerm(terms, variant)

      const bare = variant.replace(/^(?:el|la|los|las|un|una|unos|unas)\s+/iu, '')
      if (bare !== variant) addTerm(terms, bare)

      // Include regular plural forms only when that form is actually used
      // somewhere in this lesson. This avoids treating unrelated words such
      // as "bienes" or artificial verb plurals as vocabulary targets.
      if (/^\p{L}+$/u.test(bare) && !/^(?:el|la|los|las|un|una|unos|unas)$/iu.test(bare)) {
        const plural = pluralize(bare)
        if (containsWholeTerm(lessonText, plural)) addTerm(terms, plural)
      }
    }
  }

  // SER, ESTAR, IR and TENER are themselves lesson targets.
  if (/^\p{Lu}+$/u.test(lesson.title)) addTerm(terms, lesson.title)

  return [...terms].sort((a, b) => b.length - a.length)
}

/**
 * Spanish answer strings contain no English instructional copy, so a one-letter
 * vocabulary item such as "a" can be matched safely in answer choices/results.
 */
export function getLessonAnswerTargetTerms(lesson: Lesson): string[] {
  const terms = getLessonTargetTerms(lesson)
  for (const item of lesson.vocabulary) {
    for (const variant of item.spanish.split(/\s*\/\s*/u)) {
      const term = variant.trim()
      if (/^\p{L}$/u.test(term) && !terms.includes(term)) terms.push(term)
    }
  }
  return terms.sort((a, b) => b.length - a.length)
}


function termsUsedInCopy(copy: string, availableTerms: string[]) {
  return availableTerms
    .filter((term) => containsWholeTerm(copy, term))
    .sort((a, b) => b.length - a.length)
}

/**
 * Return only lesson targets used by the active objective. This prevents a
 * vocabulary item from being highlighted across unrelated explanations or
 * examples merely because it appears elsewhere in the same lesson.
 */
export function getObjectiveTargetTerms(lesson: Lesson, objective: LessonObjective): string[] {
  const parts = [
    objective.title,
    objective.scenario ?? '',
    ...objective.explanation,
    ...(objective.examples ?? []).flatMap((example) => [example.spanish, example.english]),
    ...(objective.tableRows ?? []).flatMap((index) => {
      const row = lesson.table?.[index]
      return row ? [row.person, row.form] : []
    }),
  ]
  return termsUsedInCopy(parts.join(' '), getLessonTargetTerms(lesson))
}

/**
 * Return only lesson targets used by the active exercise, including revealed
 * clues. Recognition choices stay unmarked in the UI by design.
 */
export function getExerciseTargetTerms(
  lesson: Lesson,
  exercise: Exercise,
  additionalCopy: string[] = [],
): string[] {
  const parts = [
    exercise.prompt,
    exercise.explanation,
    ...(exercise.choices ?? []),
    ...(exercise.wordBank ?? []),
    ...additionalCopy,
  ]
  return termsUsedInCopy(parts.join(' '), getLessonTargetTerms(lesson))
}

/**
 * Answer displays contain Spanish only, so single-letter Spanish targets
 * (for example "a") can be safely highlighted when they occur in an answer.
 */
export function getExerciseAnswerTargetTerms(lesson: Lesson, exercise: Exercise): string[] {
  return termsUsedInCopy(exercise.answers.join(' '), getLessonAnswerTargetTerms(lesson))
}

function escapeRegExp(value: string) {
  let output = ''
  for (const character of value) {
    if ('\\^$.*+?()[]{}|'.includes(character)) output += '\\'
    output += character
  }
  return output
}

function containsWholeTerm(copy: string, term: string) {
  const matcherSource = '(?<![\\p{L}\\p{N}_])' + escapeRegExp(term) + '(?![\\p{L}\\p{N}_])'
  return new RegExp(matcherSource, 'iu').test(copy)
}

/**
 * Splits lesson copy into plain text and terms to highlight.
 * Explicit [[term]] annotations take precedence and also support single-letter
 * targets such as the Spanish destination preposition "a".
 */
export function splitLessonCopy(copy: string, targetTerms: readonly string[] = []): HighlightPart[] {
  const terms = [...new Set(targetTerms.filter((term) => term.trim().length > 0))]
  const targetSet = new Set(terms.map((term) => term.toLowerCase()))
  const matcherSource = '(?<![\\p{L}\\p{N}_])(' + terms.map(escapeRegExp).join('|') + ')(?![\\p{L}\\p{N}_])'
  const matcher = terms.length ? new RegExp(matcherSource, 'giu') : null

  const output: HighlightPart[] = []

  for (const part of copy.split(/(\[\[[^\]]+\]\])/gu)) {
    const explicit = /^\[\[([^\]]+)\]\]$/u.exec(part)
    if (explicit) {
      output.push({ text: explicit[1], highlighted: true })
      continue
    }

    if (!matcher) {
      if (part) output.push({ text: part, highlighted: false })
      continue
    }

    for (const fragment of part.split(matcher)) {
      if (!fragment) continue
      output.push({
        text: fragment,
        highlighted: targetSet.has(fragment.toLowerCase()),
      })
    }
  }

  return output
}
