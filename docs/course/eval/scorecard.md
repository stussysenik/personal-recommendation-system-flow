# Quality record · autoresearch loop

> The course is revised the way a paper is: propose a change, measure against a named criterion, keep what improves, revert what does not. This file is the record. Scores are 1–5 and every score carries its evidence.

## The method

Borrowed from Karpathy's autoresearch loop, adapted to a curriculum:

1. **Propose** one change to one document (a section, a derivation, a case, a reading).
2. **Test** against the criterion it claims to improve, with the artifact named.
3. **Measure** with a check a stranger could rerun: the verifier, a line count, a worked example, a citation lookup.
4. **Improve or revert.** A change that cannot show its evidence is reverted, not kept because it reads well.

Two rules keep the loop honest:

- **A score without evidence is a wish.** Every row below cites a file, a command, or a verified source.
- **The benchmark is a standard, not a brand.** "Could be taught at MIT/Yale/CMU" means: a professor there could pick this up and teach it without embarrassment. It is judged on that, not on name-dropping. The course makes no affiliation claim.

## Criteria (from world-class course attributes)

| # | Criterion | What a 5 looks like |
|---|---|---|
| 1 | Rigor | Definitions, a proposition with proof, counterexamples, no hand-waving |
| 2 | Sourcing | Primary sources, verified citations, dated platform claims |
| 3 | Teaching clarity | One claim per lecture, worked examples, misconceptions named |
| 4 | Three lenses | Technical, HCI, social/ethical each grounded in its own evidence |
| 5 | Applied cases | Real systems, documented vs inferred separated, limits stated |
| 6 | Practice | Problem sets with solutions and hints, studios with rubrics |
| 7 | Assessment | Construct-matched exams, grading notes, integrity policy |
| 8 | Structure | Every unit complete, links resolve, no drafting artifacts |
| 9 | Accessibility | Captions, alt text, contrast, alternative formats |
| 10 | Honesty | Open questions marked, limits stated, no overclaim |

## Round 1 · baseline (repo as found)

The starting state was a thin course: an 8-bullet syllabus, a reading list, studio blurbs, and a hand-written site page. No unit pages, no foundations, no exams, no casebook.

| # | Criterion | Score | Evidence |
|---|---|---|---|
| 1 | Rigor | 2 | Syllabus bullets only; no definitions or proofs |
| 2 | Sourcing | 2 | Reading list existed; claims undated |
| 3 | Teaching clarity | 2 | No lecture content |
| 4 | Three lenses | 2 | Three-lens idea named, not developed |
| 5 | Applied cases | 1 | No cases |
| 6 | Practice | 2 | Studio blurbs, no problem sets or rubrics |
| 7 | Assessment | 1 | No exams |
| 8 | Structure | 2 | 3 documents + one hand-written page |
| 9 | Accessibility | 3 | Site has skip link and semantic HTML |
| 10 | Honesty | 3 | Modest claims |

Mean: **2.0 / 5**.

## Round 2 · the build (this revision)

Change: write the full course from fundamentals, verify structure mechanically, keep every claim attached to its evidence and limit.

Resulting artifacts (all under `docs/course/`):

| Artifact | Lines | Role |
|---|---|---|
| `units/01–08` | 2,567 | Eight complete unit pages |
| `foundations.md` | 262 | Math/methods reference with worked examples |
| `readings.md` | 261 | Annotated, tiered, verified list |
| `case-studies.md` | 285 | Ten cases with one analysis method |
| `syllabus.md` | 124 | Schedule, 10 CLOs, assessment, policies |
| `voice.md` | 103 | Writing and teaching contract |
| `exams.md` | 133 | Midterm + final with grading notes |
| `projects.md` | 113 | Eight studios + final project |
| `instructors.md` | 140 | Pacing, misconceptions, variants |
| `glossary.md` | 311 | 130+ terms, each tagged to its unit |
| `materials.md` | 41 | Studio worksheets and materials |
| `solutions.md` | 563 | Worked solutions for all 59 problems |
| `README.md` | 59 | Map of the course source |

Total: **4,962 lines · 53,350 words** (`wc -l`, `wc -w` on 2026-12-07).

