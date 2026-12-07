# Unit 1 · Attention as Interface

> A feed is not a list with a model behind it. It is a designed surface that allocates a scarce resource: the next minute of a person's life.

| | |
|---|---|
| Weeks | 1–2 |
| Seminar | 3 h + 3 h studio |
| Studio | Feed teardown |
| Prerequisites | None; read `voice.md` and §1–2 of `foundations.md` |
| Assessment | Studio 1 (25% of studio total), Problem Set 1 (half of PS1) |

## Overview

Every recommendation system ends in the same place: a rectangle of pixels that a person can look at, skip, or touch. The model is invisible; the interface is the product. This unit builds the vocabulary for treating that interface as a designed object and for measuring attention honestly.

We begin with a simple claim: **the feed's job is to spend attention, and attention is finite.** From that claim follow most of the interesting questions. Where does the eye go? What does a position mean? When does a control help? When does an animation take more than it gives? When is a "personalized" experience actually an editorial one in disguise?

The unit also builds the pipeline vocabulary the rest of the course uses: candidates, ranking, re-ranking, presentation, logging. You will not train a model this week. You will learn to see the whole machine, and to say precisely which part you are looking at.

## Learning objectives

By the end of this unit you can:

1. Draw the five-stage feed pipeline and name what crosses each boundary.
2. Explain position bias with a model, and design an experiment that estimates it.
3. Apply Hick–Hyman and Fitts's law to a concrete interface decision and state when they do not apply.
4. Distinguish an affordance, a signifier, and a dark pattern using evidence from a real app.
5. Write a teardown that separates what is documented, what is inferred, and what is unknown.

## Key questions

- Is a feed an interface, an editor, or a slot machine? What changes if you answer differently?
- What does a position on the screen *mean*, and how would you know?
- Which design choices inform a person, and which ones only move them?
- What would an honest attention metric measure?

## Reading map

Required:

- [R1-1] Don Norman, *The Design of Everyday Things*, ch. 1–2. Affordances, signifiers, mapping, feedback.
- [R1-2] Taina Bucher, *If…Then: Algorithmic Power and Politics*, ch. 2. The "algorithmic imaginary": how people imagine what the system knows.
- [R1-3] Herbert A. Simon, "Designing Organizations for an Information-Rich World" (1971). The origin of "attention economy".

Technical:

- [R1-4] Peter Pirolli and Stuart Card, "Information Foraging" (1999). Information scent as the reason a feed's first screen matters.
- [R1-5] Thorsten Joachims et al., "Accurately Interpreting Clickthrough Data as Implicit Feedback" (SIGIR 2005). Why clicks are not relevance.

Design and critique:

- [R1-6] Bill Buxton, *Sketching User Experiences*, ch. 4. The sketch as the record of a decision.
- [R1-7] Harry Brignull et al., *Deceptive Patterns* (2023 update at deceptive.design). A taxonomy you will use in the studio.

Optional, for the long-horizon student:

- Michael Goldhaber, "The Attention Economy and the Net" (*First Monday*, 1997).
- Tim Wu, *The Attention Merchants* (2016), ch. 1–3.

## Lecture

### 1.1 The feed is an interface before it is an algorithm

A feed has five stages, and each has a different owner:

```
candidates  ->  ranking  ->  re-ranking  ->  presentation  ->  logging
(retrieval)     (score)      (constraints)    (slots, UI)      (events)
```

| Stage | Input | Output | Typical failure |
|---|---|---|---|
| Candidates | Entire corpus | A few thousand items | The best item is never retrieved |
| Ranking | Candidates + user | Ordered scores | The score optimizes a proxy |
| Re-ranking | Ordered list | Constrained slate | Diversity or policy ignored |
| Presentation | Slate | Pixels, slots, gestures | The user cannot see the control |
| Logging | Interactions | Events | The log records what the UI made easy |

The interfaces-to-algorithms distinction is not rhetorical. A ranking change and a presentation change can produce the same metric movement while doing different things to a person. "Show me more of what I linger on" is a ranking rule. "Make the like button bigger" is a presentation rule. Both raise likes. Only one is about what the person wants.

**Affordance, signifier, feedback.** Norman's vocabulary, used precisely:

- An **affordance** is what an object can do with an actor's capabilities (a scrollable surface affords scrolling).
- A **signifier** is what tells the actor it can (a cut-off card at the bottom edge).
- **Feedback** is what the object says after the action (the card snaps into place).

