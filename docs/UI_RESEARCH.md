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

## Current visual system

The implemented interface uses a restrained light sage theme: a pale neutral canvas, white content surfaces, dark green text, and a muted green primary action. The design is intentionally quiet; color indicates navigation, interaction, or feedback rather than decorating each lesson.

- Canvas: pale neutral green-grey (#f4f7f4).
- Navigation and top bar: near-white (#fbfcfb / white).
- Main cards and panels: white (#ffffff).
- Secondary surfaces: pale sage (#edf4ef / #f8fbf8).
- Borders: muted grey-green (#dfe8e1 / #cbd9cf).
- Primary action: dark green (#17634f), with deep green hover (#124b3c).
- Main text: dark green-grey (#1d342b).
- Body text: dark muted green (#344b40).
- Secondary text: muted green-grey (#52685d / #596b61).
- Focus: a visible green outline and soft focus ring.
- Vocabulary cards use a shared neutral surface; category colors are not used as large backgrounds.
- Correct and incorrect feedback use distinct restrained state colors.

Representative contrast ratios against implemented surfaces:
- Main text #1d342b on white #ffffff: 13.31:1.
- Body text #344b40 on white #ffffff: 9.43:1.
- Secondary text #52685d on canvas #f4f7f4: 5.56:1.
- White button text on primary #17634f: 7.16:1.
- White button text on hover #124b3c: 10.01:1.

These are representative token pairs, not a substitute for a complete rendered-page accessibility audit.

Typography uses the system UI font stack only. Do not add an external font request to the offline-first core unless the font files are bundled locally and covered by the service-worker precache.

## Layout and proportion rules

- Desktop uses a fixed navigation rail and a wider centered content canvas. Lesson flow can use up to approximately 1,160 px, while reading-heavy copy keeps a narrower maximum line length; content should not stretch edge-to-edge on wide displays.
- Main panels use consistent rounded corners, borders, and subtle shadows. Avoid nesting cards inside cards unless it clarifies hierarchy.
- Vocabulary instruction is sequential, not a grid dump: one flashcard is shown at a time. The front presents the English meaning, the back presents the Spanish form, and the card flips in 3D on click/tap. A typed recall field is available before revealing the answer; each word requires an attempt or explicit reveal before moving forward. Enter checks, Ctrl+Enter reveals, Enter or ArrowRight advances after checking/revealing, ArrowLeft goes back, and Space flips the card when focused. Keep keyboard focus in the answer field across word changes.
- The standalone Vocabulary page uses the same sequential deck. Keep the card legible and proportionate on desktop and mobile.
- The lesson stage is a single focused surface. Rule, Words, and Practice do not appear simultaneously.
- Once a lesson is completed, its Rule, Words, and Practice steps remain directly accessible from the stepper; review must not force the learner to replay earlier stages.
- On mobile, the sidebar becomes a dismissible drawer, the welcome panel and stage content become single-column, and action buttons remain touch-friendly.
- At 520px and below, metadata becomes secondary and may be hidden, but exercise prompts, answer fields, translations, and primary actions remain visible and readable.
- Respect reduced-motion preferences.

## Learning flow decisions

1. One stage at a time: each lesson is Rule → Words → Practice.
2. Persistent progress: a compact progress bar and three-step indicator stay visible.
3. One primary action per stage.
4. Short screen copy; no redundant brand slogans, version labels, or status marketing copy in the navigation rail.
5. Context before drilling: grammar and examples precede vocabulary; vocabulary precedes exercises.
6. Immediate feedback appears in the same focused practice card, with the accepted answer shown when incorrect.
7. The home screen focuses on the next lesson, total progress, and the course list.
8. Vocabulary and progress remain separate review destinations.

## Explicitly not copied

- Duolingo streak pressure, hearts, XP currencies, mascots, or leaderboards.
- Babbel or Busuu branding, proprietary illustrations, lesson text, or paywall patterns.
- Decorative UI that adds friction without improving comprehension or retention.
- External font/CDN dependencies in the offline-first application shell.

## Acceptance checks

- At 1280px desktop width, lesson content remains centered and comfortably readable without browser zoom.
- At 390px mobile width, lesson stages stack without horizontal scrolling.
- At desktop, tablet, and mobile widths, vocabulary cards maintain consistent proportions and do not clip their content.
- Normal text and controls use foreground/background combinations with sufficient contrast; verify the rendered page as well as token pairs.
- A learner sees only the active stage, not grammar, vocabulary, and exercise panels all at once.
- Lesson vocabulary is presented one item at a time; the card flips to reveal the Spanish side, typed answers are checked deterministically, keyboard controls handle checking/revealing/navigation, focus stays in the answer field between words, and a learner cannot skip forward without attempting or revealing the current word.
- The lesson canvas uses its wider desktop allowance without making grammar and example paragraphs excessively long.
- Refreshing during a lesson restores the last active lesson, stage, vocabulary card, and practice question/answer rather than restarting the lesson.
- Practice cannot be entered before the vocabulary stage.
- Practice answers can be submitted with Enter; Shift+Enter inserts a newline. After feedback, Enter activates Continue.
- Existing curriculum order, accepted answers, mistake tracking, and local progress storage remain intact.
- No external resources are required for the core UI to render offline.
- Automated tests and production build must pass after the change.
