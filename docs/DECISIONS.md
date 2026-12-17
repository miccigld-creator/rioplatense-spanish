# Architecture decisions

## ADR-001 — Build a PWA before a native app

**Decision:** Use a responsive installable web application for the first release.

**Reason:** One codebase serves desktop and mobile browsers. The course can be cached and installed without separate app-store distribution.

## ADR-002 — Keep the learning core offline-first

**Decision:** Bundle lessons and vocabulary, check authored answers locally, and store progress on-device.

**Reason:** Core learning should not depend on API availability, quotas, or recurring model costs.

## ADR-003 — Use deterministic answer checking in the core

**Decision:** Normalize simple typographical differences and compare against authored accepted answers.

**Reason:** Predictable and testable corrections work offline. An AI tutor may later be added as an optional layer, not a replacement.

## ADR-004 — Use a separate Cloudflare Worker

**Decision:** Deploy the app as Worker `rioplatense-spanish` with no custom-domain route initially.

**Reason:** Keep the app isolated from the user's existing website and DNS configuration.

## ADR-005 — Maintain one Git branch

**Decision:** `main` is the only maintained branch. Work is committed directly to `main` unless the owner changes this policy.

**Reason:** The project is a small, single-owner application and the owner explicitly requested one branch. This trades branch isolation for a simple, inspectable history; commits should remain small and tested.

## ADR-006 — English instruction, Rioplatense target dialect

**Decision:** English explanations; everyday Buenos Aires Spanish examples and consistent voseo.

**Reason:** This matches the learner's current stage and location goal.
