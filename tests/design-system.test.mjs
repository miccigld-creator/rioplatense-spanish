import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const tokens = readFileSync(new URL('../src/design-tokens.css', import.meta.url), 'utf8')
const entrypoint = readFileSync(new URL('../src/main.tsx', import.meta.url), 'utf8')
const appSource = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8')
const styles = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8')
const highlighting = readFileSync(new URL('../src/lesson-highlighting.ts', import.meta.url), 'utf8')

function luminance(hex) {
  const channels = hex.match(/[a-f\d]{2}/gi).map((channel) => parseInt(channel, 16) / 255)
  const [r, g, b] = channels.map((channel) => (
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  ))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrastRatio(foreground, background) {
  const a = luminance(foreground)
  const b = luminance(background)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

function token(name) {
  const match = tokens.match(new RegExp(name + ':\\s*(#[0-9a-f]{6})', 'i'))
  assert.ok(match, 'Missing design token ' + name)
  return match[1]
}

test('design system defines semantic color, typography, spacing, shape, and motion tokens', () => {
  for (const name of [
    '--ds-canvas',
    '--ds-surface-1',
    '--ds-text-primary',
    '--ds-text-body',
    '--ds-border',
    '--ds-accent',
    '--ds-success',
    '--ds-danger',
    '--ds-font-sans',
    '--ds-text-base',
    '--ds-space-4',
    '--ds-radius-lg',
    '--ds-shadow-card',
    '--ds-motion-normal',
    '--ds-sidebar-width',
  ]) {
    assert.match(tokens, new RegExp(name + ':'))
  }
})

test('design tokens load after the legacy component stylesheet', () => {
  const stylesIndex = entrypoint.indexOf("import './styles.css'")
  const tokensIndex = entrypoint.indexOf("import './design-tokens.css'")
  assert.ok(stylesIndex >= 0, 'styles.css must load')
  assert.ok(tokensIndex > stylesIndex, 'design tokens must load after component styles')
})

test('primary button foreground/background meets WCAG AA normal-text contrast', () => {
  const foreground = token('--ds-neutral-50')
  const background = token('--ds-blue-600')
  assert.ok(contrastRatio(foreground, background) >= 4.5)
})

test('design system keeps responsive and reduced-motion rules local and offline-safe', () => {
  assert.match(tokens, /@media \(max-width: 760px\)/)
  assert.match(tokens, /@media \(max-width: 640px\)/)
  assert.match(tokens, /prefers-reduced-motion: reduce/)
  assert.doesNotMatch(tokens, /https?:\/\//i, 'the core visual system must not fetch external assets')
})

test('secondary vocabulary cards and lesson counters use semantic surfaces', () => {
  assert.match(tokens, /\.vocab-card,\s*\n\.vocab-sage,\s*\n\.vocab-clay,\s*\n\.vocab-gold,\s*\n\.vocab-blue\s*\{[\s\S]*?background: var\(--ds-surface-2\)/)
  assert.match(tokens, /\.lesson-stage-heading > strong\s*\{[\s\S]*?background: var\(--ds-surface-3\)/)
})

test('personal pronoun table displays the Spanish target before the English meaning', () => {
  const branchStart = appSource.indexOf("lesson.title === 'Personal pronouns' ?")
  const branchEnd = appSource.indexOf(': (', branchStart)
  assert.ok(branchStart >= 0, 'pronoun-specific table branch must exist')
  const branch = appSource.slice(branchStart, branchEnd)
  assert.ok(
    /renderLessonCopy\(row\.form, lesson(?:, [^)]+)?\)/.test(branch) &&
      /renderLessonCopy\(row\.person, lesson(?:, [^)]+)?\)/.test(branch) &&
      branch.indexOf('row.form') < branch.indexOf('row.person'),
    'the Spanish pronoun form must appear before its English meaning',
  )
})

test('lesson highlighting is driven by lesson vocabulary and conjugation targets', () => {
  assert.match(appSource, /splitCopyWithTranslations/)
  assert.match(appSource, /getLessonTargetTerms/)
  assert.match(appSource, /getLessonAnswerTargetTerms/)
  assert.match(highlighting, /item\.spanish/)
  assert.match(highlighting, /row\.form/)
  assert.match(highlighting, /p\{L\}/)
  assert.match(highlighting, /p\{N\}/)
  assert.doesNotMatch(appSource, /yo\|vos\|tú\|él\|ella/, 'highlighting must not depend on a hardcoded pronoun list')
  assert.match(appSource, /\{choice\}/)
  assert.doesNotMatch(appSource, /renderSpanishAnswer\(choice, lesson\)/)
  assert.match(appSource, /renderSpanishAnswer\(mistake\.expected, mistakeLesson\)/)
  assert.match(appSource, /renderLessonCopy\(feedback\.explanation, itemLesson\)/)
  assert.match(appSource, /lesson-term-chip/)
})


test('Rioplatense IPA is displayed in conjugation tables, examples and vocabulary cards without removing English glosses', () => {
  assert.ok(appSource.includes("import { ipaForSpanish } from './ipa.ts'"))
  assert.ok(appSource.includes('function renderPronunciation(copy: string)'))
  assert.ok(appSource.includes('renderPronunciation(row.form)'))
  assert.ok(appSource.includes('renderPronunciation(row.person)'))
  assert.ok(appSource.includes('renderPronunciation(example.spanish)'))
  assert.ok(appSource.includes('renderPronunciation(currentWord.spanish)'))
  assert.ok(appSource.includes('<span className="word-card-english">{renderLessonCopy(currentWord.english)}</span>'))
  assert.ok(styles.includes('.pronunciation-ipa {'))
})
