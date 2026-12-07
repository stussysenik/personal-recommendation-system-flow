# Problem-set solutions

> Model solutions for the eight problem sets. Computational answers show the arithmetic; design answers give one defensible design and name its trade-offs; essay answers give a thesis, the evidence that carries it, and the strongest counter-case. Where a problem depends on a live product, the answer says what to observe and gives an example, not a claim that the interface never changes.

## Unit 1 · Attention as interface

**P1.1 (PBM, compute).** With `e_p = 0.9^(p−1)`, `e_1 = 1`, `e_2 = 0.9`, `e_3 = 0.81`. Expected clicks are `Σ_p e_p r_p`.

- Given order `[0.8, 0.6, 0.4]`: `0.8 + 0.9(0.6) + 0.81(0.4) = 0.8 + 0.54 + 0.324 = 1.664`.
- Reversed order `[0.4, 0.6, 0.8]`: `0.4 + 0.9(0.6) + 0.81(0.8) = 0.4 + 0.54 + 0.648 = 1.588`.

The given order is better by `0.076` expected clicks. The reason is that the largest relevance is multiplied by the largest examination probability; reversing moves the best item to the third position, where only 81% of users examine it.

**P1.2 (Hick–Hyman, apply).** Ungrouped: `RT = a + 0.15 log₂(13) = a + 0.555 s`. Grouped into three groups of four: choosing a group is `log₂(4) = 2` bits and choosing within a group is `log₂(5) = 2.322` bits, so `RT = 2a + 0.15(4.322) = 2a + 0.648 s`.

Counting the `b` term only, grouping is about `0.093 s` **slower**, not faster; it also pays the intercept `a` twice, once per decision, so it is slower still unless `a` is negligible. Labels can still help by improving visual search, reducing errors, and letting people skip groups, none of which Hick's law models. Two reasons the estimate can be wrong: the options are not equally weighted or equally familiar, and the grouped design changes visual search and chunking rather than just the number of alternatives. A third is that each decision has its own intercept and motor time, so `2a` may dominate.

**P1.3 (Latency, compute).** Total `= 40 + 120 + 80 + 20 + 60 + 30 = 350 ms`. A 20% cut is `70 ms`. Ranking is `80 ms`, so it would have to fall to `10 ms`, a `70/80 = 87.5%` reduction.

That is not plausible as a single-stage change unless ranking is precomputed, cached, or replaced by a much cheaper model. A better plan spreads the 70 ms: for example 30 ms from retrieval, 20 ms from ranking, 10 ms from network, and 10 ms from render. The problem is a reminder that the largest stage is not automatically the best place to cut.

**P1.4 (Measurement design).** Randomize the presentation order of the top 10 items for a small traffic slice, uniformly or by adjacent swaps, and log the position and the randomization probability for every impression. With each item appearing in each position often enough, `e_p` is identified up to scale under the PBM assumption that click probability is `e_p r_i`.

- Cost: a temporary relevance loss for the randomized slice, plus the engineering and analysis cost. Start at 1–5% of traffic for two weeks, with a guardrail on session satisfaction.
- Assumption: no item–position interaction; a great item does not get disproportionately more clicks at position 1 beyond `e_p`. If that assumption fails, estimate an interaction or use a richer click model.
- If randomization is impossible: use a click model with item covariates, exploit a UI change or natural experiment, or measure examination with scroll and dwell. State the confounding honestly; do not present one ranking's click curve as `e_p`.

**P1.5 (Critique).** A complete answer includes screenshots and a date. One model comparison:

- **Describe.** A short-video feed labels the surface "For You" but gives no per-item reason; a long-press opens "Not interested", "Hide", and creator controls. A streaming home labels rows "Because you watched X" and "Top picks"; an item menu offers "Not interested" and "Remove from row".
- **Interpret.** The short-video feed treats the item as the unit and behavior as the signal; the streaming home treats the row as the unit and history as the explanation. Both are making an editorial claim about what this person will want.
- **Evaluate.** The short-video feed gives fine-grained control but weak explanation; the streaming home gives a reason but the dismissal may not say whether it affects the item, the row, or the whole taste profile. Both leave the person guessing the scope of their action.
- **Propose.** Put one honest reason on every item ("because you finished X", "similar to Y"), and make dismissal show its scope with an undo. No praise sandwich: the useful part is the scope and the undo.

**P1.6 (Essay).** *Thesis:* the feed is the editorial page of the 21st century in function, but not yet in accountability.

The editorial page is not just a set of opinions. It selects what is worth attention, orders it, frames it, separates advertising from argument, and stands behind it with a masthead and a corrections policy. The feed does the first three at industrial scale. It selects from a pool, orders by predicted engagement, and frames each item with a label, a thumbnail, and a reason. The question is whether it does the last two.

The technical fact is position bias. Under PBM, clicks are `e_p r_i`: the top slot is examined more regardless of quality. A feed's ordering therefore has a causal effect on what a person reads, just as an editor's placement does. Personalization does not make that effect less editorial; it makes the editor a model, and the model's view is learned from behavior. The feed tuple -- candidates, scoring, presentation, logging, render -- is an editorial pipeline with a different author.

The design fact is that controls determine whether the reader can contest the placement. A dismiss button, a why panel, a slider, an undo: these are the corrections policy of the interface. If the why panel says "because you watched X" but the model used a sensitive inference, the correction is false. If dismissal hides the item but not its creator, the reader's correction is narrower than they think. An editorial page also separates news, opinion, and advertising. A feed often blends them: a sponsored post looks like a friend's post, a creator's opinion looks like news, and the ranking that chooses between them is invisible. The separation is not aesthetic; it is what lets a reader assign trust.

