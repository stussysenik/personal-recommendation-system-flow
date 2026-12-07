# Unit 5 · Metrics and Meaning

> A metric is an argument about what matters, compressed into a number. When the number moves, the argument moves with it, whether anyone notices or not.

| | |
|---|---|
| Weeks | 10–11 |
| Seminar | 3 h + 3 h studio |
| Studio | Metric audit |
| Prerequisites | Units 1–4; `foundations.md` §7–9 |
| Assessment | Studio 5, midterm grade already returned |

## Overview

We can measure a recommender offline, online, or in a person's life. The three measurements answer different questions, and the gap between them is where most failures live. This unit builds the evaluation stack from the bottom: what a metric is, which construct it proxies, how it is computed, how it is gamed, and what it cannot see.

The unit is also a statistics unit. You will compute power, read a confidence interval, design an A/B test with guardrails, and use off-policy evaluation on logged data. You will do a fairness comparison where two reasonable definitions cannot both hold. And you will write a metric audit that names the human outcome the metric cannot see.

The applied thread: Netflix's move from ratings to engagement to satisfaction, YouTube's watch time and its critics, Facebook's "meaningful social interactions", Instagram's teen well-being documents, and Spotify's skip rate.

## Learning objectives

By the end of this unit you can:

1. Decompose a metric into construct, proxy, operationalization, and validity, and critique each layer.
2. Compute and interpret precision@k, AP, MRR, NDCG, calibration, coverage, and diversity.
3. Design an A/B test: randomization unit, primary metric, guardrails, power, and stopping rule.
4. Apply inverse propensity scoring and doubly robust estimation to logged feedback, and state when they fail.
5. Demonstrate a fairness impossibility with numbers, and choose which criterion to prioritize with a stated reason.
6. Audit a metric for gaming and write a multi-metric alternative.

## Key questions

- What is the difference between a business metric and a human outcome?
- When is a click a measurement, and when is it an artifact of the interface?
- If two fair definitions conflict, who should decide which one the product uses?
- What would it mean for a feed to be *good for* someone over a year?

## Reading map

Required:

- [R5-1] Cathy O'Neil, *Weapons of Math Destruction*, ch. 1–2.
- [R5-2] Safiya Noble, *Algorithms of Oppression*, ch. 1.
- [R5-3] Ron Kohavi, Diane Tang, Ya Xu, *Trustworthy Online Controlled Experiments* (2020), ch. 1–3.

Technical:

- [R5-4] Thorsten Joachims, Adith Swaminathan, Tobias Schnabel, "Unbiased Learning-to-Rank with Biased Feedback" (WSDM 2017).
- [R5-5] Tobias Schnabel et al., "Recommendations as Treatments: Debiasing Learning and Evaluation" (ICML 2016).
- [R5-6] Alexandra Chouldechova, "Fair Prediction with Disparate Impact: A Study of Bias in Recidivism Prediction Instruments" (*Big Data*, 2017).
- [R5-7] Jon Kleinberg, Sendhil Mullainathan, Manish Raghavan, "Inherent Trade-Offs in the Fair Determination of Risk Scores" (ITCS 2017).

Design, philosophy, social science:

- [R5-8] Solon Barocas, Moritz Hardt, Arvind Narayanan, *Fairness and Machine Learning* (2019–, free online), ch. 1–2.
- [R5-9] Charles Goodhart, "Problems of Monetary Management: The U.K. Experience" (1975), the origin of Goodhart's law.
- [R5-10] Marilyn Strathern, "'Improving Ratings': Audit in the British University System" (1997), the formulation "when a measure becomes a target, it ceases to be a good measure".
- [R5-11] Jerry Muller, *The Tyranny of Metrics* (2018), ch. 1–2.

## Lecture

### 5.1 What a metric is

A metric is a chain:

```
construct (the thing we care about: "user satisfaction")
  -> proxy (a measurable correlate: survey response, retention)
    -> operationalization (the exact computation: 7-day return rate)
      -> measurement (the data pipeline and its errors)
```

Every link can fail. A survey is a proxy for satisfaction; retention is a different proxy; both can move in opposite directions. The question is never "is this metric good" but "is this metric valid for this claim".

Validity types: construct (does it measure the thing), internal (does the comparison isolate the cause), external (does it generalize), statistical (is the estimate stable).

### 5.2 Offline metrics and their blind spots

| Metric | What it rewards | What it misses |
|---|---|---|
| Precision@k | Top-k relevance | Recall; order within k |
| Recall@k | Coverage of relevant items | Quality of the ranking |
| AP | Precision at every relevant position | Graded relevance |
| MRR | First relevant item | Everything after the first |
| NDCG@k | Graded relevance with position discount | Label quality; user cost |
| AUC | Global separability | Calibration; top-k |
| Calibration (ECE) | Probabilities match frequencies | Fairness across groups |
| Coverage | Catalog exposure | Whether exposure is good |
| Intra-list similarity | Diversity | Whether diversity helps |
| Novelty | New items | Whether new is better |
| Serendipity | Surprising + useful | Hard to define, easy to game |

