# Roadmap

This roadmap is intentionally staged. Do not start AI, accounts, or backend work before the core lesson experience is verified.

## Phase 0 — Stabilize the foundation

- [x] Build the five-lesson beginner course.
- [x] Add answer-check and curriculum tests.
- [x] Add local progress storage.
- [x] Add PWA manifest and precache generation.
- [x] Document the architecture and handoff process.
- [ ] Create and push the GitHub repository on `main`.
- [ ] Generate and commit `package-lock.json`.
- [ ] Pass a clean production build and CI.
- [ ] Verify installed PWA and offline behavior on desktop and mobile.

## Phase 1 — Improve the offline learning loop

- [x] Replace the dense lesson page with a guided Rule → Words → Practice sequence.
- [x] Simplify the home screen around the next lesson and course progress.
- [x] Increase the type scale and primary control sizes.
- [x] Replace accumulated legacy CSS with a unified, responsive light visual system.
- [x] Use accessible high-contrast text and action colors with restrained accent surfaces.
- [x] Apply dark charcoal surfaces, light text, and mint accents consistently across all app views.
- [x] Define responsive vocabulary-card aspect ratios and minimum heights.
- [x] Keep typography local/system-based so the UI does not depend on a font CDN.
- [ ] Visually QA the refreshed UI at desktop, tablet, and mobile widths.
- [ ] Let students mark individual vocabulary cards as known/learning.
- [x] Add objective-based lesson units with short explanations and examples.
- [x] Mix recognition, typed recall, contextual application, and a separate no-hint mixed test.
- [x] Add a dedicated review queue for lesson practice and test items.
- [x] Add local spaced repetition with 1, 3, 7, 14, 30, and 60-day intervals; reset to one day after a miss.
- [ ] Add item-level mastery reporting and calibration from actual learner performance.
- [ ] Add export/import of local progress as a JSON backup.
- [ ] Improve accessibility and keyboard navigation.
- [ ] Add UI-level regression coverage for lesson stage progression.

## Phase 2 — Content expansion

- [ ] Complete the rest of A1 in a coherent sequence.
- [ ] Add question formation, negation, articles, adjective agreement, present tense regular verbs, common irregular verbs, and everyday interactions.
- [ ] Add practical Buenos Aires contexts: shops, transport, work, housing, appointments, and social conversation.
- [ ] Have each lesson reviewed for grammatical correctness and dialect naturalness before release.

## Phase 3 — Audio and visuals

- [ ] Add short pronunciation recordings with a documented source/licence.
- [ ] Add optional listening discrimination exercises.
- [ ] Add a coherent set of generated/custom vocabulary illustrations.
- [ ] Keep all required lesson content available offline.

## Phase 4 — Optional online tutor

- [ ] Define a separate Worker API boundary.
- [ ] Add Gemini or another provider through server-side secrets only.
- [ ] Keep AI suggestions separate from deterministic answer checking.
- [ ] Add usage limits, error handling, privacy disclosures, and a no-AI fallback.
- [ ] Avoid making the online model necessary to complete the course.

## Phase 5 — Optional synchronization

- [ ] Define an account requirement and privacy model first.
- [ ] Add remote persistence only if multi-device access is needed.
- [ ] Implement schema migrations, conflict handling, export, and account deletion.

## Out of scope until explicitly approved

- Paid subscriptions or monetization.
- Public social profiles, leaderboards, or chat.
- Automatically generated curriculum without review.
- A native mobile application.
