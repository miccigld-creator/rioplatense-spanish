# UI research and design decisions

Reviewed: 2026-12-17

This document records the product patterns used for the first focused UI redesign. It is a reference, not a pixel-copy specification. Do not reuse competitor logos, characters, illustrations, proprietary text, or exact visual assets.

## Product references

### Duolingo

- Keep lesson progress visible during an exercise.
- Put one primary task in focus rather than presenting several competing tasks.
- Use consistent typography, spacing, and screen hierarchy across tabs.
- Make the primary action visually obvious.

Duolingo's design write-up describes simplifying its tabs, standardizing header and typography systems, and removing decorative containers where they do not clarify content. A UX teardown also documents frequent progress bars and toolbar use in its onboarding flow.

References:
- https://blog.duolingo.com/core-tabs-redesign/
- https://www.uilane.com/teardown/duolingo/

### Babbel

- Short, clearly scoped lessons with a visible goal.
- Gradual progression from explanation to examples and practice.
- Real-life dialogues and contextual phrases rather than isolated word lists.
- Fast, explicit feedback and progress indicators.

References:
- https://www.babbel.com/the-babbel-method
- https://www.babbel.com/mobile

### Busuu

- Separate grammar and vocabulary review so learners can return to a specific topic.
- Distinguish focused practice for one topic from personalized review across topics.
- Show mastery and progress rather than treating every topic as a flat list.
- Keep vocabulary review interactive with hidden translations and writing practice.

References:
- https://help.busuu.com/hc/en-us/articles/12575469156242-How-can-I-review-my-grammar
- https://help.busuu.com/hc/en-us/articles/16941990776593-How-can-I-review-my-vocabulary
- https://www.busuu.com/en/it-works/courses

## Decisions applied to this app

1. One stage at a time: each lesson is now Rule → Words → Practice. Practice is unavailable until the Words stage has been opened.
2. Persistent progress: a compact lesson progress bar and three-step indicator stay visible.
3. One primary action: each stage has one prominent next action.
4. Shorter screen copy: removed the redundant introduction block and dashboard promotions from the main learning path. Hints are collapsed until requested.
5. Larger type: body copy, prompts, vocabulary, form fields, and buttons have a larger minimum size. Small uppercase labels are metadata only.
6. Immediate feedback: answer feedback is displayed in the same focused practice card, with the accepted answer shown when incorrect.
7. Context before drilling: grammar and example sentences precede vocabulary; vocabulary precedes exercises.
8. Simple course home: the home screen focuses on the next lesson, total progress, and the five-lesson list.

## Explicitly not copied

- Duolingo streak pressure, hearts, XP currencies, avatars, mascot, or leaderboard.
- Babbel or Busuu branding, proprietary illustrations, lesson text, or paywall patterns.
- Any UI tactic that adds friction without improving comprehension or retention.

## Acceptance checks

- At 1280px desktop width, lesson body text is comfortably readable without browser zoom.
- At 390px mobile width, lesson stages stack without horizontal scrolling.
- A learner sees only the active stage, not grammar, vocabulary, and exercise panels all at once.
- Practice cannot be entered before the vocabulary stage.
- Existing curriculum order, accepted answers, mistake tracking, and local progress storage remain intact.
- Automated tests and production build must pass after the change.