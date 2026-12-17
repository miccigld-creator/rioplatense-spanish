# Design system

## Source of truth

- src/design-tokens.css defines the semantic visual system.
- src/styles.css retains structural layout and interaction-specific component rules.
- src/main.tsx imports styles.css first and design-tokens.css second. The token layer therefore supplies the final theme values.

Do not add a new component color, font family, spacing value, radius, or shadow directly in a component rule. Add or reuse a semantic token instead.

## Token contract

### Color

Use semantic roles, not palette indexes, in component styling.

- Surfaces: --ds-canvas, --ds-sidebar, --ds-surface-1, --ds-surface-2, --ds-surface-3, --ds-surface-hover.
- Text: --ds-text-primary, --ds-text-body, --ds-text-secondary, --ds-text-muted, --ds-text-subtle.
- Borders: --ds-border-subtle, --ds-border, --ds-border-strong.
- Interaction: --ds-accent, --ds-accent-hover, --ds-accent-soft, --ds-accent-border, --ds-focus.
- States: --ds-success, --ds-success-soft, --ds-success-border; equivalent warning and danger groups.

Palette tokens are changed centrally. Components should normally use semantic variables rather than direct references to neutral or blue scale values.

### Typography

Use --ds-font-sans and the type scale from --ds-text-xs through --ds-text-4xl. Use the named weight, line-height, and tracking tokens. Keep local system fallbacks so the interface works offline.

Use a clear hierarchy:
1. Page title.
2. Lesson or exercise title.
3. Objective heading.
4. Reading copy and examples.
5. Compact labels and metadata.

Do not make ordinary body text bold or uppercase for visual variety. Emphasis should identify actual hierarchy or a term being taught.

### Spacing, shape, depth, motion

- Use the 4px-based --ds-space-* scale.
- Use --ds-radius-* for cards, controls, and chips.
- Use --ds-shadow-card and --ds-shadow-raised for elevation.
- Use --ds-motion-fast and --ds-motion-normal for interaction timing.
- Keep focus indicators visible and honor prefers-reduced-motion.

### Layout

Use the named dimensions for sidebar, content, lesson, reading, and card padding. Desktop content should not expand indefinitely. Explanations should keep a readable line length even when the overall lesson canvas is wider.

## Component rules

- Navigation: one active state, one hover state, clear completion state.
- Cards: use surface and border tokens; avoid decorative nested cards.
- Primary action: one obvious primary button per task.
- Secondary action: visually quieter than the primary action.
- Form controls: readable input surface, clear focus, sufficient touch size.
- Feedback: success and incorrect states must remain distinguishable without relying on color alone.
- Progress: use shared track and fill tokens.
- Vocabulary: preserve the sequential flip-card interaction and keyboard behavior.
- Responsive layouts: stack content and actions at narrow widths without hiding essential prompts or answers.

## Pronoun table hierarchy

The personal-pronoun mapping table places the Spanish target **PRONOUN** first and the English **MEANING** second. Highlight the target term in both columns, but leave qualifiers and descriptions (for example, “informal, singular”) as ordinary text.

## Curriculum term chips

The active lesson supplies the target-term set. The renderer collects Spanish terms from that lesson's vocabulary deck and conjugation table, plus explicitly marked Spanish targets. It highlights matching whole words and phrases across the lesson's explanations, examples, exercises, choices, expected answers, and feedback. Accented characters use Unicode-aware word boundaries.

Use explicit markers when a term cannot be inferred from the vocabulary deck or table:
- [[I]] and [[you]] for English cue words where those exact mappings are being taught.
- [[a]] for the single-letter Spanish destination preposition in mixed English teaching copy; it must not be inferred globally because English uses the same character as an article. Spanish-only answer displays can safely highlight single-letter entries that appear in the vocabulary deck.
- Other Spanish targets introduced outside the vocabulary deck or table.

Do not mark ordinary instructional language. For example, in “Use yo when you speak about yourself,” only yo is a term; you remains ordinary copy.

Do not insert markers into answers or choices. Those values participate in deterministic answer checking. The renderer derives lesson targets separately and adds chips without modifying the authored strings.

For explanation copy:
- One paragraph should teach one idea.
- Use a second paragraph when the learner needs a separate contrast or exception.
- Keep line breaks at sentence/idea boundaries, not arbitrary visual positions.
- Do not duplicate a table row in an examples section.
- Examples should show natural, useful sentences that add information beyond the table.

## Validation

Automated checks cover:
- Presence of semantic token groups.
- Token stylesheet import order.
- Primary-action foreground/background contrast.
- Responsive breakpoints and reduced-motion support.
- Explicit term markup in visible curriculum data.
- Plain recognition choices and accepted answers for deterministic matching.

Manual browser checks are still required at desktop, tablet, and mobile widths. Automated token tests do not prove every rendered component has correct contrast or spacing.
