import type { Lesson } from './data'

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
      const term = cleanTerm(match[1])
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
 * grammar targets. Explicit [[term]] markup remains available for other cases.
 */
export function getLessonTargetTerms(lesson: Lesson): string[] {
  const terms = new Set<string>()
  collectExplicitTerms(lesson, terms)

  for (const row of lesson.table ?? []) {
    for (const form of row.form.split(/\s*\/\s*/u)) addTerm(terms, form)
  }

  for (const item of lesson.vocabulary) {
    for (const variant of item.spanish.split(/\s*\/\s*/u)) {
      addTerm(terms, variant)

      const bare = variant.replace(/^(?:el|la|los|las|un|una|unos|unas)\s+/iu, '')
      if (bare !== variant) addTerm(terms, bare)

      // Generate the regular singular/plural counterpart for one-word
      // vocabulary items, while avoiding articles and multiword phrases.
      if (/^\p{L}+$/u.test(bare) && !/^(?:el|la|los|las|un|una|unos|unas)$/iu.test(bare)) {
        addTerm(terms, pluralize(bare))
      }
    }
  }

  // SER, ESTAR, IR and TENER are themselves lesson targets.
  if (/^\p{Lu}+$/u.test(lesson.title)) addTerm(terms, lesson.title)

  return [...terms].sort((a, b) => b.length - a.length)
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Splits lesson copy into plain text and terms to highlight.
 * Explicit [[term]] annotations take precedence and also support single-letter
 * targets such as the Spanish destination preposition "a".
 */
export function splitLessonCopy(copy: string, targetTerms: readonly string[] = []): HighlightPart[] {
  const terms = [...new Set(targetTerms.filter((term) => term.trim().length > 1))]
  const targetSet = new Set(terms.map((term) => term.toLowerCase()))
  const matcher = terms.length
    ? new RegExp(`(?<![\\p{L}\\p{N}_])(${terms.map(escapeRegExp).join('|')})(?![\\p{L}\\p{N}_])`, 'giu')
    : null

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
