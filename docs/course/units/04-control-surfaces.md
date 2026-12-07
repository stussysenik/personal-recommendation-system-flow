# Unit 4 · Control Surfaces

> A control is a promise: if I change this, something I can see will change. A control that cannot keep that promise is a lie with a slider attached.

| | |
|---|---|
| Weeks | 7–8 |
| Seminar | 3 h + 3 h studio |
| Studio | Parameter lab |
| Prerequisites | Units 1–3; Norman ch. 1–2 |
| Assessment | Studio 4, Problem Set 2 (second half), midterm feed critique |

## Overview

This unit is the hinge of the course: the model meets the person. We study the interface elements through which a user can inspect, understand, and steer a recommender, and we test them honestly. Most personalization interfaces fail in one of three ways: the control changes nothing visible, the explanation is decorative, or the default is the only real choice.

The technical content is sensitivity analysis. If a control changes a weight, does the ranking change? By how much? Which items flip, and at what threshold? A control whose range never crosses a decision boundary is theater. A control whose effect is non-monotonic is confusing unless the preview shows it. We will compute both.

The applied thread: Spotify's taste profile, YouTube's "Not interested", Instagram's Following/For You tabs, Netflix's profile controls, iOS Screen Time, and the DSA's non-personalized option.

## Learning objectives

By the end of this unit you can:

1. Apply Norman's gulfs of execution and evaluation to a real feed control and name which gulf it fails.
2. Distinguish transparency, scrutability, and explainability, and say which one a given UI provides.
3. Compute ranking sensitivity to a weight change, including the flip thresholds and the top-k Jaccard.
4. Design a "why am I seeing this" panel with honest fields and named failure modes.
5. Design an audit of a control from the outside, with a stated limit on what the audit can conclude.
6. Remove a control that does not survive a real use case, and defend the removal.

## Key questions

- What does a person need to see in order to *steer* a feed rather than merely adjust it?
- Is an explanation that changes nothing better than no explanation?
- Which controls should exist, which should be defaults, and which should be absent?
- Can an outside researcher ever know whether "Not interested" works?

## Reading map

Required:

- [R4-1] Don Norman, *The Design of Everyday Things*, ch. 4. Mapping, constraints, discoverability, feedback.
- [R4-2] Ben Shneiderman, "Direct Manipulation: A Step Beyond Programming Languages" (*IEEE Computer*, 1983).

Technical and HCI:

- [R4-3] Nava Tintarev and Judith Masthoff, "A Survey of Explanations in Recommender Systems" (2007).
- [R4-4] Jonathan Herlocker, Joseph Konstan, John Riedl, "Explaining Collaborative Filtering Recommendations" (CSCW 2000).
- [R4-5] Mike Ananny and Kate Crawford, "Seeing Without Knowing: Limitations of the Transparency Ideal" (*New Media & Society*, 2018).
- [R4-6] Christian Sandvig et al., "Auditing Algorithms: Research Methods for Detecting Discrimination on Internet Platforms" (ICA 2014).

Law and design:

- [R4-7] Sandra Wachter, Brent Mittelstadt, Chris Russell, "Counterfactual Explanations Without Opening the Black Box" (*Harvard Journal of Law & Technology*, 2018).
- [R4-8] Harry Brignull et al., *Deceptive Patterns* (2023), ch. on privacy and consent.
- [R4-9] EU Digital Services Act, Articles 27, 28, 38 (recommender transparency, advertising transparency, non-personalized option). Read the articles, not only the commentary.

## Lecture

### 4.1 The two gulfs

Norman's model of action:

```
goal -> intention -> action sequence -> execution
        (gulf of execution)          (gulf of evaluation)
        <- perception <- interpretation <-
```

For a feed control:

- **Gulf of execution:** I want fewer upsetting posts. Where is the control? What is it called? Does "Show fewer like this" mean the topic, the author, or the format?
- **Gulf of evaluation:** I moved a slider. Did the feed change? How would I know? The preview, the count, the before/after list are the answer.

A control fails if it does not name its scope (execution) or does not show its effect (evaluation). The commonest failure is a settings page with a toggle and no feedback.

### 4.2 Direct manipulation and its limits

Shneiderman's principles: continuous representation of the object, physical actions instead of complex syntax, rapid incremental reversible operations whose effect is immediately visible.

A feed is not a document, but the principles apply:

- **Continuous representation:** the ranked list is the object; show it.
- **Physical action:** drag to reorder, swipe to dismiss.
- **Immediate, reversible feedback:** the item moves now; undo is one tap.

