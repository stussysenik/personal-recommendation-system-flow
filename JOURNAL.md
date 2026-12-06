# Journal

## 2026-12-06 — Mock first slice

- Context: greenfield repo for an open-source node-based builder for personal recommendation algorithms.
- Decision: start with a throwaway desktop-first web mock before production code.
- Decision: mock shows a runnable sample flow (`Source -> Signal -> Score -> Filter -> Rank -> Output`) with sample items, inspector, and "Why this order" trace.
- Evidence: `docs/mocks/2026-12-06-flow-mock/mock.html`, `docs/mocks/2026-12-06-flow-mock/shot.png`, `docs/mocks/2026-12-06-flow-mock/design.md`.
- Next: make the mock show user-perspective impact (how graph changes affect real feed items).

## 2026-12-06 — User impact view

- Context: owner asked to go one step further and show user-perspective impact on real recommended items.
- Decision: add "Your flow" vs "No algorithm" compare, "Your signals" panel, and impact line showing moved/hidden items.
- Decision: make output items concrete (type/source/topic/score/why for you) so algorithm influence is visible.
- Evidence: `docs/mocks/2026-12-06-flow-mock/mock.html`, `docs/mocks/2026-12-06-flow-mock/shot.png`, `docs/mocks/2026-12-06-flow-mock/design.md`.

## 2026-12-06 — Feed perspective mock

- Context: owner asked for another version that speaks from the feed and shows live effect on real items/categories.
- Decision: create feed-first mock with scenario presets, signal/category sliders, and live reorder.
- Decision: show impact (`moved up`, `entered`, `hidden`) and per-item "Why for you".
- Evidence: `docs/mocks/2026-12-06-feed-view/mock.html`, `docs/mocks/2026-12-06-feed-view/shot.png`, `docs/mocks/2026-12-06-feed-view/design.md`.

## 2026-12-06 — Live feed mock

- Context: owner clarified idea as dynamic/programmable feed shaped by algorithms, with real visual content and refreshable grid.
- Decision: add live-feed mock where a rule chain (source/signal/category/filter) generates and reshapes a refreshable image grid.
- Decision: keep feed-view mock updated with sample imagery.
- Evidence: `docs/mocks/2026-12-06-live-feed/mock.html`, `docs/mocks/2026-12-06-live-feed/shot.png`, `docs/mocks/2026-12-06-feed-view/mock.html`.
