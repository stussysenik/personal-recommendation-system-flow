# Unit 2 · Signals and Feedback

> Every recommendation is a claim about a person, built from traces that the interface made easy to leave behind.

| | |
|---|---|
| Weeks | 3–4 |
| Seminar | 3 h + 3 h studio |
| Studio | Signal inventory + event schema |
| Prerequisites | Unit 1; `foundations.md` §2, §7, §9 |
| Assessment | Studio 2, Problem Set 1 (second half) |

## Overview

A recommender learns from behavior, and behavior is a shadow. A click is not a preference. A long dwell is not satisfaction. A skip is not dislike. Each signal is produced by a person interacting with an interface, and the interface decides which signals are cheap to give and which are expensive.

This unit builds three things. First, a **signal vocabulary** precise enough to write an event schema. Second, the **click-model mathematics** that separates relevance from position. Third, a **privacy and consent** stance that treats inferred attributes as data with consequences, not as free features.

The applied thread is the same in every personal system: Spotify, TikTok, Netflix, YouTube, Amazon. All of them learn from traces. They differ in which traces the interface makes easy, and what they do with the inference.

## Learning objectives

By the end of this unit you can:

1. Write an event schema with the fields needed to learn without leaking the label.
2. Distinguish explicit, implicit, contextual, social, content, and inferred signals, with examples from a real app.
3. Derive the position-based and cascade click models, and estimate their parameters from logged data.
4. Apply inverse propensity scoring to click data, and state its variance and support assumptions.
5. Identify three feedback-loop mechanisms in a deployed feed.
6. Run a privacy threat model on a feature set: what can be inferred, by whom, and what consent would be required.

## Key questions

- Which signals would a person endorse if they saw exactly how they were used?
- When does a behavior measure the person, and when does it measure the interface?
- Can a system learn relevance from clicks without randomizing anything?
- What is the difference between a useful inference and a creepy one?

## Reading map

Required:

- [R2-1] Lucy Suchman, *Human–Machine Reconfigurations*, ch. 3. Plans and situated action: behavior is an artifact of the situation.
- [R2-2] Kate Crawford, *Atlas of AI*, ch. 3 ("Data"). Data is not a natural resource; it is made.
- [R2-3] Ben Shneiderman, "Human-Centered Artificial Intelligence: Reliable, Safe and Trustworthy" (2020) or *Human-Centered AI* (2022), ch. 1–2.

Technical:

- [R2-4] Thorsten Joachims et al., "Accurately Interpreting Clickthrough Data as Implicit Feedback" (SIGIR 2005).
- [R2-5] Nick Craswell et al., "An Experimental Comparison of Click Position-Bias Models" (WSDM 2008).
- [R2-6] Olivier Chapelle and Ya Zhang, "A Dynamic Bayesian Network Click Model for Web Search Ranking" (WWW 2009).

Design, ethics, privacy:

- [R2-7] Helen Nissenbaum, *Privacy in Context* (2009), ch. 1–2. Contextual integrity.
- [R2-8] Solon Barocas and Andrew Selbst, "Big Data's Disparate Impact" (*California Law Review*, 2016). Sections 1–2.
- [R2-9] Arvind Narayanan and Vitaly Shmatikov, "Robust De-anonymization of Large Sparse Datasets" (IEEE S&P 2008). The Netflix Prize attack.

## Lecture

### 2.1 From behavior to signal

An event schema is a design decision. The minimum useful schema:

| Field | Type | Why |
|---|---|---|
| `event_id` | string | Dedupe retries |
| `user_id` | hashed id | Join without storing identity |
| `item_id` | string | The content |
| `surface` | enum | Feed, story, search, notification |
| `slot` | int | Position at render |
| `rank_score` | float | What the model believed |
| `timestamp` | ms | Sessionize |
| `action` | enum | Impression, click, dwell, save, skip, hide, report |
| `dwell_ms` | int | Only for dwell events |
| `session_id` | string | Sequence models |

Two rules:

- **Log the decision, not only the outcome.** Without the score and slot, you cannot correct for position later.
- **Log the absence.** An item that was filtered out is a decision too. Store the reason, without storing the removed content forever.

### 2.2 Signal taxonomy