The limit: the object is a model of taste, not a geometric figure. You can drag a card, but you cannot drag "less of this but keep my friends". Direct manipulation works for the *slate*, not for the *model*. Model control needs language, examples, and comparison.

### 4.3 What a control must show

A defensible control has four parts:

1. **Current value.** Not "balanced" but `novelty 0.3, depth 0.7`.
2. **Effect.** What changes in the next refresh, ideally a preview.
3. **Reason.** Why this control exists and what it trades off.
4. **Reversibility.** Undo, reset, and a record of what changed.

The anti-pattern: a slider labeled "Recommended for you" from "Less" to "More". Less what? More of what? At what cost? It changes a number nobody can see and produces an outcome nobody can attribute.

### 4.4 Explanations

Tintarev and Masthoff list seven aims: transparency, scrutability, trust, effectiveness, persuasiveness, efficiency, satisfaction. They conflict. A persuasive explanation is not a transparent one.

Four explanation types, with honest strengths:

| Type | Example | Strength | Failure |
|---|---|---|---|
| Feature attribution | "Because you watched sci-fi" | Concrete | Correlational; can be wrong |
| Example-based | "Because you liked X" | Verifiable by the user | Reveals the neighbor, not the reason |
| Counterfactual | "If you had skipped X, Y would be first" | Actionable | Implausible worlds; hard to compute |
| Conversational | "Why this?" → a dialogue | Flexible | Unfaithful rationalization; cost |

**Faithfulness** is the technical question: does the explanation reflect the model that produced the ranking? An explanation generated by a different model, or by an LLM that was not shown the weights, may be fluent and false. Test by perturbation: change the cited feature and see whether the score changes as claimed.

### 4.5 Scrutability and mixed-initiative

Scrutability: the person can inspect and *edit* the system's model of them. Examples: Spotify's taste profile, Netflix's viewing history, YouTube's watch history. The design questions:

- Can I see the model, or only my raw history?
- Can I delete one entry, correct one entry, or only clear everything?
- Does the change persist, and does it affect the next session?
- Is the displayed model the one that actually ranks me, or a summary?

Mixed-initiative: the system proposes, the person disposes. A good control sequences this: the system shows its guess, the person corrects it, the system shows the corrected result.

### 4.6 Defaults, friction, and attention settings

Defaults are the most powerful control because most people never change them. The ethical test: would the person choose the default if they saw it?

Attention settings (notification controls, time limits, quiet modes) are controls over the *session*, not the *ranking*. They matter because the feed's cost is paid in time. Apple Screen Time and Android Digital Wellbeing are the mainstream implementations. Their critique: the app that is limited also controls the limit screen, and the friction is often one tap away from removal.

### 4.7 Auditing a control from outside

Sandvig et al. catalog audit methods:

| Method | How | Limit |
|---|---|---|
| Code audit | Read the source | Only if published; may not match production |
| Scraping audit | Collect outputs at scale | Personalization requires many personas |
| Sock-puppet audit | Controlled accounts | Needs accounts, violates ToS in some cases |
| Field experiment | Real users, randomized | Costly; consent |
| Crowdsourced audit | Many volunteers | Heterogeneous behavior |
| Noninvasive | User-side data donation | Self-selection |

For "Not interested", the outside audit is genuinely hard: you must control for history, position, time, and the item's own popularity. State the limit instead of overclaiming.

### 4.8 Sensitivity: when a control actually controls

Let items have feature vectors `φ(i)` and the score be `s_w(i) = w·φ(i)`. The order of `i` and `j` flips exactly when:

```
w · (φ(i) − φ(j)) = 0
```

That is a hyperplane through the origin in weight space. A slider traces a line through that space. The control changes the ranking only where the line crosses a hyperplane.

**Worked example.** Items `i1 = [1, 0]`, `i2 = [0, 1]`, `i3 = [0.8, 0.4]`, slider `w = [t, 1 − t]`, `t ∈ [0, 1]`.

```
s1 = t,  s2 = 1 − t,  s3 = 0.8t + 0.4(1 − t) = 0.4 + 0.4t
```

Flip points:

```
i1 = i2   at t = 0.5
i1 = i3   at t = 2/3
i2 = i3   at t = 3/7 ≈ 0.429
```

The order regions:

| `t` range | Order | Check at a point |
|---|---|---|
| `[0, 0.429)` | i2 > i3 > i1 | `t = 0.3`: 0.7 > 0.52 > 0.3 |
| `(0.429, 0.5)` | i3 > i2 > i1 | `t = 0.45`: 0.58 > 0.55 > 0.45 |
| `(0.5, 0.667)` | i3 > i1 > i2 | `t = 0.6`: 0.64 > 0.6 > 0.4 |
| `(0.667, 1]` | i1 > i3 > i2 | `t = 0.8`: 0.8 > 0.72 > 0.2 |

