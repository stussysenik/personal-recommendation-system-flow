# Instructor guide

> What this course asks of a teacher, and how to run it without losing the thread: attention is the interface, evidence has layers, and every claim ends with its limit.

## Who this is for

An upper-level undergraduate or master's seminar, 12–40 students, with a studio component. Assumed: one programming course, one course in probability or linear algebra (`foundations.md` covers the other), and willingness to write. No prior recommender-systems course is assumed. The course is hard on purpose; the depth comes from derivation and evidence, not from jargon.

## What students need

- Python (NumPy, pandas, scikit-learn; PyTorch optional for the final project) or an equivalent.
- A notebook environment (Jupyter, Colab, or local).
- Access to the sample catalog and interaction log in `site/course/data/` once the site is built.
- Readings: most are free online or available through a library. No single textbook is required; the annotated list in `readings.md` is the shelf.

## The weekly rhythm (16 weeks: two weeks per unit for Units 1–6, one each for Units 7–8, midterm in week 9)

| Week | Seminar | Studio | Due |
|---|---|---|---|
| 1 | Unit 1 lecture 1 | Studio 1 launch | — |
| 2 | Unit 1 lecture 2 | Studio 1 critique | Studio 1 |
| 3 | Unit 2 lecture 1 | Studio 2 launch | PS 1 out |
| 4 | Unit 2 lecture 2 | Studio 2 critique | Studio 2, PS 1 |
| … | … | … | … |
| 9 | Midterm (after Unit 4) | — | Midterm |
| 16 | Final presentations | — | Final project |

For a quarter system (10 weeks), merge the two lectures of each unit into one 3-hour block and drop Units 7–8 to electives, or run the course as Units 1–4 + final project. The short-course version keeps Units 1, 4, 5, and 8.

## The 90-minute lecture shape

Used in every unit:

1. **Concrete opening (10 min).** One real product, one screenshot, one question. No definitions yet.
2. **Work the example (20 min).** Derive the core on the board with the students, not for them. Numbers first.
3. **The formal core (20 min).** Definitions, one proposition with proof, one counterexample.
4. **Applied case (15 min).** The case from the unit, read with the three lenses.
5. **Complication (15 min).** The strongest counterargument to what you just taught, stated fairly.
6. **Check and assign (10 min).** Two questions answered by a show of hands; the problem set and the studio brief.

Write the claim of the lecture on the board at the start and leave it there. The students should be able to say what the lecture was arguing.

## Teaching this for the first time

The shortest path that is still the course:

1. **Teach Units 1–2 first, then Problem Set 1.** Unit 1 (`units/01-attention-as-interface.md`) sets the frame: attention is the interface. Unit 2 (`units/02-signals-and-feedback.md`) gives the loop that every later unit reuses. Doing PS1 after both, not after each, shows students that the ideas compose.
2. **Read before you teach:** `syllabus.md`, `voice.md`, `foundations.md`, then the two unit pages. `voice.md` is short and it is what keeps the class discussing rather than listening.
3. **Do PS1 yourself, all twelve problems**, before the week you assign it. `solutions.md` is a model answer, not a key: several problems have more than one good answer and the set rewards the argument.
4. **Pick one case for the first two weeks** from `case-studies.md` and carry it through both units. The same product read twice with different lenses is the habit the course builds.
5. **One studio, not three.** The first studio should be Studio 1, the feed teardown in `projects.md`: annotate a feed the students already use. They need to see a full loop (question, data, finding, caveat) before the open-ended work starts.
6. **Assign readings in tiers.** Core and design/critique for everyone, technical for the engineers. Ten pages read closely beat sixty skimmed.

What not to do in the first run: do not lecture all eight units before the first problem set, do not assign every reading, and do not grade the studio on polish. The course is built so that units 7–8 land only after the earlier machinery exists.

## Planning the semester

- Week 0: read `syllabus.md`, `voice.md`, `foundations.md`, and the unit you are teaching first.
- Before each unit: skim the unit page's problem set and do at least two problems yourself. Problems that look easy on paper often expose an ambiguity.
- Assign readings in tiers: core for everyone, technical for the engineers, design/social for everyone. Do not assign all of it.
- Keep a running "questions we could not answer" board. Several are genuinely open; treat that as the point, not a failure.

## Common misconceptions, by unit