| Kind | Examples | Strength | Failure mode |
|---|---|---|---|
| Explicit | Rating, like, save, follow, report | Intentional | Rare, socially shaped, extreme |
| Implicit | Click, dwell, completion, skip, purchase | Abundant | Noisy, UI-shaped |
| Contextual | Time, device, session, locale | Situational | Proxy for protected attributes |
| Social | Follows, shares, co-likes | Rich | Popularity feedback |
| Content | Text, image, audio, embedding | Cold-start | Semantic but not personal |
| Inferred | Predicted age, mood, income, health | Powerful | Unaccountable, often wrong |

The last row is the dangerous one. Inference is not observation. A model that predicts a sensitive attribute from behavior can reproduce discrimination without ever storing the attribute. Barocas and Selbst's point: intentional blindness is not fairness.

### 2.3 Click models

Let `e_p` be examination at position `p`, `r_i` the relevance of item `i`, and `c` a click indicator.

**Position-based model (PBM).**

```
P(c = 1 | i, p) = e_p · r_i
```

**Cascade model.** The person examines items in order and stops after a click:

```
P(examine p) = Π_{q < p} (1 − r_{i_q})
P(c_p = 1) = r_{i_p} · P(examine p)
```

**Dynamic Bayesian network (DBN).** Examination depends on the previous examination and click, with parameters estimated by expectation–maximization. Chapelle and Zhang's result: the cascade family fits web search click logs better than PBM in their data. Your interface may differ; test.

Why the models matter: each one encodes an assumption about what a person does after a click. A feed with infinite scroll and no page breaks behaves more like a cascade than a search results page. State the assumption, then fit.

### 2.4 Correcting position bias with inverse propensity scoring

If position `p` is examined with probability `π_p` (the propensity), then:

```
IPS estimate of relevance:  r̂_i = (1/n) Σ_t  c_t(i) / π_{p_t(i)}
```

Unbiasedness: `E[c / π_p] = (π_p r_i) / π_p = r_i` when `π_p > 0` for every position where the item can appear.

**Worked example.** Four slots with propensities `[0.4, 0.3, 0.2, 0.1]`. An item shown at slot 3 receives a click. Its IPS contribution is `1 / 0.2 = 5`. Across 100 impressions at slot 3 with 20 clicks: `(20/100) / 0.2 = 1.0`, which is the estimate of relevance. The single-click estimate `5` is unbiased but useless alone; variance is the price.

Variance control:

- **Clipping** propensities at a floor: biased, lower variance.
- **Self-normalized IPS (SNIPS):** divide by the mean of `1/π`.
- **Doubly robust:** combine a model with the IPS correction (Unit 5).

Support matters: if the new policy shows an item where the logging policy never did, no reweighting can estimate it. Randomize somewhere, or accept the assumption.

### 2.5 Dwell, completion, and the meaning of a signal

Dwell time is a proxy for attention, not for satisfaction. Long dwell can mean reading, or leaving the phone on the table. Short dwell can mean a decisive skip or a fast read.

Better practice is to combine:

- **Directional pairs:** save vs hide, follow vs report, completion vs early exit.
- **Context:** dwell relative to the item's length.
- **Surveys:** a sampled "was this useful?" probe, calibrated against behavior.
- **Counterfactual checks:** does changing the ranking change the judgment?

The **clickbait gap** is the gap between click-through and post-click satisfaction. A system optimizing clicks alone will cross it in the wrong direction.

### 2.6 Feedback loops

Three mechanisms:

1. **Exposure bias.** The model learns from what was shown. Items never shown have no data, so they stay unshown. Fix: exploration (Unit 6).
2. **Popularity feedback.** Clicks make items rank higher, which makes them get more clicks. Fix: evaluation with propensity correction, or deliberate diversity.
3. **User adaptation.** People change what they do in response to the feed. The distribution moves because the system acts. Fix: long-term holdouts and repeated measurement.

A model is not a mirror of the world. It is a participant.

### 2.7 Privacy and consent

**Contextual integrity** (Nissenbaum): a flow of information is private when it matches the norms of the context. "My friend saw my like" may violate a norm even if I posted publicly in another context.

**Re-identification.** The Netflix Prize dataset was released as anonymous ratings with scrambled ids. Narayanan and Shmatikov matched it against public IMDb ratings and identified users. Removing names is not anonymization. The older guarantee, **k-anonymity**, requires each record to be indistinguishable from at least `k − 1` others on the released quasi-identifiers; it fails under homogeneity and background knowledge, which is why differential privacy is the stronger statement.

**Differential privacy.** A randomized mechanism `M` is `(ε, δ)`-DP if for neighboring datasets `D, D'` and all outputs `S`:

```
P[M(D) ∈ S] ≤ e^ε P[M(D') ∈ S] + δ
```