The strongest counter-case is that the metaphor overstates intentionality. An editorial page has an editor with a view; a feed is a personalized ranking system, and the "view" is an emergent product of many models and incentives. That is true, and it is why the metaphor should not be used to assign blame to a single author. It does not defeat the analogy; it sharpens it. A second counter-case is that readers choose their feeds, so the feed only reflects demand. But choice happens inside a set the platform constructed, and the ranking still decides what is seen. The modern editorial function is distributed, so the accountability has to be distributed too: model documentation, ad transparency, audit, and a person-facing "why" that is true.

*Conclusion:* keep the editorial metaphor for the function, and reject it for the accountability gap. A feed that shapes attention is doing editorial work; it should be governed like it.

## Unit 2 · Signals and feedback

**P2.1 (IPS, compute).** Assume 200 impressions per slot, the natural reading of "over 200 impressions" for each slot in the table.

| Slot | Propensity `π` | Clicks | Naive rate | IPS `(clicks/200)/π` |
|---|---:|---:|---:|---:|
| 1 | 0.50 | -- | -- | -- |
| 2 | 0.25 | 30 | 0.150 | 0.600 |
| 3 | 0.15 | -- | -- | -- |
| 4 | 0.10 | 5 | 0.025 | 0.250 |

The naive click rate confounds relevance with examination: a lower slot is seen less, so its click rate is pulled down even if the item is equally good. The naive comparison therefore exaggerates the advantage of the top slot. The IPS estimate reweights each impression by `1/π` to undo that.

**P2.2 (Variance).** The weights are `1/π = [2, 4, 6.667, 10]`. With 200 impressions per slot, `Σw = 200(22.667) = 4533.3` and `Σw² = 200(164.44) = 32888.9`, so

`ESS = (Σw)² / Σw² = 624.9`.

The estimator behaves like about 625 equally weighted observations, not 800. Slot 4 carries weight 10: one click there contributes `10/800 = 0.0125` to the average, five times a slot-1 click. Relying on slot 4 is relying on a few highly leveraged events; the variance is large even though the count is 200.

**P2.3 (Click model).** Under the cascade, the first item is always examined. With `r = [0.5, 0.5, 0.5]` and `e_p = 1`:

- Position 1: `P(click) = 0.5`.
- Position 2: `P(click) = (1 − 0.5)(0.5) = 0.25`.
- Position 3: `P(click) = (1 − 0.5)²(0.5) = 0.125`.

The shape is geometric. A click at a later position requires that every earlier item was examined and not clicked, so even constant relevance produces a steep decline. This is why raw click-through rate is not a measure of item quality.

**P2.4 (Schema design).** Minimum event:

```json
{
  "event_id": "uuid",
  "session_id": "uuid",
  "request_id": "uuid",
  "user_id": "pseudonymous-id",
  "item_id": "item-id",
  "event_type": "impression | click | skip | dismiss | save",
  "position": 3,
  "propensity": 0.15,
  "ts": "2026-01-01T12:00:00Z",
  "dwell_ms": 1200,
  "surface": "home-feed",
  "model_version": "rank-2026-01"
}
```

Justification: `position` and `propensity` support position-bias correction and IPS; `session_id`, `event_id`, `ts`, and `request_id` support session sequences, ordering, and de-duplication; `event_type` separates an impression from a click and a skip; `dwell_ms` is a satisfaction signal; `model_version` and `surface` make the log reproducible. `user_id` should be pseudonymous, and sensitive attributes should not be logged just because they are available.

**P2.5 (Privacy threat model).** Three inferences from precise location, swipe times, and message lengths:

1. **Re-identification.** Location plus time can link a record to a home or workplace. Harm: stalking, outing, harassment. Mitigation: coarsen or aggregate location, keep it on-device, add noise, and limit retention.
2. **Attribute inference.** Swipe patterns and message timing can predict sexual orientation, relationship status, or health. Harm: discrimination, blackmail, outing. Mitigation: data minimization, no third-party sharing, purpose limitation, access control, and a ban on using sensitive inferences for ads.
3. **Behavioral prediction.** Message lengths and response times can predict infidelity, depression, or intent to leave. Harm: manipulation, predatory pricing, safety risk. Mitigation: no ad targeting on sensitive predictions, independent audit, and an appeal path.

Re-identification links a record to a person; attribute inference assigns a property to a person or record. They are different failures: a record can be re-identified without any sensitive attribute, and an attribute can be inferred from aggregate data even when no identity is attached.

**P2.6 (Bayesian update).** Prior `Beta(2, 8)`: mean `2/10 = 0.2`. Two saves update to `Beta(4, 8)`: mean `4/12 = 0.333`. One skip updates to `Beta(4, 9)`: mean `4/13 = 0.308`.

The skip moves the mean from `0.333` to `0.308`, about `−0.026`. One observation should not dominate; the prior still carries weight. If the question is "before and after the whole sequence", the answer is `0.2 → 0.308`.

## Unit 3 · The shape of personalization

**P3.1 (Item-item, compute).** From the matrix, `i1 = [1,1,0]`, `i2 = [1,1,1]`, `i3 = [0,1,1]`:

- `sim(1,2) = (1·1 + 1·1 + 0·1) / (√2 √3) = 2/2.449 = 0.816`.
- `sim(1,3) = (1·0 + 1·1 + 0·1) / (√2 √2) = 1/2 = 0.500`.
- `sim(2,3) = (1·0 + 1·1 + 1·1) / (√3 √2) = 2/2.449 = 0.816`.

For a user who liked `i2` and `i3`, the raw score for `i1` is `sim(1,2) + sim(1,3) = 0.816 + 0.500 = 1.316`. If you normalize by the sum of the neighbor similarities, the score is `1.316 / 1.316 = 1.0`; that normalization makes the score a weighted average, not a sum, and it loses the evidence that two neighbors agreed.

**P3.2 (MF, compute).** The old prediction is `x·y + b_u + b_i = (0.5·1 + 1·0.5) + 1.5 + 1 = 3.5`, so `e = 5 − 3.5 = 1.5`.

Simultaneous updates with `η = 0.05`, `λ = 0.1`, using the old values:

- `x₁ ← 0.5 + 0.05(1.5·1 − 0.1·0.5) = 0.5725`.
- `x₂ ← 1 + 0.05(1.5·0.5 − 0.1·1) = 1.0325`.
- `y₁ ← 1 + 0.05(1.5·0.5 − 0.1·1) = 1.0325`.
- `y₂ ← 0.5 + 0.05(1.5·1 − 0.1·0.5) = 0.5725`.
- `b_u ← 1.5 + 0.05(1.5 − 0.1·1.5) = 1.5675`.
- `b_i ← 1 + 0.05(1.5 − 0.1·1) = 1.07`.

The new prediction is `3.8197`, so the error falls from `1.5` to `1.1803`. One step does not fit the rating; it moves in the gradient direction.

**P3.3 (ALS, derive).** For fixed `Y`, the terms of the implicit objective that involve `x_u` are

`L_u = Σ_i c_ui(p_ui − x_uᵀy_i)² + λ x_uᵀx_u`.

Expand:

`L_u = Σ_i c_ui p_ui² − 2 x_uᵀ Σ_i c_ui p_ui y_i + x_uᵀ (Σ_i c_ui y_i y_iᵀ) x_u + λ x_uᵀx_u`.

Set the derivative to zero:

`−2 Σ_i c_ui p_ui y_i + 2 (Σ_i c_ui y_i y_iᵀ) x_u + 2λ x_u = 0`.

So `(YᵀC^uY + λI)x_u = YᵀC^up_u`, hence

`x_u = (YᵀC^uY + λI)⁻¹ YᵀC^up_u`.

**Gram trick.** Write `C^u = I + (C^u − I)`. Then

`YᵀC^uY = YᵀY + Yᵀ(C^u − I)Y`.

`YᵀY` is shared across users and computed once per ALS iteration. `C^u − I` is diagonal and nonzero only for items the user interacted with, so the second term costs `O(|I_u| d²)` rather than `O(|I| d²)`. The same split applies to the right-hand side: `YᵀC^up_u = Yᵀp_u + Σ_{i∈I_u}(c_ui − 1)p_ui y_i`.

**P3.4 (BPR vs logistic).** For a positive `i` and negative `j`:

- BPR: `L_BPR = −ln σ(s_i − s_j) + λ‖Θ‖²`. With `d = s_i − s_j`, `∂L/∂s_i = −(1 − σ(d))` and `∂L/∂s_j = +(1 − σ(d))`.
- Logistic, pointwise: `L_log = −[y ln σ(s) + (1−y) ln(1−σ(s))]`. For the positive, `∂L/∂s_i = −(1 − σ(s_i))`; for the negative, `∂L/∂s_j = +σ(s_j)`.

The pair-level signs agree: both push `i` up and `j` down. The magnitudes differ. BPR depends only on the difference `d`; logistic depends on each score separately. They coincide in magnitude only at `s_i = s_j = 0` (for the pair). They differ most when one score is saturated: logistic stops moving a confidently correct positive, while BPR still moves if the pair order is wrong. BPR is translation-invariant; logistic is not.

**P3.5 (Cold start, design).** Three interactions in under a minute:

1. **Pick three topics or creators** from a small grid. Cost: about 10 seconds of explicit choice; benefit: a content prior that does not depend on behavior.
2. **Five short clips with skip/play.** Cost: about 30 seconds of attention; benefit: implicit engagement and completion signals.
3. **One "more like this / less like this"** on a single item. Cost: one tap and a few seconds; benefit: an explicit correction that is easy to attribute.

Together they give content, behavior, and correction. None requires a sensitive attribute, and all are reversible.

**P3.6 (Sampling bias).** In-batch negatives are drawn from the batch, which is popularity-weighted. The sampled softmax therefore approximates the catalog softmax with the wrong denominator: without a correction, the model is calibrated to the batch distribution, not the catalog. Popular items are updated for many users and become embedding hubs, so at ANN retrieval they are close to many user vectors; the long tail is rarely a negative, so the model never learns to separate it.

Two fixes: (1) apply the log-Q correction with the item sampling probability, or sample negatives from a known proposal and correct; (2) stratify negatives by popularity or mix uniform and hard negatives, then evaluate recall by popularity bucket. A third is to debias the item embeddings at inference, but that treats the symptom.

**P3.7 (NDCG, compute).** `DCG@4 = Σ r_p / log₂(p+1)` (linear gain, as defined in `foundations.md`):

`2/1 + 0/1.585 + 3/2 + 1/2.322 = 2 + 0 + 1.5 + 0.431 = 3.931`.

The ideal order is `[3, 2, 1, 0]`:

`IDCG = 3/1 + 2/1.585 + 1/2 + 0 = 3 + 1.262 + 0.5 = 4.762`.

So `NDCG@4 = 3.931/4.762 = 0.825`. The current order wastes the grade-3 item at position 3; the ideal puts it first. (With exponential gain `2^r − 1` the same order gives 0.738; the course uses the linear convention throughout.)

**P3.8 (Essay).** *Thesis:* collaborative filtering has a theory of co-occurrence, and that is a theory of taste only under assumptions that the data rarely satisfy.

Matrix factorization is the clearest case. It represents a person and an item as vectors whose dot product predicts a rating. That can capture "people who liked these also liked that", but the factors are identified only up to rotation, and they are learned from exposure: an item is in the data because the old policy showed it. The model can predict co-occurrence perfectly while mistaking popularity, position, and feedback loops for preference.

The design consequence is not to abandon CF. It is to pair it with exploration, propensity correction, and explanations that say what the evidence is. A "because you liked X" explanation is honest when it points to a real signal; "the model says so" is not.

The strongest counter-case is that co-occurrence is the only observable evidence of taste we have. People cannot report stable utilities, and stated preferences are noisy. That is true, but it makes CF an instrument, not a theory. The instrument needs calibration and holdouts. *Conclusion:* CF is a theory of behavior; taste is the hypothesis it helps test, not the thing it has already found.