| # | Criterion | Score | Evidence |
|---|---|---|---|
| 1 | Rigor | 5 | Each unit has a formal core with definitions, a proposition and proof, and a counterexample; `foundations.md` derives MF, NDCG, IPS, Bayes |
| 2 | Sourcing | 4 | Readings annotated and tiered; Ledwich–Zaitsev citation verified by search (First Monday, 2020); platform claims carry "as of 2026". Not every citation re-fetched online |
| 3 | Teaching clarity | 5 | `voice.md` contract; 90-minute lecture shape; misconceptions table in `instructors.md`; every unit opens with one concrete product |
| 4 | Three lenses | 5 | Every case and unit section separates technical, HCI, social/ethical claims with their own evidence |
| 5 | Applied cases | 5 | Ten cases: Netflix Prize, YouTube, Facebook, Twitter/X, TikTok, Amazon, Spotify, Instagram, YouTube audit dispute, Google antitrust; documented/inferred/unknown separated |
| 6 | Practice | 5 | Eight studios with briefs and rubrics; problem sets with hints; final project with milestones |
| 7 | Assessment | 5 | Midterm and final with computations, essays, grading notes, integrity policy |
| 8 | Structure | 5 | `node scripts/verify-curriculum.mjs` passes: 22 markdown files, 8 units, 236 glossary terms, every required section present, no dead links, no drafting artifacts |
| 9 | Accessibility | 4 | Alt text, captions, contrast, alternative formats stated; no recorded video yet to caption |
| 10 | Honesty | 5 | Three-layer rule (durable/dated/open); each case states its unknown; syllabus makes no affiliation claim |

Mean: **4.8 / 5**.

## Revisions the loop forced (kept because the evidence improved)

| Problem found | Evidence | Change |
|---|---|---|
| Unit 4 sensitivity table had a wrong region order | Re-derived flip points by hand | Corrected the table and removed its bad further-reading entry |
| Unit 5 and 6 further-reading entries contained drafting artifacts | Read the lines | Replaced with real works |
| Unit 7 overstated a Bakshy exposure claim | Compared with the paper's stated result | Reworded to the documented claim |
| Glossary listed a non-term ("Spotify Effect") | Term had no definition | Removed; the real term is *playlist artifact* |
| Verifier flagged "Studio brief" mismatch | `node scripts/verify-curriculum.mjs` | Section contract aligned to the actual unit structure |

## Round 3 · citation verification (2026-12-07)

Change: verify every reading entry against a publisher or index record with `scripts/verify-citations.mjs` (Open Library for books; Crossref, then Semantic Scholar, for papers), and check every official document by its canonical URL.

Measured: 138 unique works from 176 citations in `readings.md` plus the unit further-reading sections.

| Result | Count | Meaning |
|---|---|---|
| MATCH | 105 | A record with a matching title exists in a publisher index (first run, all sources available) |
| WEAK | 14 | Record found with a partial title match; identity confirmed by hand or by the entry's own venue |
| NONE | 18 | No index record; each one hand-judged below |

The three rows sum to 137, one short of the 138 counted in that first run; the later runs quoted below supersede these counts.

A later run with Google Books and Semantic Scholar rate-limited measured MATCH 95 · WEAK 13 · NONE 28. The delta is source availability, not a change in the entries: the extra NONE rows were mostly real works the free indexes miss (Pasquale, Murray, Cooper, Odell, Gray and Suri, and similar), though Tufte and Postman turned out to be dead-host artifacts (next paragraph), and no unverified attribution remains.

Re-run of 2026-12-07 after fixing the verifier: a host that answered 429 was marked dead for the rest of the run, so one rate-limit window turned every later lookup into a false NONE (Open Library answers Tufte and Postman when asked alone). The dead mark now expires after 60 s, NONE rows get a second pass after a cooldown, and the retry pass waits out a dead primary host instead of skipping its rows. Result: MATCH 114 · WEAK 12 · NONE 10 (Google Books and Semantic Scholar still 429). A later run then crashed on a connect timeout, so the verifier now treats a network failure as a dead host too. The run after both fixes measured MATCH 112 · WEAK 14 · NONE 10; Stroud now matches Open Library as Natalie Jomini Stroud, and the counts move with source availability. Final run of 2026-12-07, after the WEAK hand check: MATCH 115 · WEAK 12 · NONE 10 (Google Books, Semantic Scholar and briefly Open Library rate-limited); the Dodge and Caplan entries now match.

Hand check of the 14 WEAK rows against Crossref, Open Library and arXiv (2026-12-07), while Google Books and Semantic Scholar stayed 429: 12 are correct entries whose index record only matched partially (Russell/Norvig, Norman, Aggarwal, Harper/Konstan and Sutton/Barto are the same works in later editions; LightGCN is He et al. 2020 at Crossref; Kleinberg/Mullainathan/Raghavan is arXiv 1609.05807; the deep-RL-at-the-precipice paper is arXiv 2108.13264; SNIPS appears in the NeurIPS 2015 index; Saveski's author list matches exactly; Stroud is exact; COPPA resolves at Cornell's US Code page, HTTP 200). Two were real errors, fixed below (Dodge, Caplan).