The Laplace mechanism adds `Lap(Δ/ε)` noise for sensitivity `Δ`. DP-SGD clips per-example gradients and adds Gaussian noise. For recommendations, DP protects the interaction matrix during training, at a measurable cost in utility. That cost is a budget decision, not a binary.

**Consent.** A checkbox is not consent if the alternative is no service. The meaningful questions: what is collected, what is inferred, how long it is kept, who can see it, and can it be deleted.

## Formal core

**Definition (propensity).** `π(a | x) = P(logging policy takes action a in context x)`. With `π(a | x) > 0` wherever the evaluation policy acts, IPS is unbiased for the evaluation policy's value. *Proof:* `E_{a ~ π}[ (π_e(a|x)/π(a|x)) r(x,a) ] = Σ_a π(a|x) · (π_e(a|x)/π(a|x)) · r(x,a) = Σ_a π_e(a|x) r(x,a) = V(π_e)`. ∎

**Variance.** `Var(IPS) = (1/n) Var(π_e r / π)`. It explodes as `π → 0`. The effective sample size is roughly `(Σ w)² / Σ w²` with `w = π_e / π`.

**Bayesian preference update.** With a `Beta(α, β)` prior over "likes this category", a like updates to `(α+1, β)` and a skip to `(α, β+1)`. The posterior mean is `(α + likes) / (α + β + likes + skips)`. The prior is a regularizer and a statement about how much one action should move belief.

**Label decomposition.** An observed click is `c = e · (r + (1 − r) · u)` (examined, and then either relevant or clicked anyway). The best you can identify from logs depends on which factors you assume.

## Applied case studies

### Case 2.1 · Spotify: streams, skips, saves, playlists

**What it is.** Music and podcasts, with several recommender surfaces (home, radio, Discover Weekly, autoplay).

**Public record.** Spotify's engineering blog describes collaborative filtering and NLP over playlists, word2vec-style embedding of tracks, and deep models for podcast and music recommendation. Subscribers can inspect a "taste profile" from the privacy settings.

**Signals.** Streams, completion, skips (early skips are the loudest), saves, playlist adds, repeats, follows, time of day.

**Design lesson.** A skip is ambiguous: the wrong song or the right song at the wrong moment. Contextual signals (time, device, activity) carry much of the meaning. The interface offers a small number of high-intent actions (save, add to playlist) that are worth more than many low-intent ones.

**What we do not know.** The current model, the weights, and how much the taste-profile view reflects the production model. Treat the blog as a description of a moment.

### Case 2.2 · TikTok: the completion loop

**What it is.** Short vertical video with a For You page.

**Public record.** TikTok's own statements describe signals including likes, comments, shares, follows, watch completion, replays, skips, and device/language context. DSA transparency reports and the European Commission's proceedings under the DSA add regulator-visible claims.

**Signals.** Completion and rewatch are stronger than clicks, because the unit is short and the cost of a skip is low.

**Design lesson.** The feedback loop is tight: every swipe is a label, and the interface makes the label nearly free. The system's data advantage is the density of the loop, not a single model.

**What we do not know.** Weights, training data, the effect of the "not interested" control. The company's descriptions are corporate statements; independent audits are limited by black-box access.

### Case 2.3 · Netflix: from stars to thumbs

**What it is.** Video recommendation across rows and a top-10 list.

**Public record.** Netflix ran the Netflix Prize (2006–2009) for rating prediction, then concluded that the prize-winning accuracy gains did not translate into business value for their setting. In 2017 they replaced five-star ratings with thumbs up/down and later added "double thumbs". Their engineering blog describes two-stage ranking and contextual bandits for artwork selection.

**Signals.** Views, completion, thumbs, title-level browsing, time of day, device.

**Design lesson.** The rating interface is a model of the person's intent. Stars invited a *judgment of the film*; thumbs invite a *judgment of the fit for me*. The change in interface changed the meaning of the label. That is a signal-design decision, not a model improvement.

**What we do not know.** The current weights and the causal effect of the thumbs change. Netflix's public statements are the source, and they are interested parties.

### Case 2.4 · Amazon: purchases are not preferences

**What it is.** Product recommendations driven by purchase and browse data.

**Public record.** Amazon's 2003 item-to-item collaborative filtering paper (Linden, Smith, York) described the core: "customers who bought X also bought Y", precomputed for scale. The company now uses much richer models and ads.

**Signals.** Purchases, page views, searches, carts, returns.