Two evaluation traps, already met in Unit 3 and repeated here because they are the most common in the wild:

- **Sampled negatives** inflate every model and can reverse the ranking of models (Krichene–Rendle).
- **Temporal leakage** makes a model look better than it can be.

The third trap is the **offline–online gap**: offline data comes from the old policy, so a model that wins offline may lose online. The gap is not noise; it is distribution shift.

### 5.3 A/B tests that mean something

Design checklist:

1. **Randomization unit.** User, session, or cluster. Social products need clusters because one user's feed affects another's.
2. **Primary metric.** One, pre-registered.
3. **Guardrails.** Crashes, latency, unsubscribes, reports, well-being probes.
4. **Power.** `n ≈ 16 σ² / Δ²` per arm for 80% power at `α = 0.05`.
5. **Stopping rule.** Fixed horizon or a valid sequential test. No peeking.
6. **Multiple comparisons.** Pre-register, or control FDR.
7. **Long-term holdout.** A small untouched population, measured for a quarter.

**Worked example.** Baseline CTR 5%, treatment 5.2%, `n = 100,000` per arm.

```
p̄ ≈ 0.051,  Var(CTR) ≈ p̄(1 − p̄) = 0.0484
SE(diff) = sqrt(2 · 0.0484 / 100000) = 0.000984
z = 0.002 / 0.000984 = 2.03,  p ≈ 0.042
```

Significant at 5%. But the power for this effect is about 53%, not 80%: `n` should be ≈ 194,000 per arm. A single significant result from an underpowered test is fragile, and the temptation to peek until it crosses is exactly how a false positive is manufactured. Report the CI, the power, and the number of looks.

**Variance reduction: CUPED.** With a pre-period covariate `X`:

```
Y_adj = Y − θ (X − E[X]),   θ = Cov(Y, X) / Var(X) = ρ σ_Y / σ_X
Var(Y_adj) = Var(Y)(1 − ρ²)
```

At `ρ = 0.6`, variance drops 36%, an effective sample increase of 1/(1 − 0.36) ≈ 1.56×. No bias if `X` is unaffected by treatment.

**Interference.** If treatment changes what one user posts, the control is contaminated. Cluster randomize, or use a switchback design.

**Survivorship.** Users who leave stop contributing. Retention can improve while the experience worsens, because the unhappy left.

### 5.4 Off-policy evaluation

Logged data comes from `π₀`; you want `V(π_e)`.

```
IPS:   V̂ = (1/n) Σ π_e(a_t|x_t) / π₀(a_t|x_t) · r_t
SNIPS: V̂ = Σ w_t r_t / Σ w_t
DR:    V̂ = (1/n) Σ [ m(x_t, a_t) + (π_e/π₀)(r_t − m(x_t, a_t)) ]
```

`m` is a reward model. DR is unbiased if either `π₀` is correct (always, for the sampling) or `m` is; IPS needs overlap. The effective sample size `(Σw)² / Σw²` tells you how much of the log you are really using. If it is 12 out of 100,000, the estimate is a story about 12 events.

OPE is not a substitute for an A/B test. It is a filter before one.

### 5.5 Engagement and welfare

The metrics that pay the bills:

- CTR, watch time, session length, DAU/MAU, retention, revenue.

The outcomes that matter:

- Satisfaction (survey), regret ("I wish I had not spent that time"), autonomy, learning, social connection, well-being, equity.

Why they diverge:

- **Clicks are cheap.** Clickbait raises CTR and lowers post-click satisfaction.
- **Time is not value.** Autoplay raises watch time; that does not make the watching good.
- **Retention can be manufactured.** Remove the exit and retention rises.
- **Engagement is heterogeneous.** A minority of heavy users can dominate the average.

Constructive alternatives:

- Combine behavioral metrics with sampled surveys, and validate the survey against behavior.
- Use "regret" or "would do again" probes.
- Measure well-being with validated instruments (e.g., WEMWBS for mental well-being, PHQ-9 for depression screening) only with consent and clinical care; they are not product KPIs.
- Use long-run holdouts and cumulative measures.
- Report distributions, not only means: who gains and who loses.

**Self-determination theory** (Ryan and Deci) names three needs: competence, autonomy, relatedness. A feed can satisfy them or undermine them, and the metric can be chosen to reflect each. That is a design choice, not a natural fact.

### 5.6 Fairness: the impossibility

Three desirable properties:

- **Calibration within groups:** among people scored `s`, the same fraction are positive in every group.
- **Equalized odds:** equal true positive rate and equal false positive rate.
- **Equal positive predictive value.**