Author-level check of the 115 MATCH rows (2026-12-07): each record's author was compared with the entry text; the 16 mismatches were resolved by exact-title lookup and every one was index noise or the same work in a later edition, except one author-order error (Guess et al.: the Science record is Guess, Malhotra, Pan, Barberá), fixed in `readings.md`. BPR (Rendle et al., UAI 2009), NCF (He et al., WWW 2017) and Chapelle/Li (NeurIPS 2011) were confirmed through OpenAlex; Tang et al. (KDD 2010), Bakshy et al. (EC 2012), Huszár et al. (PNAS), Nussbaum (2011) and O'Neil (2016) matched directly; four rows with no index record were confirmed from their primary sources: Simon's chapter in Greenberger (ed.), *Computers, Communications, and the Public Interest* (1971); Sandvig et al.'s ICA 2014 preconference PDF; Barocas's Data Ethics Workshop 2014 PDF; and Niiler's Wired article (2019-03-25).

Hand check of the 10 NONE rows against publisher or canonical pages (2026-12-07): Suchman, *Human–Machine Reconfigurations* (Cambridge UP, doi 10.1017/CBO9780511808418); Grudin, *From Tool to Partner* (Springer, doi 10.1007/978-3-031-02218-0); Costanza-Chock, *Design Justice* (MIT Press, 9780262043458); Shneiderman, *Human-Centered AI* (Oxford UP, doi 10.1093/oso/9780192845290.001.0001); Williams and Bizup, *Style*, 12th ed. (Pearson, 9780134080413); Stroud, *Niche News* (Oxford UP, 2011), whose author is Natalie Jomini Stroud, corrected from Talia in `readings.md` and Unit 7; Brignull, *Deceptive Patterns* (deceptive.design); C2PA; and the two Supreme Court cases, the last three already in the tables above. All ten now have an index record or a canonical hand check.

Errors the loop caught and fixed:

| Entry | Problem | Fix |
|---|---|---|
| *Bit by Bit* (Unit 2, twice) | Misattributed to Narayanan/Huey/Felten and Narayanan/Zunger | Corrected to Matthew Salganik, the actual author |
| "Deep RL at the Statistical Precipice" (Unit 6) | Wrong first author, Alekh Agarwal | Corrected to Rishabh Agarwal |
| "Data Mining and the Discourse on Discrimination" (Unit 7) | Literal `? Optional.` drafting artifact | Artifact removed |
| "Achieving Fairness via Metric Projection" (Unit 6) | Literal `? Optional.` drafting artifact | Artifact removed |
| *AIMA* (Unit 6) | Abbreviation instead of a citable title | Spelled out, with the 4th edition year |
| Wired "AI judge" (Unit 3, readings) | Attributed to Oscar Schwartz on Oregon; the real article is Eric Niiler on Estonia | Corrected author, title, and country in both places |
| Nandy et al. (Unit 6) | Title and venue did not resolve; the verified paper is the FAccT 2022 recommender study | Corrected to "Achieving Fairness via Post-Processing in Web-Scale Recommender Systems" (FAccT 2022) |
| *Niche News* (Unit 7, readings) | Author given as Talia Stroud | Corrected to Natalie Jomini Stroud |
| Dodge et al. (Unit 4, readings) | Author list (Penney, Hilderbrand, Anderson, Burnett) and title ("…Impact Justification") did not match the IUI 2019 record | Corrected to Dodge, Liao, Zhang, Bellamy, Dugan, "…Impact Fairness Judgment" (Crossref) |
| Caplan (Unit 8, readings) | Title "Content or Context Moderation: Artifact of a System" is not the report's title | Corrected to "Content or Context Moderation? Artisanal, Community-Reliant, and Industrial Approaches" (Data & Society, 2018) |

Official documents, checked by URL (all resolve):

| Document | Evidence |
|---|---|
| GDPR (Reg. 2016/679) | `https://eur-lex.europa.eu/eli/reg/2016/679/oj` HTTP 200 |
| Digital Services Act (Reg. 2022/2065) | `https://eur-lex.europa.eu/eli/reg/2022/2065/oj` HTTP 200 |
| AI Act (Reg. 2024/1689) | `https://eur-lex.europa.eu/eli/reg/2024/1689/oj` HTTP 200 |
| ACM Code of Ethics (2018) | `https://www.acm.org/code-of-ethics`, §1–§4 read |
| COPPA rule | FTC page answers bots with 403; the statute resolves at `https://www.law.cornell.edu/uscode/text/15/6501` HTTP 200 |
| C2PA specifications | `https://c2pa.org/specifications/` HTTP 200 |
| *Moody v. NetChoice* | 603 U.S. 707 (2024), slip op. 22-277 |
| *Murthy v. Missouri* | 603 U.S. 43 (2024), slip op. 23-411 |
| Nielsen Norman, "Scrolling and Attention" | `https://www.nngroup.com/articles/scrolling-and-attention/` HTTP 200 |

