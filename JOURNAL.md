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

## 2026-12-06 — Course + attention lab

- Context: owner asked for university-style course material (syllabus, reading list, educational material) with an interactive component showing how parameters shape daily life, news, and perspective; lean into HCI and design communication.
- Decision: build `Algorithms of Attention: The HCI of Personal Feeds` as a studio-seminar.
- Decision: make the interactive piece an editorial "Attention Lab" where parameters rewrite the feed with stated reasons.
- Evidence: `docs/course/syllabus.md`, `docs/course/readings.md`, `docs/course/materials.md`, `docs/mocks/2026-12-06-attention-lab/mock.html`, `docs/mocks/2026-12-06-attention-lab/shot.png`.

## 2026-12-06 — Product site

- Context: owner asked to finish the product, package everything into one website, deploy it, and create a private repo.
- Decision: static multi-page site in `site/` — landing, course, attention lab, builder — sharing one editorial design system.
- Decision: keep production code dependency-free; sample logic runs in the page.
- Evidence: `site/index.html`, `site/course/index.html`, `site/lab/index.html`, `site/flow/index.html`, local Playwright run: 4 pages, zero console errors, lab reorders on preset, builder runs 12→5.

## 2026-12-06 — Deploy and private repo

- Live: https://personal-recommendation-system-flow.vercel.app (Vercel production)
- Repo: https://github.com/stussysenik/personal-recommendation-system-flow (private, `main`)
- Verified live: `/, /course/, /lab/, /flow/, /favicon.svg, /assets/site.css` all HTTP 200 with expected titles.
- Verified live interaction: lab preset changes strongest signal `novelty -> depth`; builder run returns 5 rows and 5 trace lines; zero console errors.

## 2026-12-07 — Full curriculum build

- Context: owner asked for the most rigorous open-source curriculum on personal recommendation systems, judged against university courses, with applied cases, all perspectives, verified resources, and an autoresearch loop.
- Decision: keep the identity `Algorithms of Attention`, retitle the subtitle to `The Engineering, HCI, and Ethics of Personal Recommendation Systems`.
- Decision: one source of truth in `docs/course/` markdown; `scripts/build-course.mjs` renders the site pages so no content is duplicated in hand-written HTML.
- Decision: `scripts/verify-curriculum.mjs` is the mechanical gate (structure, links, drafting artifacts, glossary tags); `docs/course/eval/scorecard.md` records the propose → test → measure → improve loop.
- Evidence: 20 markdown files, 8 unit pages, 188 glossary terms; verifier OK; 18 course pages built; served locally at :8412, page and unit both HTTP 200, zero console messages.
- Next: re-verify every reading citation against its publisher record; run one unit with real readers; record and caption one lecture.