A feed with infinite content but no bottom cue has the affordance and hides the signifier. That is a design decision with measurable consequences.

### 1.2 Attention is the scarce resource

Herbert Simon's 1971 formulation is still the cleanest: a wealth of information creates a poverty of attention. The feed is an allocation mechanism over that poverty.

Model attention as a budget. In a session of length `T`, a person can examine `N` items:

```
N ≈ T / (t_exam + t_decide)
```

If `t_exam` is 2 seconds and `t_decide` is 1, a ten-minute session can examine about 200 items. A feed that serves 2,000 cards has served 1,800 that cannot be examined. They still cost retrieval, ranking, and render. They also cost the person the *feeling* of a backlog.

Three consequences:

1. **Ranking is allocation.** The top slot is a decision about a scarce resource, not a neutral sort.
2. **More supply is not more attention.** Beyond the budget, additional items only increase the cost of stopping.
3. **The stopping rule is the product.** Infinite scroll removes the natural stopping cue (the end of the page). The cost is paid by the person; the benefit is captured by the session metric.

### 1.3 The anatomy of a feed request

A request is a distributed system with a latency budget. A typical mobile budget is 200–300 ms before the first screen feels instant, and a p99 budget of about 1 second before abandonment rises.

```
total = network_rtt + queue + retrieval + rank + rerank + render
```

Amdahl's law: if ranking is 20% of the time, optimizing it to zero buys at most 20%. The first place to look is the largest term, not the most interesting one.

Two engineering facts to carry forward:

- **Impression logging is part of the algorithm.** If the client logs a card as seen when it enters the viewport for 500 ms, the training data is a measurement of the UI, not of the person.
- **Optimistic UI hides latency, not work.** The card appears before the server answers; the answer still has to arrive before the next page.

Exercise: measure a real app's time from tap to first content using a screen recording and count the frames. You will often find the perceived speed comes from a skeleton, not from the server.

### 1.4 Presentation effects

The same item, in a different position, gets a different response. The **position-based model** (PBM) writes the click probability as:

```
P(click | item i, position p) = e_p · r_i
```

where `e_p` is the examination probability at position `p` and `r_i` is the relevance of the item (the probability a person who examines it clicks). `e_p` usually decreases with `p`. The **cascade model** makes examination depend on the previous click; the truth is between the two and depends on the interface.

Why this matters:

- Offline data is contaminated by the old ranking. A model trained on clicks learns "what was shown high", not "what is good".
- The naive fix, "just ignore position", does not work. The documented fix is randomization or inverse-propensity weighting (Unit 2).
- Presentation effects are larger than most model gains. A 10% ranking improvement evaluated under a 50% position bias can lose to a button change.

**Worked example.** Ten slots, `e_p = 1 / (1 + 0.3(p − 1))`. Two items with relevance 0.9 and 0.5. If the 0.9 item is first: expected clicks `1·0.9 + 0.769·0.5 = 1.285`. If the 0.5 item is first: `1·0.5 + 0.769·0.9 = 1.192`. The ranking that maximizes expected clicks puts the more relevant item first, but the difference is only 8%, while the difference between slot 1 and slot 5 for the same item is 55%. Position is the bigger lever.

The other classic effects:

- **Serial position.** Primacy and recency; the middle is forgotten.
- **Hick–Hyman.** Reaction time grows with `log₂(n + 1)` choices. Eight equal choices are slower than two groups of four with clear labels.
- **Fitts's law.** Time to a target grows with `log₂(2D / W)`. Thumb-reach zones are not decorative.
- **Variable ratio reinforcement.** Rewards on an unpredictable schedule produce persistent behavior. A pull-to-refresh is a lever; the question is whether the reward is information or merely novelty.

### 1.5 Persuasion, pattern, and dark pattern

A **deceptive pattern** (dark pattern) is an interface that makes a person do something they would not choose with full information. Brignull's taxonomy includes:

| Pattern | Example in a feed | The honest alternative |
|---|---|---|
| Roach motel | Easy to enter, hard to leave | One-tap exit next to one-tap entry |
| Forced action | Must accept personalization to read | A plain chronological or non-personalized mode |
| Nagging | Repeated "turn on notifications" | Ask once, remember the no |
| Privacy Zuckering | Sharing defaults that exceed intent | Least-privilege defaults |
| Confirmshaming | "No thanks, I like missing out" | Neutral decline |
| Disguised ads | Ad styled exactly as an item | Labeled, visually distinct |