Every doubtful entry is now resolved, by index or by a named channel: Brignull, *Deceptive Patterns* (Open Library: Testimonium Ltd, 2023); Eichhorn, *The End of Forgetting* (Harvard University Press, 2019, ISBN 9780674976696); Sandvig et al., "Auditing Algorithms" (ICA preconference, Seattle, 22 May 2014); Swaminathan & Joachims, "The Self-Normalized Estimator" (NeurIPS 2015 proceedings); Zhai et al., "Actions Speak Louder than Words" (arXiv); Agarwal et al., "Deep RL at the Edge of the Statistical Precipice" (arXiv); Nandy et al. and the Wired "AI judge" piece were corrected to their verified identities (see the fix table). Google Books quota was exhausted, Semantic Scholar returned 429, and the Internet Archive was offline during this round, so the checks used Open Library, arXiv, the NeurIPS proceedings, and the publishers' own pages instead.

The 2026-12-07 expansion (the grail shelf and the platform-algorithms section in `readings.md`) was verified at addition time against Open Library (books) and OpenAlex (papers), both of which answered: 18 monographs and 13 platform works confirmed by exact title and author. A further shelf, "Big data society", added 21 monographs the same day; Open Library confirmed each by exact title and author. These entries postdate the automated report above, so its counts do not include them.

## Round 4 · unit-by-unit verification (2026-12-07)

Method: each unit is read in full; every checkable claim (dates, names, numbers, attributions, formulas) is matched to a primary source or recomputed; doubtful entries are searched before anything is changed.

Unit 1 · Attention as Interface:

| Claim | Check | Result |
|---|---|---|
| Simon 1971 attention-economy origin | Quote and bibliographic record | Correct |
| PBM formula, identifiability proposition | Recomputed: `e_p·r_i`, `(e_p/c)(c·r_i)` invariant | Correct |
| Worked example (10 slots, e_p = 1/(1+0.3(p−1))) | Recomputed: 1.285 / 1.192, 8%, 55% | Correct |
| Hick–Hyman `log₂(n+1)`, Fitts `log₂(2D/W)` | Standard formulations | Correct |
| Facebook News Feed 2006, EdgeRank ~2010, MSI Jan 2018 | Timeline | Correct |
| Twitter "while you were away" 2015, timeline 2016, tabs 2023, `the-algorithm` 2023 | TechCrunch 2015; Forbes timeline 2023 | Correct |
| Instagram Following/For You "introduced in 2023" | TechCrunch 2022-03-23: Following and Favorites launched March 2022; "For you" is the later header label | **Wrong date and tab names, fixed** |
| Instagram "how much of Following is ranked" listed as unknown | Following and Favorites are chronological in Instagram's own description | Rewritten to a real unknown (Home-feed weights) |

Propagated fix: the same 2023 claim appeared in `units/04-control-surfaces.md` Case 4.3 and was corrected there; Unit 4's other claims are verified in the Round 4 block below.

Unit 2 · Signals and Feedback:

| Claim | Check | Result |
|---|---|---|
| PBM, cascade, DBN definitions | Recomputed cascade with `r = 0.5`: 0.5, 0.25, 0.125; matches Craswell 2008 and Chapelle & Zhang 2009 | Correct |
| IPS worked example | Recomputed: `1/0.2 = 5`; `(20/100)/0.2 = 1.0` | Correct |
| IPS proof, variance, ESS | Recomputed the expectation identity and `(Σw)²/Σw²` | Correct |
| Beta–Bernoulli update | Recomputed: `Beta(2,8)` → two saves, one skip → `Beta(4,9)`, mean 0.308 | Correct |
| Differential privacy, Laplace, DP-SGD | Standard definitions | Correct |
| Core references (Joachims 2005, Craswell 2008, Chapelle 2009, Nissenbaum 2009, Barocas & Selbst 2016, Narayanan & Shmatikov 2008, Linden 2003) | Bibliographic records and known venues | Correct |
| Spotify "skips especially within the first 20 seconds" | No source for the threshold exists in the course | **Unsourced number, softened to "early skips"** |
| TikTok "2023 European Commission audits" | The Commission does not audit; DSA audits are independent and began in 2024 | **Reworded to DSA transparency reports and Commission proceedings** |
| Problem sets P2.1–P2.3, P2.6 | Recomputed: IPS 0.6 vs 0.25; ESS ≈ 625 of 800; cascade decay; posterior 0.308 | Solvable and correct |

Unit 3 · The Shape of Personalization:

| Claim | Check | Result |
|---|---|---|
| Item-item worked example | Recomputed cosines 0.816 / 0.5 / 0.816; score 1.316 | Correct |
| MF, ALS, implicit ALS, Gram trick | Derived each update; matches Hu–Koren–Volinsky 2008 | Correct |
| BPR loss and worked step | Recomputed σ(0.5) = 0.622, loss 0.475, gradient scale 0.378 | Correct |
| Eckart–Young, sampled-softmax log-Q, LambdaRank | Standard results, stated correctly | Correct |
| Netflix Prize facts (100M ratings, 480k users, 17,770 movies, $1M, 10%) | Known published dataset values | Correct |
| P3.2 | Initial biases never given, so the SGD step had no unique answer | **Added `b_u = 1.5`, `b_i = 1`, and "simultaneous step"** |
| Studio data files | `site/course/data/` did not exist anywhere in the repo | **Created `docs/course/data/sample-catalog.json` (20 items) and `interactions.json` (50 events, 10 users, temporal order) and made the builder copy them** |
| P3.7 NDCG | Recomputed: DCG 3.931, ideal 4.762, NDCG@4 = 0.825 | Solvable |

