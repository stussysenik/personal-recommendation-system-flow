# Studios and final project

> Eight studios, one final project, one rule: every deliverable must be checkable by someone who was not in the room.

## Studio culture

A studio is a working session, not a lecture with chairs. The rhythm is:

1. **Brief (10 min).** The instructor states the constraint and the critique criteria.
2. **Make (90 min).** Individual or pair work, with the instructor circulating.
3. **Pin-up (50 min).** Three to five minutes per group, then structured critique.
4. **Revise (30 min).** One concrete change, made in the room.
5. **Hand in (10 min).** The artifact and a one-paragraph reflection.

Critique rules: no praise sandwich, no "I like it", no critique of taste. Each comment names the criterion, the evidence, and a proposed change. The author answers with "agree", "disagree because…", or "not yet: what would make it testable?".

Every studio is assessed on the same five criteria, with the descriptors specific to the brief:

| Criterion | Emerging | Competent | Strong |
|---|---|---|---|
| Observation | Generic | Specific elements | Sees what the system does not say |
| Analysis | Names the obvious | Distinguishes plausible from proven | Ties a claim to a mechanism |
| Critique | Opinion | Criterion + evidence | Testable alternative with a trade-off |
| Honesty | Conflates known and guessed | Separates them | Names what evidence would settle it |
| Craft | Hard to follow | Clear | A stranger can navigate it |

## The eight studios

| # | Studio | Brief, in one sentence | Core artifact |
|---|---|---|---|
| 1 | Feed teardown | Annotate a feed you use: affordances, signifiers, feedback, signals, one hidden thing and one honest thing | Annotated screen + signal table + 300-word memo |
| 2 | Signal inventory and event schema | Design the minimum event schema that would let you estimate relevance without position bias | Schema table + privacy memo |
| 3 | Rule chain and scoring notebook | Build two scorers and a hybrid on the sample catalog; evaluate on a temporal split with a baseline | Runnable notebook + results table + explanation |
| 4 | Parameter lab | Build one control that visibly changes the feed; measure its sensitivity; remove one control and defend the removal | Interactive prototype + Jaccard curve + rationale |
| 5 | Metric audit | Trace one real product metric from construct to measurement; name three gaming paths and a better dashboard | One-page audit + 5-minute talk |
| 6 | Refreshable feed | A stateful feed with a seen set, diversity, exploration, and idempotent refresh | Prototype + state diagram + trace table |
| 7 | Pool simulation and consequence memo | Simulate a content pool under two policies; measure amplification and effective items; name one audit | Pool JSON + script + amplification table + memo |
| 8 | Design position and defense | Two pages on what a personal feed should optimize, with frameworks, trade-offs, red lines, governance, counter-case | Position paper + diagram + 10-minute defense |

Full briefs, constraints, and problem sets live in each unit page under `units/`.

## Final project

### The ask

Design, build, and evaluate a small personal recommendation system, and write an account of what it does, to whom, and what it cannot see. The project is the course in one artifact: a real system, an honest evaluation, and a position.

### Two project tracks

Pick one in week 6:

**Track A · The feed.** A working feed over a provided or collected catalog (at least 20 items; the course catalog has 20), with candidate generation, ranking, a slate step, controls, and logging. Evaluate with an offline protocol and a small user study.

**Track B · The control.** A deep study of one interaction: a control surface, an explanation panel, an audit tool, or a measurement instrument. Use the course feed or a real product (ethically, with consent and without scraping protected data). Evaluate with a user study and a technical analysis.

### Milestones

| Week | Milestone | Deliverable | Weight |
|---|---|---|---|
| 6 | Proposal | 1 page: track, data, question, evaluation plan | 5% |
| 8 | Related work | 1 page: 5 sources, what each gives, how yours differs | 5% |
| 10 | Working prototype | Runs end to end, even if bad | 10% |
| 13 | Evaluation draft | Metrics, study protocol, early results | 10% |
| 15 | Final artifact + paper | 6–10 page paper, code, demo | 60% |
| 16 | Presentation | 10 minutes: demo, claim, limit | 10% |

### Data rules

- Use public datasets (MovieLens, Last.fm, a small news sample) or a catalog you create.
- If you study people: informed consent, no deception without approval, minimize collection, delete raw data at the end of the term, report only aggregates.
- Never scrape a platform in violation of its terms, and never collect another person's data without consent.
- If you use an LLM in your pipeline, say which model, for what, and how you checked its output.

### Paper structure

```
Abstract            one paragraph: problem, method, finding, limit
1 Introduction      the question, why it matters, contribution
2 Related work      five sources minimum, engaged not listed
3 System            architecture, data, model, controls, diagram
4 Evaluation        protocol, metrics, baselines, study design
5 Results           tables and figures, with a baseline in each
6 Discussion        three lenses, what surprised you
7 Ethics            stakeholders, harms, mitigations, what you refuse
8 Limits            what the evaluation cannot show
9 Conclusion
References          verified, consistent style
Appendix            prompts, survey instrument, code map
```

### Final project rubric

| Criterion | Weight | What strong looks like |
|---|---|---|
| Question and framing | 10% | A precise question, a reason it is not already answered, a named theory of value |
| System | 20% | Runs end to end; the design choices are justified by a failure they fix |
| Evaluation | 25% | Temporal or proper split, baselines, honest statistics, a user study where claimed |
| Three-lens analysis | 20% | Technical, HCI, and social/ethical claims each grounded in their own evidence |
| Ethics and limits | 10% | Stakeholders named, harms mitigated, limits that follow from the method |
| Writing and craft | 10% | A stranger can reproduce the result; figures carry their evidence |
| Presentation | 5% | Demonstrates, does not summarize; answers questions with evidence |

### What fails

- A model with no baseline.
- A user study with no consent or no protocol.
- A metric with no construct.
- An ethics section that is a paragraph of good intentions.
- A paper that claims more than the evaluation can show.

### Presentation day

Ten minutes: 2 for the question, 4 for the demo, 2 for the result, 2 for the limit. Three questions from the class and one from the instructor. The best presentations are the ones where the limit is stated by the presenter before the audience asks.