| Unit | Misconception | The correction |
|---|---|---|
| 1 | "The feed is the algorithm." | The interface and the ranking are separate layers; the same model in a different surface behaves differently. |
| 1 | "More content is more value." | Attention is bounded; beyond the budget, supply raises the cost of stopping. |
| 2 | "Clicks measure relevance." | Clicks measure examination × relevance × click noise. |
| 2 | "Dwell time measures satisfaction." | It measures attention, which may be idle. |
| 3 | "Higher RMSE means better recommendations." | Rating accuracy and ranking quality are different objectives. |
| 3 | "Deep models always beat MF." | Check the baseline; EASE and tuned MF often win on small data. |
| 4 | "An explanation is a control." | Explanations inform; controls change. Scrutability requires editability. |
| 5 | "A significant A/B test is a true result." | Power, peeking, and multiple comparisons manufacture significance. |
| 5 | "Fairness is one metric." | The impossibility theorem: choose a criterion and defend it. |
| 6 | "RL is the sophisticated bandit." | Most production "RL" is bandits with context and better rewards. |
| 7 | "The algorithm radicalized people." | Exposure, consumption, and effect are different claims with different evidence. |
| 8 | "Ethics is a section at the end." | Every earlier unit encoded a value judgment; Unit 8 names them. |

## Facilitating discussion

- Pose a question with a strong answer and a strong counter-answer; ask for the best version of each.
- Use round-robin for the first five minutes so the same three voices do not fill the room.
- When a student gives an opinion, ask for the evidence; when they give a number, ask for the construct.
- End by writing down what the class decided and what it could not.

Five good openers per unit are in the unit pages under "Seminar discussion". Pick two, not five.

## Running the studios

- The brief is a constraint, not a suggestion. Enforce the artifact count and the length.
- Circulate; do not solve the studios yourself. A 30-second question that unblocks a pair is worth more than a 5-minute demonstration.
- In critique, use the four-move structure: describe, interpret, evaluate against a criterion, propose. Model it once, then require it.
- Insist on the "honest limits" line in every teardown and paper. It is the most transferable habit in the course.

## Grading calibration

Use the rubrics in the unit pages. For consistency:

- Grade one artifact from each level blind, then calibrate the rest against those anchors.
- Reward a correct limit statement even when the work is incomplete; penalize an overclaim even when the work is polished.
- For computations, grade the method and the arithmetic separately.
- For essays, the strongest work answers its own counter-case. The weakest states a preference and stops.

## Materials, technology, accessibility

- Slides are optional; the board is not. Derive in front of students.
- Live demos: keep one simple app for the whole term, and have a screenshot fallback for every demo.
- Caption all videos; provide alt text for screenshots; use high contrast; give the readings in accessible formats (most are HTML or PDF with text).
- For the studio, allow verbal and sketched deliverables with a written one-page equivalent.
- Record lectures only with consent and only if there is a plan for access (captions, transcripts).

## AI use

The policy is in the syllabus. In practice:

- Allowed: brainstorming, code assistance that the student can explain and test, editing for clarity.
- Not allowed: generating a teardown of an app the student did not use, an essay without attribution, or code the student cannot reproduce.
- Require a short "AI contribution statement" in the final paper: what was used, for what, and how it was checked.
- The student is responsible for every claim, including the ones a model helped write.

## Integrity and human subjects

- Studio teardowns use public interfaces; no scraping behind a login, no collecting other people's posts.
- Any study with people needs consent, minimum data, secure storage, and deletion at the end of the term. A one-page protocol is enough at this scale; follow your institution's rules.
- Cite every source, including blog posts and datasets, with a date for platform claims.

## Variants

| Variant | How |
|---|---|
| Engineering-heavy | Add the full problem sets, require the PyTorch track, drop two design readings per unit |
| Design-heavy | Add a critique week, replace two problem sets with teardowns, keep the computation studios |
| Research seminar | Drop studios 1–2, require a replication of one paper's main figure |
| Short course (4 weeks) | Units 1, 4, 5, 8, one studio each, final position paper instead of the project |
| Self-study | The unit pages are self-contained; do the studio, then read the rubric and revise once |

## What this course is not

It is not a production-ML bootcamp, and it does not teach you to deploy a recommender at scale. It is a course about judgment: what a system claims, what it measures, who it serves, and what it cannot see. The engineering is real, but it is in service of the argument.
