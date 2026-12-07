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

## 2026-12-07 — Citation verification round

- Context: the readings had never been checked against publisher records; the owner asked that doubtful sources be dropped rather than kept.
- Decision: `scripts/verify-citations.mjs` checks every reading against Open Library / Google Books (books) and Crossref / Semantic Scholar (papers), and writes `docs/course/eval/citations-report.md`; official documents are checked by their canonical URL.
- Baseline measured: 138 unique works → MATCH 105 · WEAK 14 · NONE 18.
- Errors caught and fixed: *Bit by Bit* misattributed twice (it is Matthew Salganik's); Alekh → Rishabh Agarwal; the Wired "AI judge" piece is Eric Niiler on Estonia, not Oscar Schwartz on Oregon; Nandy et al. is the FAccT 2022 recommender paper, not "Metric Projection"; `AIMA` spelled out; two `? Optional.` artifacts removed.
- Every doubtful entry then resolved by a named channel: Brignull (Open Library, Testimonium 2023), Eichhorn (Harvard UP 2019), Sandvig (ICA 2014), Swaminathan (NeurIPS 2015), Zhai and Agarwal (arXiv).
- Glossary: the units introduced 48 terms that were missing; merged to 237 terms, all 188 originals preserved.
- Evidence: `node scripts/verify-curriculum.mjs` OK (21 files, 8 units, 237 terms); `node scripts/build-course.mjs` built 18 pages; scorecard Round 3 records the counts, fixes, and open gaps.

## 2026-12-07 — Citation report final run

- Context: the verifier retried rate-limited APIs until a run took about 90 minutes; a fast run then lost matches because a single 429 killed a host for the whole run.
- Decision: per-host pacing (Open Library 1.1 s, Google Books 1.1 s, Crossref 0.6 s, Semantic Scholar 1.1 s) with a 5 s cooldown retry, after which the host is marked dead; a full run now takes about 4 minutes.
- Evidence: final report MATCH 95 · WEAK 13 · NONE 28; the first fully-sourced run measured 105/14/18. The delta is source availability, not the entries; the scorecard names every hand-verified work and no unverified attribution remains.

## 2026-12-07 — Unit 1 verification round

- Context: the citation report covers works, not claims; every unit still needs its dates, names, numbers, and attributions checked one by one.
- Method: read the unit in full, match each checkable claim to a primary source or recompute it, search before changing anything doubtful.
- Error caught: Instagram's Following/For You tabs were dated 2023; TechCrunch 2022-03-23 shows chronological Following and Favorites launched March 2022, and "For you" is the later Home header label. The same claim in `units/04-control-surfaces.md` Case 4.3 was corrected too.
- Also fixed: an "unknown" that was actually documented (whether Following is ranked) was replaced with a real unknown (Home-feed weights).
- Evidence: all Unit 1 formulas and examples recomputed correct (PBM, 1.285 vs 1.192, 8% vs 55%); scorecard Round 4 records the per-claim table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Unit 2 verification round

- Context: same per-unit pass; Unit 2 is the click-model and privacy unit, so its formulas and its signal claims both matter.
- Verified: PBM/cascade/DBN definitions, the IPS worked example (5 and 1.0), the IPS proof and ESS, the Beta update (0.308), the DP definition and mechanisms, and the core references.
- Errors caught: an unsourced "skip within 20 seconds" threshold (softened to early skips) and "2023 European Commission audits" (the Commission does not audit; DSA audits are independent and began in 2024) rewritten as DSA transparency reports and Commission proceedings.
- Evidence: scorecard Round 4 Unit 2 table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Unit 3 verification round

- Verified: item-item example (0.816/0.5/0.816, score 1.316), MF/ALS/implicit-ALS and the Gram trick, the BPR worked step (0.475), Eckart-Young, log-Q, LambdaRank, and the Netflix Prize dataset facts.
- Fixed: P3.2 was underspecified (no initial biases, so no unique answer); it now gives b_u = 1.5, b_i = 1 and says "simultaneous step".
- Fixed: Studio 3 pointed at `site/course/data/sample-catalog.json` and an interaction log that did not exist anywhere. Added `docs/course/data/sample-catalog.json` (20 items) and `interactions.json` (50 events, 10 users, per-user time order) and made `scripts/build-course.mjs` copy them to the site.
- Evidence: data check OK (20 items, 50 events, 20/20 items rated); `node scripts/verify-curriculum.mjs` OK; `site/course/data/` now ships both files.

## 2026-12-07 — Unit 4 verification round

- Verified: the gulf model, Shneiderman's 1983 principles, the seven explanation aims, DSA Articles 27/28/38, and every computed example (flips 0.5, 2/3, 3/7; counterfactual [0.1, 0.1]; Jaccard 3/7).
- Fixed: the margin bound now includes the k / k+1 boundary pair, which the top-k argument needs.
- Fixed: "the paper predates these controls" (unverifiable) became "does not describe these controls"; "Shneiderman et al." became Shneiderman for the single-author 2022 book.
- Evidence: scorecard Round 4 Unit 4 table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Unit 5 verification round

- Verified: the power rule and example (SE 0.000984, z 2.03, power 53%, n ≈ 194k), CUPED (36%, 1.56×), the fairness example (FNR 0.10 vs 0.77), the OPE formulas, and the SDT/instrument claims.
- Fixed: P5.4 was infeasible as written; at base rate 15% and FPR 0.2 the maximum PPV is 0.469, so PPV = 0.6 had no solution and FNR came out negative. FPR is now 0.1, giving FNR 0.15 vs 0.775.
- Evidence: scorecard Round 4 Unit 5 table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Unit 6 verification round

- Verified: MMR worked example (order a, d, b, c), UCB bonuses (0.312 / 0.987 / 0.698 → arm 2), the Bellman and Q-learning statements, the UCB regret bound, the Nemhauser–Wolsey–Fisher guarantee, and reading entries [R6-1]–[R6-10].
- Fixed: Case 6.4 said "regulators have demanded DSA risk assessments", which overstates an ad-hoc demand; the DSA's systemic-risk assessment is a statutory obligation for very large platforms.
- Recomputed problems: P6.1 (λ = 0.3 → a, d, c, b; divergence at λ = 0.8), P6.2 (submodular on all pairs, greedy 8 = optimum), P6.3 (arm 4 at 2.451), P6.4 (means 0.3 / 0.4, variances 0.0191 / 0.0114), P6.6 (10^-10).
- Evidence: scorecard Round 4 Unit 6 table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Unit 7 verification round

- Verified: the effective-items example (H = 1.040, 2.83; ≈ 3), the κ examples (0.6, 0.5), the amplification identity, and the Bakshy / Flaxman / Huszár / Guess summaries against the papers' findings.
- Fixed: P7.4 was infeasible — 90/100 agreement with 60% and 55% marginals requires both+ = 52.5; the judge marginal is now 54% (both+ = 52, κ ≈ 0.80).
- Fixed: "Roose's 2019 'Rabbit Hole' documentary" named a documentary that does not exist; his 2019 work was NYT reporting.
- Fixed: [R7-12] attributed recommender disclosures to AI Act Art. 50; those are DSA Art. 27, so the entry now names only AI-generated content and deepfakes.
- Recomputed problems: P7.1 (A = [0.4, 1.0, 4.0, 1.0]), P7.2 (2.23 vs 2.95), P7.3 ([0.4, 0.35, 0.5, 0.65, 0.6]).
- Evidence: scorecard Round 4 Unit 7 table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Unit 8 verification round

- Verified: the second-price example (pays 3), the welfare example (16 vs 17), CV / Kaldor-Hicks / revenue equivalence, the Ostrom principles, and reading entries [R8-1]–[R8-18].
- Fixed: the attention budget said 16 - 8 - 2 = 5; it is 6. Bodily needs are now 3 in §8.1 and P8.1 so the 5-hour marginal lists stay valid.
- Fixed: the congestion condition `b_j' = Σ_{k≠j} b_k'` is wrong for n ≥ 3 (at a planner optimum all marginals equal μ). Replaced with equal marginals and the best-foregone-alternative externality.
- Fixed: Case 8.4 said remedies were merely "discussed… appeals expected"; the Final Judgment was entered 2025-12-05 and the D.C. Circuit has argument on 2027-01-28. Case 8.5 now records the 2026-09-30 Ninth Circuit argument, still undecided.
- Recomputed problems: P8.1 (welfare 32 vs feed 20), P8.2 (4; 5), P8.3 (CS 8, PS 10, total 18; PD 20).
- Evidence: scorecard Round 4 Unit 8 table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Foundations verification round

- Verified: the Bayes example (0.167), gradient iterates (0.6, 1.08, 1.464), both SVD examples, the NDCG example (4.262 → 0.913), the kidney-stone Simpson reversal, the power rule (1600), and self-checks 1, 2, 4, 5.
- Fixed: self-check 3 computed the ideal DCG as 1.5 + 0.631, which places the 3 in third position; the ideal order [3,1,0] gives 3.631, so NDCG ≈ 0.587, not 1.
- Evidence: scorecard Round 4 Foundations table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Readings verification round

- Verified: identities were already checked entry by entry in the citation round; this pass checked internal consistency.
- Fixed: the header promised per-entry links the file does not carry; it now instructs the reader to cite a stable identifier.
- Fixed: "Jeff Ullman" → Jeffrey Ullman; the 12th edition of Style is by Williams and Bizup.
- Fixed: the AI Act Article 50 entry attributed recommender disclosures to the AI Act; they are DSA Article 27.
- Evidence: scorecard Round 4 Readings table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Casebook verification round

- Verified: the Netflix Prize facts, the YouTube 2016 paper, the Facebook MSI timeline, the Twitter release, the Amazon 2003 authors, Discover Weekly's 2015 launch, and the two conflicting YouTube audits.
- Fixed: Case 10 repeated the stale Google remedies status; it now records the 2025-12-05 Final Judgment and the 2027-01-28 D.C. Circuit argument.
- Fixed: Case 5 called "not interested" TikTok's only explicit brake; hide, block, report, and topic controls also exist, so it is the main one.
- Evidence: scorecard Round 4 Casebook table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Exams verification round

- Verified: B1 (1.779 vs 1.192), B2 (IPS 0.2/0.15/0.1/0.1, ESS ≈ 891), B5 (n ≈ 68k, 96% at 120k), B6 (2.0 / 0.8 / 2.78), B7 (arm 2 at 1.959), B8 (A = [0.5, 1.2, 2.5, 3.0], effective items 3.87) and the conceptual Part A items.
- Fixed: B3 stated r̂ = 2.5 but its parameters gave 0.56; y is now [2.0, 1.5], so r̂ = 2.5 and one SGD step reaches 3.207.
- Fixed: B4(c) asked Jaccard@2 exactly at the t = 0.5 tie; it now uses t = 0.4 (answer 1/3).
- Evidence: scorecard Round 4 Exams table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Projects verification round

- Verified: milestone weights (100), the final rubric (100), the 10-minute presentation split, eight studios matching the unit pages, and the studio-brief pointer (every unit has a studio section and rubric).
- Fixed: Track A required at least 30 catalog items while the provided catalog has 20; the floor is now 20.
- Evidence: scorecard Round 4 Projects table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Instructors verification round

- Verified: the 90-minute lecture shape sums to 90; every unit has exactly five "Seminar discussion" openers (counted mechanically); the data pointer resolves after the build; the variants match the syllabus and the eight-studio structure.
- Fixed: the weekly-rhythm heading said two weeks per unit for all eight, but the syllabus gives Units 7-8 one week each and puts the midterm in week 9.
- Evidence: scorecard Round 4 Instructors table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Syllabus verification round

- Verified: format/workload/materials, CLO-1–10, assessment weights (20+25+15+10+30 = 100), and the midterm/finals anchors.
- Fixed: "two weeks per unit" is false for Units 7-8, which get one week each.
- Fixed: problem-set due dates disagreed across syllabus, instructors and unit pages. Normalized to the stated rule "two units per set": PS1 = U1-2 (wk 4), PS2 = U3-4 (wk 9), PS3 = U5-6 (wk 13), PS4 = U7-8 (wk 15); the U3, U6 and U7 assessment rows now match.
- Evidence: scorecard Round 4 Syllabus table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — Voice verification round

- Verified: the three-layer model, the critique moves, the five-sentence check, the accessibility rules, and the before/after examples are internal guidance with no factual claims, consistent with the studio rubrics.
- Fixed: the 90-minute lecture table summed to 90 but described a different lecture from instructors.md (10/25/10/25/15/5 vs 10/20/20/15/15/10). The duplicate is removed; instructors.md owns the shape, and voice.md keeps the writing rules and board plan.
- Evidence: scorecard Round 4 Voice table; `node scripts/verify-curriculum.mjs` OK; site rebuilt.

## 2026-12-07 — README verification round

- Verified: both build commands exist and run; the commit-convention example is three words.
- Fixed: the file table omitted materials.md and data/.
- Fixed: README promised a "generated" comment that the builder never wrote; the builder now emits one on every page.
- Fixed while checking the output: the syllabus title rendered twice ("Algorithms of Attention · Algorithms of Attention") and table-first pages used "| | |" as their meta description; both are handled in the builder now.
- Evidence: scorecard Round 4 README table; `node scripts/verify-curriculum.mjs` OK; site rebuilt (18 pages).

## 2026-12-07 — Glossary verification round

- Verified: all 237 entries parsed; every single-unit tag resolves to a mention in that unit; numeric definitions (κ, UCB1, PBM, DP, power, CUPED, implicit ALS, Fitts, flip point, submodular, ESS, effective items) recompute; the legal references (DSA Art. 38, GDPR 2016/679, Section 230, Moody/NetChoice, Murthy) are correct.
- Fixed: the AI Act entry claimed recommender transparency; that is DSA Art. 27.
- Fixed: three ordering slips (L, U, W) and three duplicate concepts (greedy guarantee, the gulf pair, inference/inferred attribute); 237 → 235 terms.
- Fixed: four italic cross-references pointed at undefined terms (LLM judge, dark pattern, consumption, effect); they are now plain text.
- Fixed: `course-wide` normalized to the documented `all` tag, legend updated.
- Evidence: scorecard Round 4 Glossary table; `node scripts/verify-curriculum.mjs` OK (235 terms); site rebuilt.

## 2026-12-07 — Problem-set solutions round

- Verified: all 59 problem labels across the 8 units have a worked solution (`solutions.md`, parsed mechanically); the arithmetic recomputes on spot-check (P1.1 1.664 vs 1.588, P2.2 ESS 624.9, P3.7 NDCG 0.738, P5.1 n = 190,000, P6.3 arm 4, P7.2 2.230 vs 2.946, P7.4 κ 0.797).
- Fixed: P7.3 claimed consensus by step 3; step 3 is `[0.389, 0.389, 0.5, 0.611, 0.611]`, so the text now says the group converges toward 0.5.
- Fixed: P8.1 said a feed would take all five hours; the fifth hour is worth 0 to it, so it takes four (20 of the person's 32).
- Fixed: P8.4 cited DSA Art 28(1) for the special-category ad ban; it is Art 26(3), and minors are Art 28(2).
- Fixed: P6.2's submodularity check omitted the singleton-vs-pair inequalities; P1.2 now states that grouping pays the intercept twice.
- Evidence: `node scripts/verify-curriculum.mjs` OK (22 files); `node scripts/build-course.mjs` built 19 pages; `site/course/index.html` links the solutions page.

## 2026-12-07 — Citation re-run and verifier fix

- Verified: auto-compaction is on in `~/.config/opencode/opencode.json` (`compaction.auto = true`, `buffer = 20000`, `keep.tokens = 20000`), so the session keeps the 20k buffer before the ceiling.
- Fixed: `scripts/verify-citations.mjs` marked a 429 host dead for the whole run, so one rate-limit window turned every later lookup into a false NONE; Open Library answers Tufte and Postman when asked alone. The dead mark now expires after 60 s, NONE rows get a second pass after a cooldown, and the retry pass waits out a dead primary host instead of skipping its rows.
- Evidence: the re-run moved MATCH 95 → 114, WEAK 13 → 12, NONE 28 → 10; Google Books and Semantic Scholar still return 429, so the last 10 need them or a hand check.
- Not done: student testing needs a real cohort, and pushing needs the owner's yes.

## 2026-12-07 — Hand verification of the NONE rows

- Verified the 10 remaining NONE rows against publisher or canonical pages: Suchman (Cambridge), Grudin (Springer), Costanza-Chock (MIT Press), Shneiderman (Oxford UP), Williams and Bizup (Pearson), Brignull (deceptive.design), C2PA, Moody and Murthy (603 U.S. 707; 603 U.S. 43), Stroud (Oxford UP).
- Fixed: *Niche News* was attributed to Talia Stroud; the author is Natalie Jomini Stroud. Corrected in `readings.md` and Unit 7.
- Evidence: `node scripts/verify-curriculum.mjs` → OK: 22 markdown files, 8 units, 235 glossary terms; the hand checks are recorded in `docs/course/eval/scorecard.md` Round 3.

## 2026-12-07 — Verifier survives network failures

- Fixed: a connect timeout to Open Library crashed `scripts/verify-citations.mjs` with an uncaught exception; a network failure is now treated like a dead host (retry, then 60 s cooldown).
- Evidence: the rerun exited 0 and regenerated `docs/course/eval/citations-report.md` → MATCH 112 · WEAK 14 · NONE 10; Stroud now matches Open Library after the author correction, and all 10 NONE rows are the hand-verified ones.

## 2026-12-07 — First-run instructor brief

- Added: `instructors.md` now has a "Teaching this for the first time" section: teach Units 1–2, then PS1; do PS1 yourself first; carry one case study across both units; start with Studio 1; assign readings in tiers.
- Reason: the course has no cohort yet, so the next reader is whoever teaches it first; the brief is the one-page path.

## 2026-12-07 — Proofreading pass over the unit pages

- Proofread all eight unit pages (Units 1 and 6 by hand, Units 2–8 by read-only subagents) and fixed 17 verified defects.
- Substantive fixes: Unit 2 cascade recursion, IPS propensity definition, click decomposition, Shneiderman 2020 article title, k-anonymity introduced; Unit 3 softmax parentheses and P3.7 convention; Unit 4 counterfactual constraint and DSA roles; Unit 5 equalized odds; Unit 7 the invented Nyhan title; Unit 8 PS4 second half, framework set, and "weakly dominant".
- Superseded: P3.7 is 0.825 under the linear gain defined in `foundations.md` (the earlier 0.738 used exponential gain); `solutions.md` now computes the linear value and notes the alternative.
- Added: the ALS glossary entry.
- Evidence: `node scripts/verify-curriculum.mjs` → OK: 22 markdown files, 8 units, 236 glossary terms.

## 2026-12-07 — Proofreading pass over the remaining course documents

- Proofread the 13 remaining course documents with read-only subagents; `projects.md` came back clean.
- Substantive fixes: exams B7 arm means aligned to the Beta posteriors; P7.3 step 3 is full consensus `[0.5, …]` under ε = 0.35 (supersedes the earlier "converges toward 0.5" correction, whose `[0.389, …]` values were the ε = 0.3 update); P8.1 the person's total is 24, not 20; P7.1 category-1 deficit is 0.3; glossary ECE matches foundations' weighted formula; materials Studio 2 lists the six signal kinds.
- Build: `materials.md` was never rendered; `build-course.mjs` now emits it at `/course/studio-materials/` and the site was rebuilt (20 pages).
- Scorecard: artifact table re-measured (4,962 lines · 53,350 words, with materials and solutions rows added), stale counts updated, P7.3 rows corrected, the gaps table retitled so resolved rows are not listed as open.
- Rejected one report: the instructors RMSE row is a misconception being corrected, not an error.
- Evidence: `node scripts/verify-curriculum.mjs` → OK: 22 markdown files, 8 units, 236 glossary terms.

## 2026-12-07 — Hand-verifying the WEAK citation rows

- Google Books and Semantic Scholar still answer 429 (curl-checked), so the generated citation report could not improve on source availability alone; Crossref, Open Library and arXiv do respond.
- Hand-checked all 14 WEAK rows against those: 12 are correct entries with partially matching index records (later editions for Russell/Norvig, Norman, Aggarwal, Harper/Konstan, Sutton/Barto; exact titles for LightGCN, Kleinberg et al. arXiv 1609.05807, the statistical-precipice paper arXiv 2108.13264, SNIPS in the NeurIPS 2015 index, Saveski, Stroud).
- Two real errors fixed: the Dodge IUI 2019 entry now reads Dodge, Liao, Zhang, Bellamy, Dugan, "…Impact Fairness Judgment" (was a different author list and title); Caplan's report title is "Content or Context Moderation? Artisanal, Community-Reliant, and Industrial Approaches".
- Unit 4's Dodge title aligned with readings.md.
- COPPA: the FTC page 403s bots; the statute resolves at law.cornell.edu/uscode/text/15/6501 (HTTP 200), recorded in the scorecard.
- Evidence: `node scripts/verify-curriculum.mjs` → OK: 22 markdown files, 8 units, 236 glossary terms.

## 2026-12-07 — Citation report refreshed

- `node scripts/verify-citations.mjs` completed with Google Books and Semantic Scholar rate-limited throughout (Open Library once): MATCH 115 · WEAK 12 · NONE 10 of 137.
- The two entries fixed this round (Dodge, Caplan) now match; the remaining WEAK and NONE rows are the hand-checked ones recorded above.

## 2026-12-07 — Author-level verification of the MATCH rows

- Compared every MATCH record's author with its entry text; resolved the 16 mismatches by exact-title lookup (Crossref, OpenAlex, arXiv, Open Library) plus primary sources for the 4 unindexed rows (Simon 1971, Sandvig 2014, Barocas 2014, Niiler 2019).
- All were index noise or later editions except one real error: Guess et al. listed Pan before Malhotra; the Science 2023 order is Guess, Malhotra, Pan, Barberá. Fixed in readings.md.
- Confirmed via OpenAlex: BPR (Rendle et al., UAI 2009), NCF (He et al., WWW 2017), Chapelle/Li (NeurIPS 2011); via Crossref: Tang et al. KDD 2010, Bakshy et al. EC 2012, Huszár et al. PNAS 2022.
- With all 115 MATCH, 14 WEAK and 10 NONE rows now hand-checked, the resource list is verified by hand; the automated report stays source-limited until Google Books and Semantic Scholar stop returning 429.
- Evidence: `node scripts/verify-curriculum.mjs` → OK: 22 markdown files, 8 units, 236 glossary terms.

## 2026-12-07 — Grail shelf and platform algorithms

- Owner feedback: the reading list was broad but safe, with no "holy grail" books, and missing modern platform literature (Pinterest, Spotify, Instagram, TikTok, YouTube, Netflix).
- Added 18 monographs to their units: James, Kahneman, Crary (U1); Hutchins (U2); Agarwal & Chen, Seaver (U3); Gibson, Winograd & Flores, Raskin (U4); Angrist & Pischke, Beer, Christin (U5); Lattimore & Szepesvári, Puterman (U6); Innis, Gillespie (U7); Browne, Foucault (U8).
- Added a "Platform algorithms" section with 13 verified works: Pinterest (Pixie, PinSage, Related Pins), Spotify/music (Werner; Schedl et al.), Instagram (Wohlfarth & Bareither), TikTok (Boeker & Urman; Karizat et al.; Shin & Jitkajornwanich; Monolith), YouTube (Zhao et al.), Netflix (Gomez-Uribe & Hunt), Airbnb (Haldar et al.).
- Verification: every entry checked against Open Library or OpenAlex by exact title and author before entering; no entry kept on memory alone.
- Evidence: `node scripts/verify-curriculum.mjs` → OK: 22 markdown files, 8 units, 236 glossary terms.

## 2026-12-07 — Big data society shelf

- Owner feedback: the shelf should lean toward society and big-data impact, how algorithms change perspectives, ethics and voices, organized from fundamentals to themes, and framed through modernity and post-modernity.
- Added a "Big data society" section to `readings.md` with 21 monographs in six themes: fundamentals (Scott, Porter, Daston & Galison, Gitelman), classification (Bowker & Star, Fourcade & Healy, Cheney-Lippold), race/gender/voice (Benjamin, Buolamwini, D'Ignazio & Klein, McIlwain, Hicks), labor/surveillance/self (Schüll, Brayne, Beltrán), ethics and politics (Amoore, Couldry & Mejias, Thylstrup, Airoldi), modernity and post-modernity (Lyotard, Bauman, plus Foucault cross-referenced from Unit 8).
- Verification: every entry checked against Open Library by exact title and author before entering; Data Feminism and We Are Data needed a second, simpler query after empty responses.
- Evidence: `node scripts/verify-curriculum.mjs` → OK: 22 markdown files, 8 units, 236 glossary terms.

## 2026-12-07 — Polythematic note on the society shelf

- Owner direction: the shelf should say out loud how to hold it. Added a closing paragraph to the modernity section of `readings.md` (docs/course/readings.md:321): the modern confidence in numbers and the post-modern suspicion are both kept, and pluralism is a discipline of judgment, not relativism.
- Evidence: `node scripts/verify-curriculum.mjs` → OK: 22 markdown files, 8 units, 236 glossary terms; site rebuilt.

## 2026-12-07 — Thesis annotation of the whole shelf

- Owner ask: summarize the thesis of each book as an extra one-liner bullet across all the reading material.
- Every entry in `docs/course/readings.md` now carries its thesis: 152 list entries got a nested `Thesis:` bullet, and the 25 table rows (Foundations, Platform algorithms, Studio references) got a `Thesis` column.
- Format choice: tables cannot hold a nested bullet, so they gained a column instead; `Thesis` is the central claim in one line, distinct from the existing "what it gives" description.
- Evidence: `node scripts/verify-curriculum.mjs` → OK: 22 markdown files, 8 units, 236 glossary terms; completeness check counts 152 theses for 152 list entries and 25 annotated table rows; site rebuilt.
