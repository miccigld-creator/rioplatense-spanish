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

The UI uses a bright, low-noise workspace rather than a dark branded sidebar. The palette is intentionally restrained:

- Canvas: very light green-grey (#f4f7f4).
- Main surfaces: white (#ffffff), with pale green-grey secondary surfaces.
- Primary action: deep green (#17634f) with white text.
- Main text: dark green-charcoal (#1d342b).
- Secondary text: muted green-grey selected for readable contrast.
- Supporting tints: pale green, soft blue, warm sand, and muted clay for vocabulary categories and feedback states.

The color hierarchy is functional: the green is reserved for primary actions and positive progress; pale tints group related information; body text remains dark. Avoid low-contrast grey text on white, saturated full-screen backgrounds, or multiple competing accent colors.

Core contrast pairs were checked against WCAG AA's 4.5:1 normal-text target:
- Main text #1d342b on white: 13.31:1.
- Secondary text #52685d on white: 6.01:1.
- Subtle text #596b61 on app canvas: 5.26:1.
- White button text on primary green #17634f: 7.16:1.
- Active navigation text #124b3c on pale green #e4f1e9: 8.61:1.

These are representative token pairs, not a substitute for a complete rendered-page accessibility audit.

Typography uses the system UI font stack only. Do not add an external font request to the offline-first core unless the font files are bundled locally and covered by the service-worker precache.

## Layout and proportion rules

- Desktop uses a fixed navigation rail and a readable centered content column; content should not stretch edge-to-edge on wide displays.
- Main panels use consistent rounded corners, borders, and subtle shadows. Avoid nesting cards inside cards unless it clarifies hierarchy.
- Vocabulary cards use a consistent aspect ratio (1.28:1 desktop, 1.18:1 tablet, 1.08:1 narrow mobile) with a minimum usable height. Keep the vocabulary word and translation readable without clipping.
- The lesson stage is a single focused surface. Rule, Words, and Practice do not appear simultaneously.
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
- Practice cannot be entered before the vocabulary stage.
- Existing curriculum order, accepted answers, mistake tracking, and local progress storage remain intact.
- No external resources are required for the core UI to render offline.
- Automated tests and production build must pass after the change.