## Unit 4 · Control surfaces

**P4.1 (Sensitivity, compute).** Scores: `s₁ = t`, `s₂ = 1 − t`, `s₃ = 0.8t + 0.4(1 − t) = 0.4 + 0.4t`.

Pairwise flip points:

- `s₁ = s₂`: `t = 1 − t → t = 1/2`.
- `s₁ = s₃`: `t = 0.4 + 0.4t → 0.6t = 0.4 → t = 2/3`.
- `s₂ = s₃`: `1 − t = 0.4 + 0.4t → 0.6 = 1.4t → t = 3/7`.

Regions:

| Range | Order |
|---|---|
| `t < 3/7` | `i2 > i3 > i1` |
| `3/7 < t < 1/2` | `i3 > i2 > i1` |
| `1/2 < t < 2/3` | `i3 > i1 > i2` |
| `t > 2/3` | `i1 > i3 > i2` |

`i3` is first on `(3/7, 2/3)`. At `t = 3/7` it ties `i2`; at `t = 2/3` it ties `i1`.

**P4.2 (Jaccard, compute).** `A ∩ B = {2, 3, 5}` and `A ∪ B = {1, 2, 3, 4, 5, 6, 7}`, so `Jaccard@5 = 3/7 = 0.429`.

For a user who moved a slider, this is moderate turnover: three of the five top items stayed, two were dropped, and two new ones entered. It does not say whether the new items are better; Jaccard ignores order and relevance. It only says the set changed by about 43% overlap.

**P4.3 (Counterfactual, compute).** `s(i) = 0.6(0.5) + 0.4(0.5) = 0.5`; `s(j) = 0.6(1) + 0.4(0) = 0.6`. The nearest `δ` for `s(i + δ) = s(j)` is

`δ = (0.6 − 0.5) · w/‖w‖² = 0.1 · [0.6, 0.4]/0.52 = [0.1154, 0.0769]`.

Strict inequality needs a little more: add `εw/‖w‖²`.

Is it plausible advice? Only if both features are actionable and independent. If feature 1 is price or age, the counterfactual is not advice; it is a model artifact. The nearest point also ignores causality: changing both features may not produce the score change in the real world.

**P4.4 (Critique a control).** A complete answer needs screenshots. Model table from a music app's settings:

| Control | Current value shown? | Effect shown? | Reason given? | Reversible? | Gulf failed |
|---|---|---|---|---|---|
| Autoplay | Yes (on/off) | Weakly ("play similar") | No | Yes | Evaluation: what will happen, and to what? |
| Audio quality | Yes (level) | Partly (quality/data) | No | Yes | Evaluation: trade-off is not visible |
| Private session | Yes (on/off) | Yes ("won't show activity") | Yes | Yes | Execution: buried, and scope is unclear |

The table is the point: a toggle can show its state and still fail the gulf of evaluation if the person cannot predict its effect. Replace the example with your own screenshots and date.

**P4.5 (Design a "why" panel).** Fields for the course-builder demo:

| Field | Data source | How it could be wrong |
|---|---|---|
| Item title / creator | Catalog | Stale or misattributed metadata |
| Rank and position | Ranking log | Logged before the final re-rank |
| Score and scale | Model output | Uncalibrated, or scale changed between models |
| Contributions: relevance, freshness, diversity, policy | Explainer | Correlated features double-count; surrogate is not the model |
| "Because" evidence | Event log | Last-touch attribution credits the wrong action |
| Examination probability | PBM estimate | Position bias not identified |
| Constraint status | Policy service | Stale cache |
| Confidence / uncertainty | Calibration layer | Out-of-distribution input |
| Controls: more, less, undo | UI state | Optimistic update fails silently |
| Audit link | Static URL | Dead link |

The panel should not claim more than the weakest row. If the contributions are a surrogate, label them as such.

**P4.6 (Audit design).** Audit question: does "Not interested" change future recommendations?

- **Personas.** New user, heavy user, user with a marginalized-interest history, frequent dismisser; 12 sock-puppet accounts per persona with matched starting history.
- **Randomization.** For each account, randomly choose 10 candidate items; dismiss 5 (treatment) and leave 5 (control), in random order. This randomizes which item gets the action, not who gets the button.
- **Outcome.** Share of the dismissed item, creator, and topic in the next 100 recommendations; rank position; diversity; re-appearance after 7 days.
- **Confounds.** Account history, item quality, time, platform changes, sock-puppet detection, and spillovers between items. Matching and randomization address some; none addresses platform changes.
- **What you still cannot conclude.** Whether real users are satisfied, whether the label is understood, or whether the effect is good. You can conclude whether the button does what it says, for these personas.

**P4.7 (Essay).** *Thesis:* transparency is a view of the mechanism; scrutability is the ability to inspect, contest, and change it. The first is necessary and not sufficient.

The example is a taste profile. A music app can show "you like jazz, late-night listening, and acoustic tracks" -- that is transparent. It is not scrutable if the person cannot see which plays produced the inference, cannot correct a wrong one, and cannot tell whether the profile is used for recommendations or ads. The display makes the system visible without making it answerable.

The counterexample is a well-designed toggle. "Show sensitive content" with a visible current state, an immediate effect, and an undo is transparent and scrutable enough, because the mechanism is simple and the person has control. Transparency is sufficient when the decision is legible and reversible; it is not sufficient when the mechanism is complex, asymmetric, or consequential.

*Conclusion:* design for the second, not just the first. A "why" panel that cannot be wrong is theater; a control that shows its scope and can be undone is scrutability.

## Unit 5 · Metrics and meaning

**P5.1 (Power).** The `16p(1−p)/Δ²` rule gives `n = 16(0.05)(0.95)/(0.002)² = 0.76/4×10⁻⁶ = 190,000` per arm.