When base rates differ, you cannot have all of them (Chouldechova; Kleinberg et al.).

**Worked example.** Group A base rate 10%, Group B 30%. Both are calibrated, PPV = 0.5, FPR = 0.1.

```
PPV = (1 − FNR) · BR / ((1 − FNR) · BR + FPR · (1 − BR))

A: 0.5 = (1 − FNR_A)·0.1 / ((1 − FNR_A)·0.1 + 0.09)  =>  FNR_A = 0.10
B: 0.5 = (1 − FNR_B)·0.3 / ((1 − FNR_B)·0.3 + 0.07)  =>  FNR_B ≈ 0.77
```

Equal PPV and FPR force a false negative rate of 0.10 vs 0.77. The choice of criterion is a normative decision disguised as a technical one. State it and defend it.

For recommendation, the analogue: equal exposure, equal utility, equal satisfaction. They conflict too.

### 5.7 Goodhart, and what to do

When a measure becomes a target, it ceases to be a good measure (Strathern, after Goodhart). The mechanism: agents optimize the proxy, including the parts correlated with the target by accident, and the correlation breaks.

Defenses:

- Multiple metrics with explicit trade-offs, never one number.
- Rotate and audit metrics.
- Measure the construct directly where possible (surveys, qualitative).
- Keep a long-term holdout the team cannot optimize.
- Publish the metric's known failure modes next to it.
- Reward honesty about uncertainty.

## Formal core

**Estimand.** The average treatment effect `τ = E[Y(1) − Y(0)]`. The A/B difference in means is unbiased under random assignment; its variance is `σ²(1/n_T + 1/n_C)`.

**Power.** `power = Φ( |Δ| / SE − z_{1−α/2} )`; the `16σ²/Δ²` rule follows from the normal approximation at 80% power.

**CUPED.** `θ* = Cov(Y, X)/Var(X)` minimizes `Var(Y − θX)`; the minimum is `Var(Y)(1 − ρ²)`.

**OPE.** IPS is unbiased under overlap; its variance is `(1/n)Var(π_e r / π₀)`. DR is unbiased if `m` is correct or `π₀` is, and its variance is lower when `m` is a good approximation.

**Fairness impossibility.** With two groups `g` of different base rates `b_g`, calibration (equal `P(Y=1 | S=s, g)`) and equal FPR imply different FNR unless `b_A = b_B`. *Proof sketch:* `PPV_g` is a function of `b_g`, `FPR_g`, `FNR_g`; setting `PPV` and `FPR` equal leaves `FNR` determined by `b_g`. ∎

## Applied case studies

### Case 5.1 · Netflix: from RMSE to engagement to satisfaction

**What it is.** A company that changed its evaluation several times in public.

**Public record.** The Netflix Prize optimized RMSE; Netflix later said the gain did not translate to product value. In 2017 thumbs replaced stars. In earnings letters and interviews, executives chose engagement and subscriber growth as headline metrics, and Hastings has commented on sleep as a competitor. The company has also reported viewership hours.

**Design lesson.** The metric follows the business model. Subscription revenue makes retention central; an ad-funded product would weight attention differently. No metric is "the truth" independent of the business.

**What we do not know.** The internal satisfaction measures and their weights.

### Case 5.2 · YouTube: watch time and its critics

**What it is.** The canonical example of an engagement metric at scale.

**Public record.** The 2016 paper uses watch time as the ranking objective. YouTube has published blog posts about quality and satisfaction surveys. Journalists (Kevin Roose, Zeynep Tufekci) and researchers (Ribeiro et al.) have documented amplification patterns; YouTube disputes some of the causal claims.

**Design lesson.** A metric change is a product change. Switching from clicks to watch time changed which videos won. Whether that was better depends on the theory of value you bring.

**What we do not know.** The weights and the current objective. The public evidence is asymmetric: companies publish selectively, researchers get limited access.

### Case 5.3 · Instagram and teen well-being

**What it is.** The 2021 *Wall Street Journal* reporting on internal research.

**Public record.** The Journal published internal slides suggesting that some teen girls attributed worse body image or anxiety to Instagram. The company said the research was mischaracterized and that the effects were small or mixed; a 2022 study by academic researchers found mixed evidence. Regulators in several countries have cited these materials.

**Design lesson.** The fight is not only about the number; it is about *which construct* the number measures (body image, anxiety, sleep) and *who* is affected (heterogeneous effects). Averages hide the vulnerable.

**What we do not know.** The causal effect size. This is a live scientific disagreement, and the honest answer is "uncertain, with evidence of harm for some groups".

### Case 5.4 · Spotify's skip rate

**What it is.** A behavioral metric that is easy to log and hard to interpret.