The test is not "did it work" but "would the person endorse the action if they saw the mechanism". That is a normative question, and Unit 8 gives it a framework.

## Formal core

**Definition (feed).** A feed is a tuple `(C, S, π, L, R)` where `C` is the candidate set, `S` is the scoring function, `π` is the presentation policy, `L` is the logging function, and `R` is the render function. A recommendation system is the whole tuple; a model is only `S`.

**Proposition 1 (order invariance).** If `φ` is strictly increasing, ranking by `φ(s(u, i))` gives the same order as ranking by `s(u, i)`. Only the order matters for top-k; only calibration matters for thresholds. *Proof:* `s(i) > s(j) ⇔ φ(s(i)) > φ(s(j))` for strictly increasing `φ`. ∎

Consequence: "our model outputs a 0–1 score" is not a claim about probability. If the score is used for a threshold ("show only above 0.8"), calibration is required; if it is used for a sort, it is not.

**Proposition 2 (position-bias identifiability).** Under PBM, clicks are `e_p r_i`. With a single ranking, `e_p` and `r_i` are confounded: any `(e_p / c, c r_i)` gives the same clicks. *Proof:* the product is unchanged for any `c > 0`. ∎

Consequence: you cannot estimate position bias from one ranking. You need randomized positions, multiple rankings, or a click model with assumptions. This is the bridge to Unit 2.

**Attention metric (proposed).** `A = Σ_p e_p · d_p`, where `d_p` is dwell at position `p`. It is honest only if `e_p` is estimated, `d_p` is measured, and the product is not replaced by a proxy like "impressions".

## Applied case studies

### Case 1.1 · Facebook News Feed and the shift to "meaningful social interactions"

**What it is.** The feed that made the algorithmic feed the default interface of the 2010s.

**Public record.** News Feed launched in September 2006. Facebook engineers described EdgeRank (affinity, weight, time decay) around 2010. In January 2018 Mark Zuckerberg announced a shift toward "meaningful social interactions" and away from passive consumption of public content. The 2021 "Facebook Files" (*Wall Street Journal*) reported internal research on teen well-being and on the effects of engagement-based ranking.

**Mechanism.** A ranked list of posts from a social graph, with distribution, engagement, and recency features; the weights changed over time.

**Design lesson.** The product's stated goal, its measured proxy, and its experienced effect are three different things. A company can change the first and the second without changing the third, and the public can see only the first.

**What we do not know.** The exact features and weights at any date; the internal decision process; the size of causal effects on well-being. Say "reported" for the leaks, "published" for the blog posts, and "unknown" for the weights.

### Case 1.2 · Twitter/X and the algorithmic timeline

**What it is.** A reverse-chronological feed that became ranked, then partly open-sourced.

**Public record.** Twitter introduced "while you were away" (2015), an algorithmic timeline (2016), and later tabbed "For You" / "Following" surfaces. In 2023 the company published parts of its recommendation pipeline on GitHub (`twitter/the-algorithm`). Blog posts describe candidate sourcing, ranking models, and filters.

**Mechanism.** Candidate generation from follows and engagement-based sources, a ranking model over engagement probabilities, then heuristics and filters.

**Design lesson.** "Chronological" is also a ranking: it optimizes recency, not relevance, and it has its own biases (it rewards posting volume). The interesting comparison is between objectives, not between "algorithm" and "no algorithm".

**What we do not know.** Whether the published code matches production; the training data; the weights. The repository is a mirror of a moment, not a specification of the live system.

### Case 1.3 · Instagram: Following vs For You

**What it is.** A photo feed that moved from follows to recommendations and now presents two explicit modes.

**Public record.** Instagram announced an algorithmic feed in 2016. In March 2022 it added chronological "Following" and "Favorites" feeds alongside the ranked Home feed, whose header now reads "For you". Adam Mosseri's public statements describe ranking around interest and recency.

**Mechanism.** Graph-based candidates, embedding retrieval, engagement prediction, and a re-ranking layer with policy constraints.

**Design lesson.** Two tabs are an interface response to an algorithmic complaint: they make the choice visible instead of asking the person to trust a hidden default. Whether the choice is real depends on what each tab contains.

**What we do not know.** The ranking signals and weights behind the Home feed, and how much recommended content from accounts you do not follow appears in it.