With `n = 100,000`, `SE = √(2(0.05)(0.95)/100,000) = 0.000975`. The standardized effect is `0.002/0.000975 = 2.05`, so power is `Φ(2.05 − 1.96) = Φ(0.09) ≈ 0.54`. You would have only about a 54% chance of detecting the effect. The exact normal approximation gives a slightly smaller `n` than the 16 rule, but the conclusion is the same: 100,000 per arm is underpowered for a 0.2-point effect.

**P5.2 (CUPED).** With `ρ = 0.7`, the variance reduction is `ρ² = 0.49`, or 49%. The effective sample multiplier is `1/(1 − ρ²) = 1/0.51 = 1.96`: the adjusted estimator is worth about twice as many users.

CUPED fails when the pre-period covariate is affected by the treatment, when the relationship between `X` and `Y` is unstable, when `X` is measured after treatment starts, or when the sample is too small to estimate `θ` reliably. It also fails if the pre-period is contaminated by the same bots or seasonality as the outcome; then it removes signal and noise together.

**P5.3 (OPE).** The target policy always chooses `a`. Weights `1{a}/π₀` are `[2, 0, 4, 0]`.

- `IPS = (1/4)(2·1 + 0·0 + 4·1 + 0·0) = 6/4 = 1.5`.
- `SNIPS = (2 + 4)/(2 + 4) = 1.0`.

The difference is normalization. IPS is unbiased under overlap but high variance: one event with weight 4 drives the estimate above the maximum reward of 1. SNIPS divides by the sum of weights, trading finite-sample bias for much lower variance. Here SNIPS is more trustworthy; IPS is the one I would trust less, because `1.5 > 1` is a variance warning, not a plausible value.

**P5.4 (Fairness).** Using `PPV = b(1−FNR)/[b(1−FNR) + (1−b)FPR] = 0.6` with `FPR = 0.1`:

- Group A, `b = 0.15`: `FNR = 0.15`.
- Group B, `b = 0.40`: `FNR = 0.775`.

Equal PPV and equal FPR force a large FNR gap. The high-base-rate group misses most of its positives.

Which criterion to give up depends on the decision. For a benefit or safety screening, I would give up equal FPR and raise FPR for group B to equalize FNR at 0.15: solving the same equation gives `FPR_B = 0.378`. The cost is more false positives for group B; the benefit is that its positives are no longer missed at 77.5%. For a punitive decision, I would make the opposite trade: keep FPR equal and accept different FNR, because a false positive is the harm. The impossibility is the point; there is no free criterion.

**P5.5 (Gaming).** Three ways to raise "7-day retention" without making the product better:

1. **Make leaving harder** -- bury the cancel button, add a paywall, or require a call. Guardrail: exit latency, uninstall rate, refund/complaint rate.
2. **Notification spam or manufactured streaks** -- use loss aversion to pull people back. Guardrail: notification opt-out rate, per-user send cap, and retention measured with notifications off.
3. **Count any open as retention** -- autoplay, redirects, or a bug that reopens the app. Guardrail: a meaningful-action definition, session duration, and an incrementality holdout.

A fourth is to count paid re-engagement as organic. The guardrail is a holdout that measures incremental retention, not attributable opens.

**P5.6 (Metric choice).**

- **News feed:** construct is informed attention, not raw time. Metric: dwell time on substantive items plus a return/ satisfaction measure. It will miss misinformation, regret, and the difference between engagement and understanding.
- **Dating app:** construct is a safe, mutual connection. Metric: mutual matches that lead to a conversation, with safety guardrails. It will miss harassment, ghosting, and whether the connection is good.
- **Learning app:** construct is durable learning. Metric: delayed assessment after a spaced interval. It will miss motivation, transfer, and the learner's own goals.

**P5.7 (NDCG vs MRR).** If the surface is navigational and one perfect result is enough, MRR fits: it cares only about the rank of the first relevant result. If the surface is exploratory and many good results matter, NDCG fits: it rewards graded relevance across the list. A search-like surface that returns one perfect result versus many good ones should use NDCG when the user is browsing, and MRR when the user is looking for the one right answer. The metric is a claim about the task.

**P5.8 (Essay).** *Thesis:* a welfare metric for a feed should measure what the person has reason to value, not what the feed can easily count.

The construct is three-part: satisfaction (does the person feel better or worse), autonomy (can they choose otherwise), and relational quality (does the feed support or erode their relationships). Engagement is a proxy for the first at best; it can move opposite to the other two.

Measurement: experience sampling on a random subset, a day-reconstruction diary, and behavioral guardrails such as voluntary return, diversity, and exit. Pair those with a long-term holdout and a reversal experiment. The ethical constraints are no manipulation, no sensitive-attribute targeting, privacy by design, and a distributional check: who gains and who pays.

The design is falsifiable. It fails if the metric rises while self-reported welfare and autonomy fall, if it can be gamed by outrage or notification spam, or if it predicts retention but not the diary measure. A metric that cannot fail is a slogan.

## Unit 6 · Dynamic feed programming

**P6.1 (MMR, compute).** With relevance `a=.9, b=.8, c=.7, d=.6` and similarities `ab=.9, ac=.6, ad=.1, bc=.7, bd=.2, cd=.8`:

- `λ = 0.3`: pick `a`, then `d`, then `c`, then `b` -- `a, d, c, b`.
- `λ = 0.7`: pick `a`, then `d`, then `b`, then `c` -- `a, d, b, c`.

As `λ` rises, the order changes at `λ = 0.5` (third pick `c` to `b`), `λ = 0.8` (second pick `d` to `b`), and `λ = 5/6 ≈ 0.833` (third pick `d` to `c` after `a,b`). The full relevance order `a,b,c,d` holds only above `5/6`. `λ = 1` is pure relevance; `λ = 0` is pure diversity.

**P6.2 (Submodular).** Check `F(A) + F(B) ≥ F(A∪B) + F(A∩B)`:

- `{a},{b}`: `6 + 5 = 11 ≥ 8`.
- `{a},{c}`: `6 + 4 = 10 ≥ 7`.
- `{b},{c}`: `5 + 4 = 9 ≥ 6`.
- `{a,b},{a,c}`: `8 + 7 = 15 = 9 + 6`.
- `{a,b},{b,c}`: `8 + 6 = 14 = 9 + 5`.
- `{a,c},{b,c}`: `7 + 6 = 13 = 9 + 4`.

The mixed pairs (one singleton against a pair) also hold: `6 + 6 = 12 ≥ 9`, `5 + 7 = 12 ≥ 9`, and `4 + 8 = 12 ≥ 9`. So `F` is submodular. Greedy for `k = 2`: pick `a` (6), then `b` (marginal 2, versus `c` 1), value `8`. The optimum pair is also `{a,b}` with `8`, so the ratio is `1.0`, above the `1 − 1/e ≈ 0.632` guarantee. The guarantee is a worst case, not a prediction.

**P6.3 (UCB, compute).** `2 ln 67 = 8.409`.

- Arm 1: `0.3 + √(8.409/50) = 0.710`.
- Arm 2: `0.5 + √(8.409/5) = 1.797`.
- Arm 3: `0.45 + √(8.409/10) = 1.367`.
- Arm 4: `0.4 + √(8.409/2) = 2.451`.

UCB1 picks arm 4. Its mean is not the highest; its uncertainty is.

**P6.4 (Thompson).** `Beta(3,7)`: mean `0.3`, variance `21/(100·11) = 0.0191`. `Beta(8,12)`: mean `0.4`, variance `96/(400·21) = 0.0114`.

Greedy picks arm 2. A sample outcome of `0.45` for arm 1 and `0.35` for arm 2 reverses it. That is the point: Thompson acts on a draw from the posterior, so an uncertain arm gets a chance to be tried. The reversal is not a mistake; it is exploration.

**P6.5 (MDP).** One simple deterministic model: states `{fresh, engaged, bored}`, actions `{similar, diverse, stop}`; `stop` is terminal with reward 0.

| State | Action | Next state | Reward |
|---|---|---|---:|
| fresh | similar | engaged | 1 |
| fresh | diverse | engaged | 0.5 |
| engaged | similar | bored | 1 |
| engaged | diverse | engaged | 2 |
| bored | similar | bored | −1 |
| bored | diverse | engaged | 0 |

Justification: similar content is satisfying when fresh or engaged but accelerates boredom; diverse content costs immediate relevance but re-engages; stopping is the outside option. This is a toy, not a claim about real users.

With `γ = 0.9`, `V₀ = 0`:

- Sweep 1: `V(fresh)=1`, `V(engaged)=2`, `V(bored)=0`.
- Sweep 2: `V(fresh)=max(1+.9·2, .5+.9·2, 0)=2.8`; `V(engaged)=max(1+.9·0, 2+.9·2, 0)=3.8`; `V(bored)=max(−1+.9·0, 0+.9·2, 0)=1.8`.

So `V₂ = [2.8, 3.8, 1.8]`, with policy `[similar, diverse, diverse]`. Two sweeps are not convergence; they show the direction.

**P6.6 (Slate OPE).** If each of 10 slots has propensity `0.1`, the slate propensity is `0.1¹⁰ = 10⁻¹⁰`, so the IPS weight is `10¹⁰`. A single logged slate can dominate the estimate; the variance is enormous, and the effective sample size collapses.

Lower-variance alternatives: item-level IPS with per-slot propensities, a pseudo-policy that evaluates the scoring function rather than the slate, or a doubly robust estimator with a reward model. Item-level IPS ignores slate interactions; the pseudo-policy keeps the slate but changes the estimand. State which trade you are making.

**P6.7 (Refresh).** Request:

```json
{
  "session_id": "s-123",
  "request_id": "idempotency-key",
  "cursor": "c-456",
  "seen": ["i1", "i2", "i3"],
  "limit": 10,
  "client_seq": 7
}
```

Response:

```json
{
  "request_id": "idempotency-key",
  "session_id": "s-123",
  "items": [{"id": "i9", "position": 1, "score": 0.8}],
  "next_cursor": "c-457",
  "server_seq": 42,
  "policy_version": "rank-2026-01"
}
```

Three races:

1. **Double refresh on the same cursor.** Two requests return the same items. Handle: `request_id` as an idempotency key; the server returns the stored response for a replay.
2. **Dismissal while a refresh is in flight.** A dismissed item comes back in the response. Handle: the client sends the dismissal with a version; the server filters dismissed items at response time; the client reconciles by version or tombstone.
3. **Two tabs advance the cursor out of order.** One tab skips a page. Handle: a monotonic per-session cursor and `server_seq`; reject a stale cursor or return a gap notice, and merge the seen set.

**P6.8 (Essay).** *Thesis:* a feed should explore, but only inside a bounded, disclosed, and reversible budget.

Exploration is how the system learns that a person's taste is not the average of their past. Without it, the feed converges on the nearest neighbor of the nearest neighbor. The benefit is shared -- better future recommendations and a more diverse pool -- while the cost is borne by the person who sees the worse item now. That asymmetry is the ethical core.

For exploration, with a constraint: cap the expected loss per person, never explore in high-stakes or irreversible contexts, disclose that some items are exploratory, and evaluate on a long-term holdout rather than a short-term click lift. A bandit that learns on people without consent is not a neutral technical choice.

The strongest counter-case is that users want relevance, not a science experiment. That is why the budget should be small and the exploration should be easy to dismiss. The answer is not zero exploration; it is exploration that pays its own cost and can be refused.

## Unit 7 · Synthetic content and consequence

**P7.1 (Amplification).** `A(c) = q(c)/p(c)`:

- Category 1: `0.2/0.5 = 0.4` (under-shown).
- Category 2: `0.3/0.3 = 1.0`.
- Category 3: `0.4/0.1 = 4.0` (most amplified).
- Category 4: `0.1/0.1 = 1.0`.