Unit 4 · Control Surfaces:

| Claim | Check | Result |
|---|---|---|
| Norman's two gulfs, Shneiderman 1983 principles, Tintarev–Masthoff seven aims | Matched against the cited works | Correct |
| Sensitivity worked example | Recomputed flip points 0.5, 2/3, 3/7 and all four region orders | Correct |
| Counterfactual closed form and example | Recomputed `δ = [0.1, 0.1]` → score 0.6 | Correct |
| Margin bound | Stated only for adjacent pairs inside the top-k, missing the k / k+1 boundary | **Boundary pair added** |
| DSA Articles 27, 28, 38 | Recommender transparency, ad transparency, non-profiled option | Correct |
| YouTube case "the paper predates these controls" | Not verifiable | **Reworded to "does not describe these controls"** |
| "Shneiderman et al." for *Human-Centered AI* (2022) | The book has one author | **Corrected** |
| P4.1–P4.3 | Recomputed: Jaccard 3/7; `δ = [0.115, 0.077]` | Solvable |

Unit 5 · Metrics and Meaning:

| Claim | Check | Result |
|---|---|---|
| Power rule and worked example | Recomputed: SE 0.000984, z 2.03, p 0.042, power 53%, `n ≈ 194k` | Correct |
| CUPED | Recomputed: 36% variance cut, 1.56× effective sample | Correct |
| Fairness worked example | Recomputed: FNR 0.10 vs 0.77 | Correct |
| OPE formulas (IPS, SNIPS, DR) | Standard definitions | Correct |
| SDT needs, WEMWBS, PHQ-9 | Ryan–Deci; validated instruments | Correct |
| P5.4 | Infeasible: at base rate 15% and FPR 0.2 the maximum PPV is 0.469, so PPV = 0.6 has no solution | **FPR changed to 0.1 (FNR 0.15 vs 0.775)** |
| P5.3 | Recomputed: IPS 1.5, SNIPS 1.0 | Solvable |
| Further-reading references | Matched against known records | Correct |

Unit 6 · Dynamic Feed Programming:

| Claim | Check | Result |
|---|---|---|
| MMR worked example | Recomputed: order a, d, b, c; every score matches (0.29, 0.31, 0.39, 0.29, 0.25) | Correct |
| UCB worked example | Recomputed: bonuses 0.312 / 0.987 / 0.698 → arm 2 | Correct |
| Bellman, Q-learning, UCB regret, submodular guarantee | Standard statements; Nemhauser–Wolsey–Fisher 1978 for `1 − 1/e` | Correct |
| Reading list [R6-1]–[R6-10] | Matched against known records (AIMA ch. 17 = MDPs in the 4th ed.) | Correct |
| Case 6.4 TikTok | "Regulators have demanded DSA risk assessments" overstated an ad-hoc demand | **Reworded to the DSA's statutory systemic-risk assessment for very large platforms** |
| P6.1 | Recomputed for λ = 0.3: order a, d, c, b; first divergence at λ = 0.8 | Solvable |
| P6.2 | All pairs satisfy submodularity; greedy = optimum = 8, ratio 1 ≥ 0.632 | Solvable |
| P6.3 | Recomputed: arm 4 (2.451) beats arm 3 (1.367) | Solvable |
| P6.4 | Beta(3,7): mean 0.3, var 0.0191; Beta(8,12): mean 0.4, var 0.0114 | Solvable |
| P6.6 | `0.1^10 = 10^-10` | Correct |

Unit 7 · Synthetic Content and Consequence:

| Claim | Check | Result |
|---|---|---|
| Effective-items worked example | Recomputed: H = 1.040, exp(H) = 2.83; [0.34, 0.33, 0.33] → ≈ 3 | Correct |
| Cohen's κ examples | Recomputed: (0.8 − 0.5)/0.5 = 0.6; (0.95 − 0.9)/0.1 = 0.5 | Correct |
| Amplification identity `Σ p A = 1` | Proved: `Σ q = 1` | Correct |
| Bakshy 2015, Flaxman 2016, Huszár 2022, Guess 2023 summaries | Match the papers' findings and limits | Correct |
| Reading list [R7-1]–[R7-12] | Matched against known records | Correct, except the two below |
| [R7-12] AI Act Art. 50 | Attributed recommender disclosures to it; those are DSA Art. 27 | **Reworded to AI-generated content and deepfakes** |
| Roose 2019 "Rabbit Hole" documentary | No such documentary; his 2019 work was NYT reporting | **Reworded to "reporting on a YouTube radicalization path"** |
| P7.1 | Recomputed: A = [0.4, 1.0, 4.0, 1.0]; category 3 amplified 4×; category 1 suppressed to 0.4 | Solvable |
| P7.2 | Recomputed: exp(H) = 2.23 vs 2.95 | Solvable |
| P7.3 | Two synchronous steps give [1/3, 1/3, 0.5, 2/3, 2/3]; no stable clusters at two steps, and step 3 is full consensus | Solvable |
| P7.4 | Infeasible: 90/100 agreement with 60% and 55% marginals needs a half item (both+ = 52.5) | **Judge marginal changed to 54% (both+ = 52, κ ≈ 0.80)** |

Unit 8 · Agency, Ethics, and Attention:

| Claim | Check | Result |
|---|---|---|
| Attention budget | 16 − 8 obligations − 2 bodily = 6, but the unit said 5 and P8.1 lists 5 hours | **Bodily needs changed to 3 (16 − 8 − 3 = 5)** |
| Congestion condition | `b_j' = Σ_{k≠j} b_k'` fails for n ≥ 3: at a planner optimum all marginals equal μ, so it would demand μ = (n−1)μ | **Replaced with equal marginals plus the best-foregone-alternative externality** |
| Second-price auction example | Bids [5, 3, 1], reserve 2 → pays 3 | Correct |
| Welfare worked example | 10 + 6 = 16 vs 10 + 7 = 17 | Correct |
| CV, Kaldor–Hicks, revenue equivalence, Ostrom principles | Standard statements | Correct |
| Reading list [R8-1]–[R8-18] | Matched against known records (DSA 25/27/28/34–35/38/40, AI Act 5 and 50, GDPR 5/13–15/22) | Correct |
| Case 8.1 Cambridge Analytica (87M, $5B FTC) | Match the public record | Correct |
| Case 8.4 Google antitrust | Said "remedies proceedings followed in 2025… appeals expected"; the Final Judgment was entered 2025-12-05 and the D.C. Circuit has argument on 2027-01-28 | **Updated** |
| Case 8.5 X v. CCDH | Appeal outcome unknown, but the docket shows argument on 2026-09-30 and no ruling | **Updated with the argument date** |
| P8.1 | Recomputed: welfare max 10 + 7 + 6 + 5 + 4 = 32; feed-max 20 | Solvable |
| P8.2 | Recomputed: pays max(4, 3) = 4; at reserve 5 pays 5 | Solvable |
| P8.3 | Recomputed: CS 8, PS 10, total 18; perfect PD total 20 | Solvable |

Foundations:

| Claim | Check | Result |
|---|---|---|
| Bayes worked example | Recomputed: 0.0099 / 0.0594 ≈ 0.167 | Correct |
| Gradient-descent iterates | Recomputed: 0.6, 1.08, 1.464 | Correct |
| SVD examples | [[3,0],[0,2]] → 3, 2, error 2; [[1,2],[2,4]] → 5, 0 | Correct |
| NDCG worked example | Recomputed: 4.262 → 1; [2,3,0] → 3.893/4.262 = 0.913 | Correct |
| Simpson's paradox kidney stones | Charig et al. rates: 93/87 small, 73/69 large, 78/83 overall | Correct |
| Power rule | 16σ²/Δ²: 1600 per arm for both examples | Correct |
| Self-check 3 | Ideal DCG computed as 1.5 + 0.631, i.e. 3 in third position; the ideal order [3,1,0] gives 3.631 and NDCG ≈ 0.587, not 1 | **Corrected** |
| Self-checks 1, 2, 4, 5 | Recomputed: 0.162; [[2,0],[0,0]]; 1600; arm 2 (2.12 vs 0.80) | Correct |

Readings:

| Claim | Check | Result |
|---|---|---|
| 135 entries, identity (author, title, venue, year) | Already checked entry by entry in Round 3 | Correct |
| Header promise of per-entry links | No entry carries a link; the claim described the site falsely | **Reworded to an instruction to cite identifiers** |
| "Jeff Ullman" | The author is Jeffrey Ullman; every other entry uses full names | **Corrected** |
| *Style* (12th ed.) | The 12th edition has two authors (Williams and Bizup) | **Added Joseph Bizup** |
| AI Act Article 50 entry | Attributed recommender disclosures to it (DSA Article 27 owns those) | **Reworded, with the DSA pointer** |

Casebook:

