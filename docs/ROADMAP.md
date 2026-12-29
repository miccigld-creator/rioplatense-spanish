# Roadmap

This roadmap is intentionally staged. Do not start AI, accounts, or backend work before the core lesson experience is verified.

## Phase 0 — Stabilize the foundation

- [x] Build the five-lesson beginner course.
- [x] Add answer-check and curriculum tests.
- [x] Add local progress storage.
- [x] Add PWA manifest and precache generation.
- [x] Document the architecture and handoff process.
- [x] Create and maintain the GitHub repository on `main`.
- [x] Generate and commit `package-lock.json`.
- [ ] Run the full test suite and production build locally with `npm.cmd run check`.
- [ ] Verify installed PWA and offline behavior on desktop and mobile.

## Phase 1 — Improve the offline learning loop

- [x] Replace the dense lesson page with objective-based Learn → Words → Practice → Test stages.
- [x] Simplify the home screen around the next lesson and course progress.
- [x] Increase the type scale and primary control sizes.
- [x] Add an app-wide semantic design-token system for the graphite/blue interface.
- [x] Define high-contrast text/action tokens and restrained semantic state colors.
- [x] Apply graphite surfaces, cool-grey text, and blue interactive accents across all app views.
- [x] Define responsive vocabulary-card aspect ratios and minimum heights.
- [x] Keep typography local/system-based so the UI does not depend on a font CDN.
- [ ] Visually QA all app screens at desktop, tablet, and mobile widths.
- [ ] Let students mark individual vocabulary cards as known/learning.
- [x] Add objective-based lesson units with short explanations and examples.
- [x] Mix recognition, typed recall, contextual application, and a separate no-hint mixed test.
- [x] Add a dedicated review queue for lesson practice and test items.
- [x] Add local spaced repetition with 1, 3, 7, 14, 30, and 60-day intervals; reset to one day after a miss.
- [ ] Add item-level mastery reporting and calibration from actual learner performance.
- [ ] Add export/import of local progress as a JSON backup.
- [ ] Complete rendered-page accessibility and keyboard QA.
- [ ] Add UI-level regression coverage for lesson stage progression.

## Phase 1B — Formal curriculum system

- [x] Define the CEFR level → chapter/theme → unit → lesson hierarchy.
- [x] Map the eleven existing lessons into five A1 chapters and ten units.
- [x] Define lesson types, observable outcomes and a concept inventory.
- [x] Record prerequisites, new concepts and deliberate cumulative reuse for each existing lesson.
- [x] Define global standards for objectives, translated models, guided practice, cumulative retrieval, clues and assessment.
- [x] Add stable IDs to the existing practice and test questions.
- [x] Add a whole-curriculum validator and regression tests for hierarchy, sequencing, reuse and clue coverage.
- [x] Consolidate all 100 story beats into one canonical ordered timeline with previous-event links and a recurring-character registry.
- [x] Bind lesson and objective records to canonical story event IDs.
- [x] Add a cumulative word/phrase translation registry and accessible inline translation popovers.
- [x] Define a strict objective-level content contract for new lessons and reject missing or dangling references.
- [x] Enforce that new objective participants and settings belong to the canonical story scene.
- [ ] Migrate all 100 published lessons to the standard content contract and audit every Spanish token for contextual English meaning.
- [ ] Run `npm.cmd run check` on the working branch and complete desktop/tablet/mobile tooltip QA.
- [x] Replace flat lesson navigation with collapsible level/chapter/unit navigation.
- [x] Add progressive clues to tests and distinguish clue-assisted from unaided accuracy.
- [ ] Migrate the eleven original lessons and 89 expanded lessons to the standard objective-linked content contract while preserving the shared Learn → Words → Practice → Test runtime flow.
- [ ] Add cumulative chapter examinations.
- [ ] Add concept-linked remediation recommendations.

## Phase 2 — Content expansion

- [x] Add the next A1 block: articles and nouns, adjective agreement, questions and negation, regular -AR verbs, regular -ER/-IR verbs, and everyday irregular verbs.
- [ ] Complete the remaining A1 grammar and communication goals in a coherent sequence.
- [ ] Add practical Buenos Aires contexts: shops, transport, work, housing, appointments, and social conversation.
- [x] Audit and revise all eleven lessons for grammar accuracy, vocabulary sequencing, useful examples, and Rioplatense naturalness.
- [x] Add a broad Buenos Aires IPA reference dictionary for every vocabulary item and core verb forms.
- [x] Add regression checks for contextual application, recognition uniqueness, normalized accepted answers, practice/test separation, and taught-answer vocabulary.
- [ ] Integrate the IPA dictionary with the local pronunciation-card UI after the uncommitted component work is reconciled.
- [ ] Run the latest full test suite and production build locally with `npm.cmd run check`.
- [ ] Complete browser QA for IPA display, card clipping, practice/test interactions, and responsive layout before release.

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