The middle item wins only in the middle. A user who drags to an extreme gets a specialist, not a "more balanced" feed.

Top-k overlap measures the same thing for `k > 1`:

```
Jaccard@k(A, B) = |top_k(A) ∩ top_k(B)| / |top_k(A) ∪ top_k(B)|
```

Plot `Jaccard@k` against the slider. A flat line means the control does nothing visible.

## Formal core

**Definition (sensitivity).** The flip set of weights `w` for pair `(i, j)` is `{w : w·(φ(i) − φ(j)) = 0}`. The ranking is locally constant on each open region of weight space cut by these hyperplanes.

**Proposition 1 (margin bound).** If `|w·(φ(i) − φ(j))| ≥ m` for all adjacent pairs in the top-k and for the pair `(k, k+1)`, a perturbation `Δw` with `‖Δw‖·max_ij ‖φ(i) − φ(j)‖ < m` cannot change the top-k. *Proof:* the score change is at most `‖Δw‖·‖φ(i) − φ(j)‖` by Cauchy–Schwarz, which is below the margin. ∎

Consequence: report the margin. A slider whose entire range produces `Δscore < m` is inert.

**Counterfactual explanation as optimization.**

```
min_δ ‖δ‖  subject to  s(i + δ) > s(j) + margin
```

For a linear score, the closed form is `δ = (margin + s(j) − s(i)) · w / ‖w‖²`. It is the nearest point on the separating hyperplane. Two cautions: the nearest counterfactual may be implausible (change an immutable feature), and the explanation is only as faithful as the model.

**Worked counterfactual.** At `w = [0.5, 0.5]`, `i1` scores 0.5 and `i3` scores 0.6. To make `i1` beat `i3` with margin 0, move `i1` by `δ = 0.1 · [0.5, 0.5] / 0.5 = [0.1, 0.1]`, giving `i1 = [1.1, 0.1]` with score `0.6`. Ties are fragile; use a margin.

**Calibration of confidence displays.** If a UI shows "72% match", it must be calibrated on held-out data, or it must say "score" rather than "probability". A monotone transform of a score is not, without calibration, a probability.

## Applied case studies

### Case 4.1 · Spotify's taste profile

**What it is.** A privacy-page view of inferred music preferences, derived from listening history.

**Public record.** Spotify's privacy documentation describes categories inferred from content consumed and states whether they are used for personalization or ads. The exact taxonomy changes.

**Design lesson.** Showing a *summary* is not scrutability. If I cannot correct an inference ("I listened to that once for a class"), the display is transparency without control. The next design step is editability, not more charts.

**What we do not know.** Whether the displayed profile is the model that ranks, or a post-hoc summary. That distinction is the whole question.

### Case 4.2 · YouTube's "Not interested" and "Don't recommend channel"

**What it is.** Two granularity levels of negative feedback.

**Public record.** YouTube's help documentation describes both controls and states that they affect recommendations. The 2016 recommender paper describes a ranking model over watch history; it does not describe these controls.

**Design lesson.** The pair is a model of intent: dislike this *video* vs dislike this *source*. Good controls offer the right granularity. Missing granularities ("not at this time of day", "not in this context") are the next design space.

**What we do not know.** The effect size, the time constant, and whether the control is honored across surfaces. Independent audits are limited.

### Case 4.3 · Instagram's Following / For You tabs

**What it is.** An explicit two-mode interface: people you follow vs recommendations.

**Public record.** The company announced the chronological Following and Favorites feeds in March 2022; the Home feed's header now reads "For you". Instagram describes Following and Favorites as chronological, newest first, which is not the same as uncurated: they still show only what you chose to follow.

**Design lesson.** A tab is a control over *provenance*, not over *parameters*. It answers "where did this come from?" and leaves "why this order?" unanswered.

**What we do not know.** The ranking signals and weights behind Home, and how much recommended content from unfollowed accounts is blended into it.

### Case 4.4 · Netflix's profile and viewing controls

**What it is.** Profiles, viewing history, "Remove from Continue Watching", thumbs.

**Public record.** Netflix's help center describes each. The thumbs replaced stars in 2017.

**Design lesson.** The most effective personalization control is often *data correction* (remove a title you watched for a friend), not *model tuning*. People understand "that isn't me" better than "increase diversity weight".

**What we do not know.** How strongly each correction propagates.

### Case 4.5 · The DSA's non-personalized option

**What it is.** Article 38 of the EU Digital Services Act requires very large platforms to offer a recommender option that is not based on profiling.