## Studio 1 · Feed teardown

**Brief.** Choose a feed you use every day. Produce a one-page annotated screen and a 300-word memo.

**Constraints.**

- Annotate at least ten interface elements: what it is, what it affords, what it signals, what feedback it gives.
- Mark every signal the system could plausibly be reading (content, behavior, time, social, device).
- Name one thing the feed hides about itself and one thing it shows honestly.
- Classify one persuasive element using the deceptive-pattern taxonomy, with evidence.
- State what you can and cannot conclude from the outside.

**Deliverables.**

1. Annotated screenshot (or a hand-drawn wireframe with labels).
2. Signal table: signal · where it could come from · what the user would think it means.
3. 300-word memo: describe, interpret, evaluate against one criterion, propose one change.

**Critique criteria.** Observation over opinion; specificity of evidence; a change that is testable; honest limits.

## Problem set 1

**P1.1 (PBM, compute).** Ten slots, `e_p = 0.9^(p−1)`. Items with relevance `[0.8, 0.6, 0.4]`. Compute expected clicks for the order given and for the reversed order. Which is better and by how much?

**P1.2 (Hick–Hyman, apply).** A settings screen offers 12 equally weighted options. Redesign it as three groups of four with labels. Estimate the change in reaction time using `RT = a + b log₂(n + 1)` with `b = 0.15 s`. State two reasons the estimate could be wrong.

**P1.3 (Latency, compute).** A request spends 40 ms queuing, 120 ms retrieving, 80 ms ranking, 20 ms re-ranking, 60 ms network, and 30 ms render. What fraction of the total would ranking have to shrink by to cut total latency 20%? Is that plausible?

**P1.4 (Measurement design).** You want to estimate `e_p` for slots 1–10 without changing the product's ranking. Describe one randomization you could run, its cost, and the assumption it needs. What would you do if randomization is impossible?

**P1.5 (Critique).** Find two feeds that both show "recommended" items. Compare how each one labels, explains, and lets you dismiss an item. Use describe–interpret–evaluate–propose. No praise sandwich.

**P1.6 (Essay, 500 words).** "The feed is the editorial page of the 21st century." Argue for or against, using at least one technical fact from this unit and one design fact. Answer the strongest counter-case.

**Hints.** P1.1: multiply position probability by relevance and sum. P1.3: compute the total first, then solve for the required ranking time. P1.4: think about what randomization breaks.

## Seminar discussion

1. Bucher argues that people imagine the algorithm and act on that imagination. Where in your teardown does the interface invite a wrong imagination?
2. Simon's attention economy is from 1971. What changed: the scarcity, the allocation, or the speed?
3. Is a chronological feed more honest than a ranked one? More useful? What does "honest" mean here?
4. Which of the presentation effects is an ethical issue and which is only a usability issue? Defend the line.
5. If position bias is confounded, what does that imply about the published click-through numbers in product blog posts?

## Reflection

One page: what did the feed communicate that you could not see until you annotated it? What did your annotation communicate to someone else?

## Assessment rubric (Studio 1)

| Criterion | Emerging | Competent | Strong |
|---|---|---|---|
| Observation | Generic labels | Specific elements and states | Sees what the app does not say |
| Signal analysis | Names obvious signals | Distinguishes plausible from legible | Ties a signal to a specific UI affordance |
| Critique | Opinion | Criterion stated, evidence given | Proposes a testable alternative with a trade-off |
| Honesty about limits | Conflates known and guessed | Separates them | Names what evidence would settle it |
| Craft | Hard to read | Clear | A stranger can navigate the page |

## Further reading

- Norman, *The Design of Everyday Things* (rev. ed. 2013), ch. 3–4 for mapping and feedback before Unit 4.
- Eytan Bakshy et al., "Social Influence in Social Advertising" (EC 2012), an early example of large-scale feed experiments.
- Nielsen Norman Group, "Scrolling and Attention" (2018), for eye-tracking evidence on scanning.
- Kate Eichhorn, *The End of Forgetting* (2019), for what a feed does to memory rather than attention.

## Terms introduced

Feed · slot · candidate generation · ranking · re-ranking · presentation · impression · affordance · signifier · feedback · position bias · examination probability · click model · attention budget · Hick–Hyman law · Fitts's law · variable ratio reinforcement · deceptive pattern · optimistic UI · p99 latency
