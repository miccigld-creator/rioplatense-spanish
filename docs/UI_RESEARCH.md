# UI research and design decisions

Reviewed: 2026-12-17

This document records reusable product patterns and the visual system used by this app. Competitor products are references, not pixel-copy specifications. Do not reuse their logos, mascots, illustrations, proprietary text, or exact visual assets.

## Product references

### Duolingo

- Keep lesson progress visible during an exercise.
- Put one primary task in focus rather than presenting several competing tasks.
- Use consistent typography, spacing, and hierarchy across navigation areas.
- Make the primary action obvious.

References:
- https://blog.duolingo.com/core-tabs-redesign/
- https://www.uilane.com/teardown/duolingo/

### Babbel

- Short, clearly scoped lessons with a visible goal.
- Gradual progression from explanation to examples and practice.
- Real-life dialogues and contextual phrases rather than isolated word lists.
- Fast, explicit feedback.

References:
- https://www.babbel.com/the-babbel-method
- https://www.babbel.com/mobile

### Busuu

- Separate grammar and vocabulary review so learners can return to a specific topic.
- Distinguish focused practice for one topic from personalized review across topics.
- Show mastery and progress rather than treating every topic as a flat list.
- Keep vocabulary review interactive.

References:
- https://help.busuu.com/hc/en-us/articles/12575469156242-How-can-I-review-my-grammar
- https://help.busuu.com/hc/en-us/articles/16941990776593-How-can-I-review-my-vocabulary
- https://www.busuu.com/en/it-works/courses

## Implemented visual system

The app uses a dark graphite interface with a restrained blue interaction accent. Green is reserved for successful completion, amber for caution, and muted red for incorrect states. The interface is intentionally low-noise: color communicates hierarchy or state rather than decorating unrelated content.

The source of truth for visual values is src/design-tokens.css. It is imported after src/styles.css, so semantic token values and component skins are applied consistently across every app screen.

### Core semantic palette

- Canvas: #0d1014.
- Sidebar: #11151a.
- Primary surface: #151a20.
- Raised surface: #1a2028 / #202833.
- Subtle and strong borders: #2b333d / #4a5868.
- Primary text: #f3f6f9.
- Body text: #c8d0d9.
- Secondary text: #a9b3bf.
- Muted text: #8995a3.
- Primary action: #426ea9; hover: #7199d5.
- Success, warning, and danger states each have their own foreground, surface, and border tokens.

### Token groups

src/design-tokens.css defines:

- Neutral, blue, and semantic state palettes.
- Semantic surface, text, border, accent, focus, and status aliases.
- Typography family, scale, line-height, weight, and tracking.
- A 4px-based spacing scale.
- Radius, shadow, and motion scales.
- Sidebar, content, lesson, reading, and control dimensions.
- Responsive adjustments and reduced-motion behavior.

Use semantic tokens in component styles. Do not introduce one-off hex colors, arbitrary spacing values, or component-specific font stacks for new work. If a new state or surface is needed, add a named token and use it consistently.

### Typography and content hierarchy

- Use the local system font stack. Do not add a remote font dependency to the offline-first shell.
- Reserve the largest type for page and exercise titles.
- Keep objective headings clearly subordinate to lesson titles.
- Use 16–18px body copy with a readable line height and a constrained reading width.
- Use uppercase labels sparingly for metadata, progress, and stage identifiers; never use them as a substitute for a useful heading.
- Split teaching explanations at changes of idea. Do not create one long paragraph where two short paragraphs teach separate rules.
- A table should carry the mapping information. Examples should add a new context or sentence; do not repeat a table row under a second heading merely to fill space.

### Inline teaching-term chips

Curriculum text uses explicit [[term]] annotations. The renderer turns only those marked spans into rounded rectangular chips in teaching copy and feedback. Recognition choices remain plain text for quick comparison.

Examples:
- [[yo]] and [[I]] when teaching their mapping.
- [[vos]] and [[you]] when teaching informal singular address.
- [[tú]] when contrasting the local form with a form learners may encounter elsewhere.

Do not highlight ordinary instructional words such as “you” in “Use yo when you speak about yourself.” Do not run automatic word-matching over prose. Exercise answers and recognition choices remain unmarked in the curriculum data so deterministic answer checking receives the exact authored strings. Spanish answers are styled at render time without changing their values.

### Layout and component rules

- Desktop uses a fixed navigation rail and a wider centered content canvas.
- Lesson content has a maximum width; reading-heavy copy stays narrower than tables and cards.
- Main content surfaces use a shared border, radius, and restrained shadow.
- Avoid cards nested inside cards unless the hierarchy needs them.
- One active task is presented at a time.
- The lesson flow is Learn → Words → Practice → Test. A separate Review destination handles spaced retrieval.
- Keep the sequential vocabulary deck: English cue on the front, Spanish answer on the back, with typed recall before reveal.
- Keep feedback in the same focused card as the question.
- Keep completed lesson stages accessible.
- On mobile, navigation becomes a dismissible drawer; tables, examples, cards, and actions must stack without horizontal scrolling.
- Respect prefers-reduced-motion.

## Accessibility checks

The following token pairs have been calculated from the implemented hex values:

| Foreground | Background | Contrast |
|---|---|---:|
| Primary text #f3f6f9 | Canvas #0d1014 | 17.58:1 |
| Body text #c8d0d9 | Canvas #0d1014 | 12.24:1 |
| Secondary text #a9b3bf | Canvas #0d1014 | 8.98:1 |
| Muted text #8995a3 | Canvas #0d1014 | 6.26:1 |
| Primary button text #f3f6f9 | Primary #426ea9 | 4.80:1 |
| Hover button text #0d1014 | Hover #7199d5 | 6.56:1 |
| Chip text #eaf1fb | Chip surface #182438 | 13.70:1 |

These values cover representative token pairs, not every component state. Browser QA is still required for focus indicators, disabled controls, selected states, overlays, and actual text sizes.

## Explicitly not copied

- Duolingo streak pressure, hearts, XP currencies, mascots, or leaderboards.
- Babbel or Busuu branding, proprietary illustrations, lesson text, or paywall patterns.
- Decorative UI that adds friction without improving comprehension or retention.
- External font/CDN dependencies in the offline-first application shell.

## Acceptance checks

- At 1280px desktop width, content remains centered and readable.
- At tablet widths, the navigation and content do not collide.
- At 390px mobile width, no screen has horizontal overflow.
- Vocabulary cards maintain consistent proportions and do not clip their content.
- Normal text and controls use sufficient foreground/background contrast.
- Keyboard focus remains visible and useful.
- A learner sees only the active lesson stage.
- Explanation paragraphs have intentional breaks; table content is not duplicated as examples.
- Inline chips appear only around explicitly marked target terms.
- Recognition choices and accepted answers remain plain values for deterministic matching.
- Reduced-motion preferences are respected.
- Core UI assets and fonts do not require external network access.
- Automated tests and production build pass after changes; browser QA is recorded separately.