**Design lesson.** A purchase is a high-intent signal but a poor satisfaction label: returns, regrets, and gifts all break it. The best signal for "show me something I might like" is often the *browse* sequence, not the purchase.

**What we do not know.** How much of the ranking is organic vs sponsored. On ad-funded surfaces, the incentive is to make the two indistinguishable.

## Studio 2 · Signal inventory and event schema

**Brief.** For one app, produce a signal inventory and a minimal event schema that would let you estimate relevance without position bias.

**Constraints.**

- At least 12 signals across the six kinds.
- For each: what it measures, what a person would think it means, how it could be wrong.
- An event schema with 8–10 fields, a rationale for each, and one event that is deliberately *not* logged (with a privacy reason).
- One paragraph on how you would estimate position propensities.

**Deliverables.**

1. Signal table with a "legibility" column (is this signal visible to the user?).
2. Event schema as a table or a short JSON schema.
3. One-page memo: the signal you would not collect, and why.

**Critique criteria.** Precision of the schema; honest ambiguity; privacy reasoning; the not-collected signal is argued, not performed.

## Problem set 2

**P2.1 (IPS, compute).** Slot propensities `[0.5, 0.25, 0.15, 0.1]` over 200 impressions. Slot 2 gets 30 clicks, slot 4 gets 5. Compute the IPS relevance estimate for each slot. Compare with the naive click rate. Which is biased, and in which direction?

**P2.2 (Variance).** For the same data, compute the effective sample size of the IPS estimator using `(Σ w)² / Σ w²` with weights `1/π`. What does it say about relying on slot 4?

**P2.3 (Click model).** Under the cascade model with `r = [0.5, 0.5, 0.5]` and all `e_p = 1`, compute the click probability at each of the three positions. Explain the shape.

**P2.4 (Schema design).** Add the minimum fields to this event to support both position-bias correction and a session-based sequence model: `{user, item, clicked, ts}`. Justify each added field.

**P2.5 (Privacy threat model).** A dating app logs precise location, swipe times, and message lengths. List three inferences an attacker could make, the harm of each, and one mitigation per inference. Distinguish re-identification from attribute inference.

**P2.6 (Bayesian update).** A `Beta(2, 8)` prior over "likes long reads". The user saves two long reads and skips one. Give the posterior mean before and after. How much should one skip move the belief?

**Hints.** P2.1: `(clicks / impressions) / π_p`. P2.3: first item is always examined; later items are examined only if nothing was clicked.

## Seminar discussion

1. Suchman says action is situated, not planned. What does that imply for an event log that records only the plan?
2. Crawford calls data "captured". Which of your signals is captured and which is made?
3. Is dwell time a measure of attention or of the phone's position in the room?
4. If a model can predict a protected attribute from behavior, is it discrimination to use it? What if the model never sees the attribute?
5. What would a consent dialog have to say to be honest? Write the first sentence.

## Reflection

One page: what did you choose *not* to collect, and what could you learn if you were wrong?

## Assessment rubric (Studio 2)

| Criterion | Emerging | Competent | Strong |
|---|---|---|---|
| Signal inventory | Obvious signals only | Six kinds, with examples | Describes what each signal would mean to a person |
| Schema | Missing fields | Complete enough to learn | Every field has a use and a privacy stance |
| Bias plan | "Just use clicks" | Names position bias | Describes a propensity estimate and its limits |
| Privacy | Generic concern | Names inferences and harms | Distinguishes re-identification, inference, and consent |
| Craft | Hard to follow | Clear | Another team could implement it |

## Further reading

- Kate Crawford and danah boyd, "Critical Questions for Big Data" (*Information, Communication & Society*, 2012).
- Matthew Salganik, *Bit by Bit: Social Research in the Digital Age* (2018), ch. on privacy, free online.
- Thorsten Joachims, Adith Swaminathan, Tobias Schnabel, "Unbiased Learning-to-Rank with Biased Feedback" (WSDM 2017).
- Cynthia Dwork and Aaron Roth, "The Algorithmic Foundations of Differential Privacy" (2014), ch. 2–3 for the formal core.

## Terms introduced

Event schema · impression · implicit feedback · explicit feedback · inferred attribute · position bias · examination probability · position-based model · cascade model · dynamic Bayesian network · propensity · inverse propensity scoring · self-normalized IPS · effective sample size · clickbait gap · exposure bias · popularity feedback · contextual integrity · re-identification · differential privacy · DP-SGD · k-anonymity