**Public record.** Spotify and its engineering blog discuss skips and completion. Musically, a skip within seconds is a strong negative; a skip at 90% is a near-completion.

**Design lesson.** The same event carries different meaning at different times. A metric needs a window and a context, or it is an ambiguity machine.

## Studio 5 · Metric audit

**Brief.** Pick one metric from a real product (a documented one, e.g., "watch time", "DAU", "CTR", "7-day retention") and audit it.

**Constraints.**

- Fill the chain: construct → proxy → operationalization → measurement errors.
- Name three ways the metric improves while the person is worse off, each with a mechanism.
- Propose a human outcome it cannot see, and a feasible way to measure that outcome.
- Propose a dashboard: primary metric, two guardrails, one long-term measure, one distributional cut (who loses?).
- State one thing you would refuse to optimize.

**Deliverables.** One-page audit + a 5-minute presentation.

**Critique criteria.** Precision of the construct; mechanism for each gaming path; feasibility of the alternative; ethical stance.

## Problem set 5

**P5.1 (Power).** Baseline CTR 5%, minimum detectable effect 0.2 percentage points, `α = 0.05`, 80% power. Compute `n` per arm. If you only have 100,000 per arm, what is the power?

**P5.2 (CUPED).** `ρ = 0.7` between the pre-period and the outcome. Compute the variance reduction and the effective sample multiplier. When does CUPED fail?

**P5.3 (OPE).** Four logged events: `(a, π₀=0.5, r=1)`, `(b, 0.5, 0)`, `(a, 0.25, 1)`, `(b, 0.25, 0)`. The target policy always chooses `a`. Compute IPS and SNIPS. Explain the difference and which you would trust less.

**P5.4 (Fairness).** Two groups, base rates 15% and 40%, PPV = 0.6, FPR = 0.1. Compute the FNR for each. Which criterion would you give up, and what is the cost to whom?

**P5.5 (Gaming).** For "7-day retention", list three ways to raise it without making the product better. For each, name a guardrail that would catch it.

**P5.6 (Metric choice).** Choose a metric for (a) a news feed, (b) a dating app, (c) a learning app. Justify each with the construct, and name one thing each metric will miss.

**P5.7 (NDCG vs MRR).** A search-like surface returns one perfect result vs many good ones. Which metric fits, and why?

**P5.8 (Essay, 700 words).** Design a welfare metric for a personal feed. Define the construct, how you would measure it, the ethical constraints, and what would falsify your design.

**Hints.** P5.1: `16 p(1−p) / Δ²`. P5.3: compute the weights first.

## Seminar discussion

1. O'Neil argues that models of mass impact are both opaque and harmful. Which of her mechanisms is visible in a recommender?
2. Noble shows how search ranked a harmful result. What is the analogue in a personalized feed, where there is no single result to audit?
3. Kohavi insists on one primary metric. Does that conflict with welfare concerns?
4. If fairness criteria cannot all hold, should the choice be made by engineers, lawyers, or affected users? Defend.
5. Is "time well spent" a metric or a moral claim?

## Reflection

One page: which metric have you optimized in your own life, and how did it fail you?

## Assessment rubric (Studio 5)

| Criterion | Emerging | Competent | Strong |
|---|---|---|---|
| Construct | Metric named | Chain filled | Measurement error estimated |
| Gaming | One path | Three mechanisms | Guardrail for each |
| Alternative | Vague outcome | Measurable outcome | Feasible study design |
| Distribution | Average only | One cut | Names who loses |
| Stance | None | Refuses something | Refusal justified with a framework |

## Further reading

- Diane Tang et al., "Overlapping Experiment Infrastructure" (KDD 2010).
- Alex Deng, Ya Xu, Ron Kohavi, Toby Walker, "Improving the Sensitivity of Online Controlled Experiments by Utilizing Pre-Experiment Data" (WSDM 2013), the CUPED paper.
- Martin Saveski et al., "Detecting Network Effects: Randomizing Over Randomized Experiments" (KDD 2017).
- Cynthia Dwork et al., "Fairness Through Awareness" (ITCS 2012).
- Jake M. Hofman, Amit Sharma, Duncan J. Watts, "Prediction and Explanation in Social Systems" (*Science*, 2017), on what a metric can and cannot explain.

## Terms introduced

Construct · proxy · operationalization · validity · precision@k · recall@k · average precision · MRR · NDCG · AUC · calibration curve · ECE · coverage · diversity · novelty · serendipity · offline–online gap · A/B test · guardrail metric · power · minimum detectable effect · sequential test · peeking · multiple comparisons · interference · survivorship · CUPED · long-term holdout · off-policy evaluation · IPS · SNIPS · doubly robust · effective sample size · overlap · welfare metric · Goodhart's law · Campbell's law · proxy gaming · calibration within groups · equalized odds · demographic parity · PPV · FPR · FNR