Category 3 is amplified fourfold. To compensate, bring its exposure share back toward its pool share: reduce `q₃` by `0.3` and give that share to category 1, whose `q` is `0.3` below its pool share. That yields `q = [0.5, 0.3, 0.1, 0.1]` and `A = 1` everywhere. Other compensations are possible; the point is that amplification is a relative share, so one category's excess is another's deficit.

**P7.2 (Effective items).** `H = −Σ p ln p`.

- `[0.7, 0.2, 0.1]`: `H = 0.802`, `exp(H) = 2.230`.
- `[0.4, 0.35, 0.25]`: `H = 1.081`, `exp(H) = 2.946`.

The second is more diverse by `0.717` effective items, about 32% more. Both have three categories; the effective number is below 3 because the shares are uneven.

**P7.3 (Bounded confidence).** Synchronous update, `ε = 0.35`:

- Step 1: `[0.1, 0.3, 0.5, 0.7, 0.9] → [0.2, 0.3, 0.5, 0.7, 0.8]`.
- Step 2: `[0.2, 0.3, 0.5, 0.7, 0.8] → [1/3, 1/3, 0.5, 2/3, 2/3]`.

No stable clusters form at two steps. With spacing 0.2 and `ε = 0.35`, the chain stays connected: every agent can see at least its neighbors, so the group keeps converging toward the mean 0.5 rather than splitting. Step 3 gives `[0.5, 0.5, 0.5, 0.5, 0.5]` -- full consensus at the mean, since the step-2 spread (1/3) is under `ε`. Clusters would require a gap larger than `ε`.

**P7.4 (Judge calibration).** Observed agreement `a = 0.90`. Marginals: human positive `0.60`, judge positive `0.54`, so

`a_e = (0.60)(0.54) + (0.40)(0.46) = 0.324 + 0.184 = 0.508`.

`κ = (a − a_e)/(1 − a_e) = (0.90 − 0.508)/(0.492) = 0.797`.

The judge agrees with humans substantially beyond chance, but 0.797 is not perfect. Report the confusion matrix and per-class agreement, not just κ.

**P7.5 (Evidence appraisal).**

| | Ribeiro et al. | Ledwich–Zaitsev |
|---|---|---|
| Data | Public YouTube channel-level data | Recommendation chains from political channels |
| Measure | Migration between channel categories | Share of recommendations to mainstream vs extreme channels |
| Claim | Some audiences migrate toward more extreme channels | No systematic rabbit hole; the algorithm favors mainstream |
| Limitation | Observational, channel-level, no user exposure, platform changes | Channel selection, no real users, contested category labels |

A news sentence both could accept: "Studies of YouTube's recommendations disagree about whether the platform systematically pushes viewers toward more extreme content, largely because they measured different things -- channel migration versus recommendation shares -- in different samples." It does not say who is right; it says why they differ.

**P7.6 (Provenance).** A labeling scheme should label origin and edits, not truth.

- **Labels:** `captured` (signed at capture), `edited` (signed edit history), `synthetic` (generated), `unknown` (no provenance).
- **Who signs:** the creator or publisher signs the manifest; the platform countersigns at ingestion; an independent auditor resolves disputes. A label without a signer is a rumor.
- **When stripped:** use an embedded watermark and a perceptual hash to match against a signed copy; if no match, show `unknown`, not `real`.
- **Fallback for unsourced content:** display "source unknown", give the uploader's claim separately, and do not let the absence of a manifest become evidence of authenticity. The default is unknown, not authentic.

**P7.7 (Moderation).** For a harm that can kill, choose the higher-recall threshold -- the `0.9` precision / `0.6` recall operating point -- and treat it as a triage signal, not a final verdict. A false negative can be fatal; a false positive costs review time and possibly speech.

Build: human review with a short SLA, an appeal path, redundancy for high-severity reports, a safety team that can act on context, and an audit of false negatives. At a low base rate, even 0.9 precision can produce many false positives; the review capacity has to match the flag volume. The classifier should not be the only gate.

**P7.8 (Essay).** *Thesis:* the filter bubble is neither purely a user problem nor purely an algorithm problem; the evidence separates exposure into supply, ranking, and choice.

Bakshy et al. (2015) decomposed Facebook exposure and found that friends' shares were the largest source of cross-cutting content, algorithmic ranking reduced it modestly, and individual choice reduced it more than ranking. Flaxman et al. (2016) found choice dominates, and that search can widen exposure. That is the strongest case for "user problem".

But Huszár et al. (2022) compared algorithmic and chronological Twitter exposure and found the algorithm amplified right-leaning political content in most countries studied. Guess et al. (2023) randomized feed algorithms and found large changes in what people saw and how much they used the product, with little detectable attitude change in the study window. Exposure changed; attitudes did not measurably change. That is an amplification finding, not a persuasion finding.

The strongest counter-case is that users choose their feeds, so the algorithm only reflects demand. But ranking is a choice too, and amplification is a platform decision. The user chooses within a set the platform constructed. *Conclusion:* the honest claim is conditional: filter bubbles are a joint product of supply, ranking, and choice, and the fix has to address all three.

## Unit 8 · Agency, ethics, and attention

**P8.1 (Attention budget).** Five discretionary hours, allocate each hour to the higher marginal value:

| Hour | Feed | Alternative | Choose |
|---:|---:|---:|---|
| 1 | 10 | 8 | feed |
| 2 | 6 | 7 | alternative |
| 3 | 3 | 6 | alternative |
| 4 | 1 | 5 | alternative |
| 5 | 0 | 4 | alternative |

Welfare-maximizing: 1 hour feed, 4 hours alternative; total `10 + 7 + 6 + 5 + 4 = 32`. A feed maximizing its own total would take the first four hours and be indifferent to the fifth: `10 + 6 + 3 + 1 = 20`. It captures 20 for itself but lowers the person's total from 32 to 24 (the fifth hour still goes to the alternative, worth 4). That gap is the attention externality.

