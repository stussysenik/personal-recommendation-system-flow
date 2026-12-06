# Journal

## 2026-12-06 — Mock first slice

- Context: greenfield repo for an open-source node-based builder for personal recommendation algorithms.
- Decision: start with a throwaway desktop-first web mock before production code.
- Decision: mock shows a runnable sample flow (`Source -> Signal -> Score -> Filter -> Rank -> Output`) with sample items, inspector, and "Why this order" trace.
- Evidence: `docs/mocks/2026-12-06-flow-mock/mock.html`, `docs/mocks/2026-12-06-flow-mock/shot.png`, `docs/mocks/2026-12-06-flow-mock/design.md`.
- Next: make the mock show user-perspective impact (how graph changes affect real feed items).