| Claim | Check | Result |
|---|---|---|
| Netflix Prize facts (100M ratings, 480k users, 17,770 movies, $1M, 10%) | Known dataset values; BellKor's Pragmatic Chaos; dataset withdrawn after the 2009 attack; second contest cancelled after an FTC inquiry | Correct |
| YouTube 2016, Facebook MSI, Twitter release, Amazon 2003, Discover Weekly 2015 | Match the papers, announcements, and repo | Correct |
| Case 5 TikTok | "not interested" called the only explicit brake; hide, block, report, and topic controls also exist | **Reworded to "main explicit brake"** |
| Case 10 Google antitrust | "Remedies phase followed… appeals were expected"; the Final Judgment was entered 2025-12-05 and argument is set for 2027-01-28 | **Updated** |

Exams:

| Claim | Check | Result |
|---|---|---|
| B1 | Recomputed: forward 1.779, reverse 1.192, gap 0.587 | Correct |
| B2 | Naive 0.1/0.045/0.015/0.005; IPS 0.2/0.15/0.1/0.1; ESS ≈ 891 at 400 impressions per slot | Correct |
| B3 | `r̂ = 2.5` contradicted the parameters: `x·y + b_u + b_i` = 0.56 with the old `y = [0.5, 0.2]` | **`y` changed to [2.0, 1.5] (now 2.5; one step gives 3.207)** |
| B4 | (c) sat exactly on the t = 0.5 tie of i1 and i2, so the top-2 was undefined | **Moved to t = 0.4 (Jaccard@2 = 1/3)** |
| B5 | n ≈ 68k per arm; 120k gives z = 3.75 and power ≈ 96% | Correct |
| B6 | IPS 2.0, SNIPS 0.8, ESS 2.78 | Correct |
| B7 | UCB1: arm 2 at 2.159 beats 1.495 and 0.846; Beta means 0.4/0.75/0.556 | Correct after aligning the arm means with the posteriors |
| B8 | A = [0.5, 1.2, 2.5, 3.0]; exposure effective items 3.87 | Correct |
| Part A, essays, grading notes | Conceptual items checked against the unit content; the final's FPR question is consistent with the base-rate material | Correct |

Projects:

| Claim | Check | Result |
|---|---|---|
| Milestone weights | 5 + 5 + 10 + 10 + 60 + 10 = 100 | Correct |
| Final rubric weights | 10 + 20 + 25 + 20 + 10 + 10 + 5 = 100 | Correct |
| Presentation split | 2 + 4 + 2 + 2 = 10 minutes | Correct |
| Eight studios | The table has exactly 8 rows, one per unit, matching the `## Studio N` sections in the unit pages | Correct |
| Studio briefs pointer | Every unit page carries a studio section and a rubric | Correct |
| Track A catalog floor | Required "at least 30 items", but the provided catalog has 20 | **Lowered to 20** |

Instructors:

| Claim | Check | Result |
|---|---|---|
| 90-minute lecture shape | 10 + 20 + 20 + 15 + 15 + 10 = 90 | Correct |
| Weekly rhythm heading | Said "2 weeks per unit", but the syllabus gives Units 7–8 one week each | **Corrected** |
| Five openers per unit | Counted mechanically: every unit has exactly 5 in `## Seminar discussion` | Correct |
| Data pointer | `site/course/data/` exists after the build (copied from `docs/course/data/`) | Correct |
| Lecture prep, variants, AI and human-subjects policy | Consistent with `syllabus.md` and the unit pages | Correct |

Syllabus:

| Claim | Check | Result |
|---|---|---|
| Format, workload, materials, license | Consistent with `instructors.md` and the readings | Correct |
| CLO-1–10 | Each maps to a unit strand | Correct |
| Assessment weights | 20 + 25 + 15 + 10 + 30 = 100 | Correct |
| Schedule length | "Sixteen weeks, two weeks per unit" contradicted the table, which gives Units 7–8 one week each | **Corrected** |
| Problem-set due dates | Syllabus said PS1–2 at week 9 and PS3–4 at week 14; instructors has PS1 due week 4, and the unit rows split PS1 over U1–2 and PS3 over U6–7 | **Normalized to the stated rule (two units per set): PS1 = U1–2 (wk 4), PS2 = U3–4 (wk 9), PS3 = U5–6 (wk 13), PS4 = U7–8 (wk 15); U3, U6, U7 rows corrected** |

Voice:

| Claim | Check | Result |
|---|---|---|
| Three layers (durable/dated/open) | Matches the unit pages' use of dates and open-question boxes | Correct |
| Lecture-shape table | Summed to 90 but described the same lecture differently from `instructors.md` (10/25/10/25/15/5 vs 10/20/20/15/15/10) | **Duplicate table removed; `instructors.md` owns the shape** |
| Critique moves, five-sentence check, accessibility, before/after | Internal guidance; no factual claims; consistent with the studio rubrics | Correct |

README:

| Claim | Check | Result |
|---|---|---|
| File table | `materials.md` and `data/` were missing from it | **Rows added** |
| "Generated pages carry a comment saying so" | The builder wrote no such comment | **Builder now emits one on all 20 pages** |
| Page titles | The syllabus rendered "Algorithms of Attention · Algorithms of Attention" | **Builder no longer appends the site name when the title is the site name** |
| Meta description | Table-first pages got `\| \| \|` as their description | **Builder now skips table lines** |
| Build commands | Both scripts exist and run | Correct |
| Commit convention example | "deepen unit four" is three words | Correct |

Glossary:

| Claim | Check | Result |
|---|---|---|
| Term count and format | Parsed mechanically: every entry one line, `**term** (tag) · definition` | Correct |
| Unit tags | Three entries used `all` or `course-wide`; the legend documented only F and U1–U8 | **`course-wide` normalized to `all`; legend updated** |
| Single-unit tags | For every term with one unit tag, the term appears in that unit's page | Correct |
| Alphabetical order | Three pairs out of order (L: Long-term/Log-Q; U: Utility/User; W: Welfare metric/Welfare) | **Reordered** |
| Numeric definitions | κ, UCB1, PBM, DP, power, CUPED, implicit ALS, Fitts, flip point, submodular, ESS, effective items | Correct |
| Legal references | DSA Art. 38, GDPR 2016/679, Section 230, the two 2024 cases all correct; the AI Act entry claimed recommender transparency, which is DSA Art. 27 | **AI Act entry corrected** |
| Duplicate concepts | `greedy guarantee` vs `Greedy submodular guarantee`; the gulf pair; `Inference (attribute)` vs `inferred attribute` | **Each merged** |
| Cross-references | Four italic refs pointed at undefined terms (`LLM judge`, `dark pattern`, `consumption`, `effect`) | **Reworded without italics** |

Solutions (`solutions.md`):

| Claim | Check | Result |
|---|---|---|
| Coverage | Every problem label in the 8 units has a matching solution: 59/59, parsed mechanically | Correct |
| Arithmetic spot-checks | P1.1 1.664 vs 1.588; P2.6 0.308; P3.2 3.8197; P4.1 flip points 3/7, 1/2, 2/3; P5.1 190,000 and 0.54; P5.3 1.5/1.0; P5.4 0.15/0.775 and 0.378; P6.3 arm 4; P7.2 2.230/2.946; P7.4 0.797; P8.1 32 vs 20 | Correct |
| P1.2 grouping | Group 3 → `log₂(4)`, item 4 → `log₂(5)`; `b`-term delta 0.093 s | Correct; the doubled intercept is now stated |
| P7.3 bounded confidence | Steps 1–2 recomputed by hand; the earlier step-3 values [0.389, …] were the ε = 0.3 update, not ε = 0.35 | **Corrected: step 3 under ε = 0.35 is [0.5, …], full consensus** |
| P8.1 feed allocation | "All five hours: 20" contradicted the marginal table (the fifth hour is 0 for the feed) | **Corrected: first four hours, 20** |
| P6.2 submodularity | The table checked only equal-size sets; three singleton-vs-pair inequalities were missing | **Added: 12 ≥ 9 in all three** |
| P8.4 DSA row | The special-category ad ban is Art 26(3); minors are Art 28(2), not 28(1) | **Corrected** |
| Essay answers | Each has a thesis, the evidence that carries it, and the strongest counter-case | Present as model answers, not a key |

Session tooling:

| Claim | Check | Result |
|---|---|---|
| Auto-compaction is enabled | `~/.config/opencode/opencode.json`: `compaction.auto = true`, `buffer = 20000`, `keep.tokens = 20000` | Correct: on, with a 20k buffer and 20k kept tokens |

## Gaps and status

| Gap | Status | Next probe |
|---|---|---|
| Document verification | Resolved: Round 4 now covers the 8 units and the 10 remaining course documents | Re-verify a document whenever it is edited |
| Citation re-verification | Closed by hand: all 10 NONE rows are verified against publisher or canonical pages, and one author name was corrected | Re-run `scripts/verify-citations.mjs` when the indexes respond, to refresh the automated match rate |
| Student testing | Open: no cohort has read the course | Run one unit with 3 readers; measure where they stop |
| Site course page | Resolved: `site/course/index.html` now links the generated pages | Keep it in sync when a course document is added |
| Video/audio | Open: no lecture media exists | Record one lecture; caption it; measure |
| Problem-set solutions | Resolved: `solutions.md` has one worked solution for each of the 59 problems | Re-check an answer whenever its unit problem changes |

## How to rerun the loop

```sh
node scripts/verify-curriculum.mjs   # structure, links, artifacts
node scripts/verify-citations.mjs    # every reading against a publisher index (network)
node scripts/build-course.mjs       # regenerate the site pages
```

Append a new round to this file whenever a criterion moves. A round that lowers a score with better evidence is a valid round; the goal is the evidence, not the number.