**P8.2 (Auction).** Bids `[6, 4, 2]`, reserve 3: the winner is bidder 1, who pays `max(4, 3) = 4`; revenue 4. With reserve 5: still bidder 1, pays `max(4, 5) = 5`; revenue 5.

Who loses? Bidder 1 loses 1 in surplus; bidder 2 already loses and is unaffected; the seller gains 1. If the reserve rose above 6, the item would not sell and the seller would lose the sale.

**P8.3 (Welfare).** At price 5, users 1 and 2 buy:

- Consumer surplus: `(12 − 5) + (6 − 5) = 8`.
- Producer surplus: `5 + 5 − 0 = 10`.
- Total welfare: `18`.

The efficient allocation serves all three, since marginal cost is 0 and all values are positive: total value `20`. Uniform pricing leaves user 3 unserved, a deadweight loss of 2.

Perfect price discrimination charges `[12, 6, 2]`: all three are served, consumer surplus 0, producer surplus 20, total welfare 20. The efficient allocation is all three; which is fair depends on whether you care about total surplus or its distribution. Perfect discrimination is efficient and arguably unfair; uniform pricing is less efficient and leaves some surplus with users.

**P8.4 (Regulation map).** This is a map, not legal advice; age and jurisdiction matter.

| Regime | What it requires | Enforcement gap | Text or litigation |
|---|---|---|---|
| GDPR Art 9(1)–(2) | Sexual orientation is special-category data; processing needs an Art 9(2) exception, often explicit consent | Inference is probabilistic; consent is buried; DPAs are under-resourced | Text; scope is litigated |
| GDPR Arts 6, 8, 22, 35 | Lawful basis, child consent, safeguards for automated decisions, DPIA | Whether ad targeting has a "significant effect" is contested | Text for duties; litigation for scope |
| DSA Art 26(3), 28(2) | No ads based on profiling using special-category data; no profiling-based ads to minors | Age assurance; the ad-tech chain is opaque | Text |
| AI Act Art 5(1)(b), 5(1)(g), 50 | Prohibits exploiting age vulnerability and biometric categorization of sexual orientation if applicable; transparency duties | Whether behavioral inference is "biometric", and whether the harm threshold is met | Text; interpretation is litigation |
| COPPA | For under-13s: verifiable parental consent, no behavioral ads without consent, data minimization | Age gates; FTC capacity; 13–17 year-olds are outside COPPA | Text |

For a teenager, COPPA may not apply at all; state age-appropriate design codes may. The DSA and GDPR are the more direct instruments.

**P8.5 (Manipulation).** Using the disclosed-endorsement test -- would the person endorse the influence if they knew the mechanism and the alternative?

| Pattern | Classification | Why |
|---|---|---|
| Streak with loss aversion | Manipulation | The loss is manufactured; the person did not choose the streak's hold |
| "You're missing out" modal | Manipulation | Vague FOMO, no specific information, no easy reason to decline |
| Personalized sad content | Manipulation in an engagement feed | It targets vulnerability; persuasion only if the person explicitly seeks sad content |
| Autoplay | Benign default if easy to stop; manipulation if it ignores a stop | The default is endorsed when it is aligned and reversible; it is not when it exploits inertia |
| Confirmation dialog defaulting to sharing | Manipulation | The default effect does the work; the non-share option is hidden |

None of these is coercion: coercion requires a threat that removes the option. "Manipulation" is not "effective"; it is influence through a channel the person would reject if they understood it.

**P8.6 (Power map).** For a short-video feed:

| Stakeholder | Interest | Power |
|---|---|---|
| Person | Attention, relationships, autonomy | Exit and voice; low individually |
| Platform | Growth, revenue, retention | High: designs the ranking and the interface |
| Advertisers | Attention that converts | Medium-high: they fund the system |
| Creators | Distribution and income | Medium; platform-dependent |
| Moderators | Safety, wages, mental health | Low: they see harms but rarely design |
| Regulators | Compliance and public protection | Medium; slow |
| Researchers | Access to data | Low: access is controlled |

The least represented at the design table is the moderator, with the person a close second. A seat for moderators: a worker council with veto power over safety tooling and staffing, plus a user jury and independent researcher access. Representation without power is a focus group.

**P8.7 (Ostrom).** Four principles applied to attention in a dorm:

- **Boundaries:** define the shared commons -- common-room screens, dinner, quiet hours -- and who may use it.
- **Monitoring:** a visible, privacy-preserving screen-time board or a house log.
- **Graduated sanctions:** reminder, then quiet-hours request, then a router pause; not an immediate ban.
- **Collective choice:** a house meeting sets the rules; an RA handles appeals.

What fails: enforcement when one person ignores the rules, heterogeneity when people have different needs, exit when someone can simply leave the dorm, and scale when the same design is applied to a platform. Ostrom's principles are a starting point, not a plug-in.

**P8.8 (Essay).** *Thesis:* an ethical feed is possible only if the business model stops paying for attention capture -- or if governance makes capture expensive.

The technical mechanism is the engagement loop: rank by predicted engagement, measure clicks and dwell, and let position bias amplify what already works. That loop is not evil in itself; it is how the feed learns. It becomes an ethical problem when the objective is total time and the guardrails are absent.

The governance mechanism is the DSA-style regime: risk assessment, independent audit, researcher access, and a non-profiled option. That is a constraint on the business model, not a substitute for it.

The strongest counter-case is public-service media and subscription products: they are not attention-capture businesses, and they can still be engaging. That is the point. The claim is not "no feed can be ethical"; it is that a feed whose revenue rises with capture will treat ethics as a tax. *Conclusion:* change the objective or bind it. A pledge without a metric is not governance.

---

These solutions are a teaching aid, not a final answer key. Where a problem depends on a live product or a local context, the reasoning and the evidence standard are the durable part; the specific answer should be rechecked when the product changes.



