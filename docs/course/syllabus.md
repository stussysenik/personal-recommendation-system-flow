# Algorithms of Attention

## The Engineering, HCI, and Ethics of Personal Recommendation Systems

| | |
|---|---|
| Level | Advanced undergraduate / master's / PhD minor |
| Format | 3 h seminar + 3 h studio per week, 16 weeks |
| Prerequisites | One programming course; one course in probability or linear algebra (or the co-requisite below); writing-intensive course |
| Co-requisite | Foundations module (`foundations.md`) for students without both probability and linear algebra |
| Workload | ~10 h/week outside class: 60–90 pages of reading, one problem set per two units, studio work |
| Materials | No paid textbook required. Readings are library or open-access. Python or JavaScript, no paid tools |
| License | MIT for the course text; readings remain under their own licenses |

## Course description

A recommendation system is not a model that happens to have a screen. It is a
loop: a person acts, a system records, a ranking is produced, an interface
renders it, and the person's next action is shaped by what they saw. This
course studies the whole loop with three lenses that are usually taught
separately — machine learning, human-computer interaction and design, and
social science and ethics.

Students learn the technical machinery from first principles: similarity,
matrix factorization, learning to rank, two-stage retrieval, contextual
bandits, off-policy evaluation, and dynamic programming for slates. They
apply it to real systems: Spotify, YouTube, TikTok, Netflix, Amazon, news
feeds, dating apps, app stores, and search. And they design the human
side: controls, explanations, honest states, and governance.

The course is applied by construction. Every unit pairs a formal core with
a real case, a studio that makes a decision visible, and a problem set. The
final project is a small personal feed for a real person, defended live.

## Three lenses, one system

| Lens | Question it asks | Canon in this course |
|---|---|---|
| Engineering and ML | How does the ranking get produced, evaluated, and served? | Koren, Rendle, Covington, Li, Joachims, Kohavi |
| HCI and design | How does a person perceive, understand, and steer it? | Norman, Shneiderman, Tintarev, Bucher, Buxton |
| Social science, ethics, law | What does it do to attention, autonomy, equity, and public life? | Noble, O'Neil, Zuboff, Williams, Costanza-Chock, Gillespie |

A rigorous answer names all three. A unit is complete only when the technical
claim, the interface claim, and the human consequence have been separated and
then reconnected.

## Learning outcomes

By the end of the course a student can:

1. **CLO-1 Explain** a feed as an interface and a pipeline, naming retrieval, ranking, re-ranking, presentation, and logging.
2. **CLO-2 Derive** the core recommendation models from first principles: item-item similarity, matrix factorization, BPR, softmax retrieval, NDCG.
3. **CLO-3 Measure** a recommender honestly: offline metrics, counterfactual evaluation, A/B tests, power, guardrail metrics, and the offline–online gap.
4. **CLO-4 Design** a legible control surface and defend every control against a real use case.
5. **CLO-5 Program** a stateful feed: session state, freshness, diversity, exploration, refresh semantics.
6. **CLO-6 Simulate** a content pool and reason about synthetic content, amplification, and distribution shift.
7. **CLO-7 Audit** a deployed system using public evidence, and state clearly what the public record does and does not show.
8. **CLO-8 Evaluate** human outcomes beyond engagement: satisfaction, autonomy, welfare, equity.
9. **CLO-9 Argue** a normative position about attention and agency with the strongest counter-case answered.
10. **CLO-10 Build and defend** a personal feed that a real user can understand, steer, and evaluate.

## Schedule

Sixteen weeks: Units 1–6 run two weeks each and Units 7–8 one week each. The
midterm sits after Unit 4; the final project defense is in finals week. A 10-week quarter pacing is in
`instructors.md`.

| Week | Unit | Seminar focus | Studio | Due |
|---|---|---|---|---|
| 1–2 | 1 Attention as interface | The feed as designed object; attention economics; presentation effects | Feed teardown | Studio 1 |
| 3–4 | 2 Signals and feedback | Explicit and implicit feedback; click models; position bias; consent | Signal inventory + event schema | Studio 2, PS 1 |
| 5–6 | 3 The shape of personalization | Content-based, collaborative, matrix factorization, two-tower retrieval, ranking losses | Rule chain + scoring notebook | Studio 3 |
| 7–8 | 4 Control surfaces | Gulfs, direct manipulation, explanations, scrutability, sensitivity | Parameter lab | Studio 4 |
| 9 | Midterm | Feed critique | Critique lab | Problem Set 2, midterm |
| 10–11 | 5 Metrics and meaning | Offline metrics, A/B testing, counterfactual evaluation, Goodhart, welfare | Metric audit | Studio 5 |
| 12–13 | 6 Dynamic feed programming | State, slates, MMR, bandits, RL, off-policy evaluation, serving | Refreshable feed | Studio 6, PS 3 |
| 14 | 7 Synthetic content and consequence | Content pools, generative media, provenance, amplification, audit evidence | Pool simulation + consequence memo | Studio 7 |
| 15 | 8 Agency, ethics, and attention | Normative frameworks, governance, manipulation, professional ethics | Design position + defense | Studio 8, PS 4 |
| 16 / finals | Project | Open studio and critiques | Final defense | Final project |

## Assessment

| Component | Weight | Evidence |
|---|---|---|
| Seminar participation and reading responses | 20% | Weekly response (300–500 words) or seminar contribution |
| Studio exercises (8) | 25% | Artifact + ten-minute critique each |
| Problem sets (4) | 15% | Two units per set; proof, compute, design, critique |
| Midterm feed critique | 10% | 1,500-word critique of a deployed feed with a public-evidence appendix |
| Final project and defense | 30% | Working feed, design rationale, evaluation, live defense |

Letter grades follow the university's scale. The course rubric is in
`projects.md`; studio rubrics are in each unit.

## Weekly rhythm

- **Seminar (3 h):** close reading; one student presents the technical paper, one the design or social-science text; discussion targets the connection between them.
- **Studio (3 h):** build and test exactly one interface decision; critique in pairs; record the decision.
- **Reflection (1 page):** what the design communicates, what it hides, what changed.

## Policies

- **Collaboration.** Discuss readings and ideas freely. Code and written artifacts are individual unless a studio is assigned as a pair; name collaborators in a header.
- **AI assistance.** Allowed for drafts, code scaffolding, and critique, with a disclosure of what was used and a verification step. Fabricated citations are a failure regardless of tool. The final defense is oral and unaided.
- **Human subjects.** Any test with people outside the class needs consent and a one-page protocol approved by the instructor; no scraping classmates' private data.
- **Accessibility.** Materials are screen-reader-friendly, captioned where video exists, and available in alternative formats. Ask for accommodations through the standard office.
- **Late work.** Three free late days per term; beyond that, 10% per day, with the usual exceptions for documented reasons.
- **Attribution.** Every claim from a source is cited; every image is licensed or generated and labeled.

## Scope and level

The course is designed to be teachable at the level of an advanced
undergraduate or master's seminar in computer science, information science,
media studies, design, or STS, and at the level of a senior studio in a
design school. It makes no affiliation claim with any institution. The
intended depth is set by the work, not by a logo: proofs are derived, papers
are read in the original, systems are built, and claims are audited against
public evidence.

## Required stance

- Every control earns its presence.
- Every feed state tells the truth.
- Every rule is legible to the person it shapes.
- Every case states what the public record shows and what it does not.