**Public record.** The regulation's text is public. Implementations vary by platform and are supervised by the Commission, independently audited under Art. 37, with data access for vetted researchers under Art. 40.

**Design lesson.** A legal right to an alternative creates a design question: how good is the non-profiled feed? If it is deliberately worse, the "choice" is coerced. Regulation of a control is not regulation of its quality.

**What we do not know.** The comparative quality of the two modes on each platform, and how many people use the alternative.

## Studio 4 · Parameter lab

**Brief.** Build one control that changes a feed visibly, and defend its existence.

**Constraints.**

- The control must show its current value, its effect (a live preview or before/after), and one sentence of reason.
- It must be reversible, with a reset.
- Compute or measure the sensitivity: which items flip, at what values, and the top-5 Jaccard across the range.
- Include one control you removed and why.

**Deliverables.**

1. Working page or prototype (can be static HTML + JS).
2. Sensitivity table: weight values, order, Jaccard@5.
3. 300-word rationale: the use case, the trade-off, the removal.

**Critique criteria.** Does the control change what it claims? Is the effect attributable? Is the removal argued, not performed?

## Problem set 4

**P4.1 (Sensitivity, compute).** Items `i1 = [1, 0]`, `i2 = [0, 1]`, `i3 = [0.8, 0.4]`, `w = [t, 1 − t]`. Find all flip points and the order in each region. Where is `i3` first?

**P4.2 (Jaccard, compute).** Ranking A top-5 = {1, 2, 3, 4, 5}, B = {2, 3, 5, 6, 7}. Compute Jaccard@5. Interpret it for a user who moved a slider.

**P4.3 (Counterfactual, compute).** `w = [0.6, 0.4]`, `i = [0.5, 0.5]`, `j = [1, 0]`. Find the nearest `δ` (L2) such that `s(i + δ) > s(j)`. Is the counterfactual plausible as advice?

**P4.4 (Critique a control).** Screenshot three controls from one app's settings. For each: current value shown? effect shown? reason given? reversible? Which gulf does it fail?

**P4.5 (Design a "why" panel).** For the course builder demo, design the panel that appears when a person taps "Why this?". List every field, the data source, and one way each field could be wrong.

**P4.6 (Audit design).** Design an external audit of whether "Not interested" changes future recommendations. State the personas, the randomization, the outcome, the confounds, and what you could still not conclude.

**P4.7 (Essay, 500 words).** "Transparency is not scrutability." Argue with one example from this unit and one counterexample where transparency was enough.

**Hints.** P4.1: solve each pairwise equality. P4.3: project the gap onto `w`.

## Seminar discussion

1. Shneiderman wrote about direct manipulation of documents. What is the "object" in a feed, and can it be manipulated directly?
2. Ananny and Crawford argue transparency is limited. What would a *useful* explanation look like given their critique?
3. Which is more honest: no control, or a control that does little? Defend.
4. Should the DSA require not just a non-profiled option but a *good* one? What would "good" mean, and who decides?
5. Is a taste profile that you cannot edit a mirror or a verdict?

## Reflection

One page: describe a control you use that you now believe is theater. What evidence changed your mind?

## Assessment rubric (Studio 4)

| Criterion | Emerging | Competent | Strong |
|---|---|---|---|
| Control | Moves a number | Changes the feed | Effect is attributable and reversible |
| Sensitivity | One setting | Range with flips | Jaccard curve and margin bound |
| Explanation | A label | Value + effect + reason | Names what it cannot explain |
| Removal | Not addressed | One removed | Argued with a real use case and a cost |
| Craft | Broken states | Honest states | Empty, loading, error, and undo all honest |

## Further reading

- Ben Shneiderman, *Human-Centered AI* (2022), ch. on control and oversight.
- F. Maxwell Harper and Joseph Konstan, "The MovieLens Datasets: History and Context" (2015), for how to run a controlled study.
- Saleema Amershi et al., "Guidelines for Human-AI Interaction" (CHI 2019), the 18 guidelines.
- Jonathan Dodge et al., "Explaining Models: An Empirical Study of How Explanations Impact Fairness Judgment" (IUI 2019).
- Guy Shani and Asela Gunawardana, "Evaluating Recommendation Systems", in the *Recommender Systems Handbook*, for study and evaluation design.

## Terms introduced

Gulf of execution · gulf of evaluation · affordance · mapping · direct manipulation · incremental reversible action · transparency · scrutability · explainability · feature attribution · example-based explanation · counterfactual explanation · faithfulness · mixed-initiative · default · friction · attention setting · code audit · scraping audit · sock-puppet audit · field experiment · sensitivity · flip point · Jaccard@k · margin · calibration
