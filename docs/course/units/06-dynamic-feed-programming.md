# Unit 6 · Dynamic Feed Programming

> A feed is not a function that returns a list. It is a process that changes its own inputs, one refresh at a time.

| | |
|---|---|
| Weeks | 12–13 |
| Seminar | 3 h + 3 h studio |
| Studio | Refreshable feed |
| Prerequisites | Units 3 and 5; `foundations.md` §10 |
| Assessment | Studio 6, Problem Set 3 (second half) |

## Overview

Every feed is stateful. It remembers what you saw, what you skipped, what you searched five minutes ago, and what it already showed you this session. It decides a *slate* rather than an item, under constraints (dedupe, freshness, diversity, ads, policy). It may explore deliberately, and it may be evaluated on a horizon longer than any A/B test.

This unit makes that process explicit. You will model a session as a Markov decision process, generate slates with greedy and diversity-aware methods, add exploration with bandits, implement refresh semantics that do not lie, and evaluate a policy from logged data when the logs were produced by a different policy.

The applied thread: Yahoo News' contextual bandit, Netflix's artwork personalization, YouTube's long-run satisfaction work, TikTok's session loop, and Spotify's autoplay.

## Learning objectives

By the end of this unit you can:

1. Write a session MDP: state, action, reward, transition, horizon.
2. Generate a slate with MMR, explain the λ trade-off, and compute the greedy submodular guarantee.
3. Implement UCB and Thompson sampling, and compare their regret on a simulated environment.
4. Explain why slate-level off-policy evaluation is hard and name two lower-variance alternatives.
5. Design refresh semantics: cursor, seen set, idempotency, cache invalidation, and fallback.
6. Measure a long-run effect with a holdout, and state what the holdout cannot see.

## Key questions

- What is the state of a feed session, and what is the action?
- Should a feed explore? Who pays for the exploration, and who gets the benefit?
- Why is "refresh" harder than "next page"?
- Can a four-week experiment see a one-year harm?

## Reading map

Required:

- [R6-1] Richard Bellman, *Dynamic Programming* (1957), ch. 1.
- [R6-2] Stuart Russell and Peter Norvig, *Artificial Intelligence: A Modern Approach*, ch. 17 (MDPs) in the 4th edition.
- [R6-3] Jaime Carbonell and Jade Goldstein, "The Use of MMR, Diversity-Based Reranking for Reordering Documents and Producing Summaries" (SIGIR 1998).

Technical:

- [R6-4] Lihong Li et al., "A Contextual-Bandit Approach to Personalized News Article Recommendation" (WWW 2010).
- [R6-5] Peter Auer, Nicolò Cesa-Bianchi, Paul Fischer, "Finite-Time Analysis of the Multiarmed Bandit Problem" (*Machine Learning*, 2002).
- [R6-6] Olivier Chapelle and Lihong Li, "An Empirical Evaluation of Thompson Sampling" (NeurIPS 2011).
- [R6-7] Rómer Rosales, Haibin Cheng, Eren Manavoglu, "Post-Click Conversion Modeling and Analysis for Non-Guaranteed Delivery Display Advertising" (WSDM 2012) or a comparable production bandit paper.

Social science:

- [R6-8] Kate Starbird, "Examining the Alternative Media Ecosystem Through the Production of Alternative Narratives of Mass Shooting Events on Twitter" (ICWSM 2017).
- [R6-9] Eytan Bakshy, Solomon Messing, Lada Adamic, "Exposure to Ideologically Diverse News and Opinion on Facebook" (*Science*, 2015).
- [R6-10] Flaxman, Goel, Rao, "Filter Bubbles, Echo Chambers, and Online News Consumption" (*Public Opinion Quarterly*, 2016).

## Lecture

### 6.1 The session as an MDP

A feed session is a controlled process:

```
state s_t  = (user, session history, seen items, time, current slate position, model state)
action a_t = a slate (or the next item, or a refresh)
reward r_t = click, dwell, completion, satisfaction, or a cost
transition P(s_{t+1} | s_t, a_t)
policy π(a | s)
```

The Bellman equation:

```
V(s) = max_a [ r(s, a) + γ Σ_{s'} P(s' | s, a) V(s') ]
```

Why the MDP framing earns its keep:

- It forces you to say what the state is. Most "the algorithm" disputes are really disputes about what state the system remembers.
- It separates immediate reward from long-run value. A click now can reduce satisfaction later.
- It makes exploration a decision with a cost, not a default.

Why it can mislead: production feeds are partially observable, non-stationary, and multi-agent (other people's actions change the content pool). A clean MDP is a model, not the system.

### 6.2 Slate generation

Ranking items independently and taking the top-k ignores interactions. Two near-duplicate posts in the top five waste a slot. A slate should maximize a set function `F(S)` subject to constraints:

```
max_{S, |S|=k}  F(S)
subject to  duplicates(S) = 0
            freshness(S) ≥ f_min
            ad_count(S) ≤ a_max
            policy_floors(S) satisfied
```

**Maximal Marginal Relevance (MMR).**

```
MMR = argmax_{i ∈ R \ S} [ λ · sim(i, q) − (1 − λ) · max_{j ∈ S} sim(i, j) ]
```

`λ = 1` is pure relevance; `λ = 0` is pure diversity. **Worked example.** Relevance `a = 0.9, b = 0.8, c = 0.7, d = 0.6`; similarities `a-b = 0.9, a-c = 0.6, a-d = 0.1, b-c = 0.7, b-d = 0.2, c-d = 0.8`; `λ = 0.7`.

```
Pick 1: max relevance → a (0.9)
Pick 2: b: .7(.8) − .3(.9) = 0.29
        c: .7(.7) − .3(.6) = 0.31
        d: .7(.6) − .3(.1) = 0.39  → d
Pick 3: b: .56 − .3(.9) = 0.29
        c: .49 − .3(.8) = 0.25      → b
Pick 4: c
Order: a, d, b, c   (λ = 1 would give a, b, c, d)
```

**Submodular maximization.** If `F` is monotone and submodular (diminishing returns), greedy is within `1 − 1/e ≈ 0.632` of the optimum (Nemhauser, Wolsey, Fisher, 1978). Diversity, coverage, and facility-location objectives are submodular. This is the one place where an approximation has a guarantee instead of a hope.

**DP alternatives.** Exact slate optimization is combinatorial; dynamic programming helps when the slate has structure (e.g., position-dependent examination and a small item set), and integer programming helps when the constraints are the hard part.

### 6.3 Exploration

The exploration–exploitation trade-off:

- **ε-greedy.** Explore with probability ε. Regret can be linear if ε is constant.
- **UCB1.** `argmax_a [ μ̂_a + sqrt(2 ln t / n_a) ]`. Regret `O(√(KT ln T))`.
- **Thompson sampling.** Sample from the posterior, act greedily. Beta–Bernoulli is exact and cheap.
- **LinUCB.** `argmax_a [ x_aᵀ θ̂ + α sqrt(x_aᵀ A_a⁻¹ x_a) ]`. Contextual, with a confidence ellipsoid.
- **Constrained / safe exploration.** Never explore an action that violates a hard constraint (policy, safety, spend). Explore within the feasible set.

**Worked UCB.** Arms with means `[0.5, 0.6, 0.55]`, counts `[100, 10, 20]`, `t = 130`:

```
arm 1: 0.5 + sqrt(2 ln 130 / 100) = 0.5 + 0.312 = 0.812
arm 2: 0.6 + sqrt(2 ln 130 / 10)  = 0.6 + 0.987 = 1.587
arm 3: 0.55 + sqrt(2 ln 130 / 20) = 0.55 + 0.698 = 1.248  → choose arm 2
```

The optimistic bonus is doing the work: the arm with few pulls is attractive even though its mean is not the best.

**Thompson, in one paragraph.** Keep a posterior over each arm's reward. Sample one value per arm, pick the best sample. With Beta–Bernoulli, a like updates `(α, β)` to `(α+1, β)` and a skip to `(α, β+1)`. Arms that might be great get sampled often; arms that are probably bad get sampled rarely. No tuning, and it handles delayed feedback if you update when the reward arrives.

**The ethics of exploration.** A bandit experiment shows some people worse items to learn. The cost is borne by users; the benefit is shared. Consent, magnitude, reversibility, and a cap on the loss are design decisions, not technical ones.

### 6.4 Reinforcement learning, honestly

RL extends bandits to delayed rewards and state transitions. In recommendation:

- **Q-learning** learns `Q(s, a)` from transitions; it needs lots of logged transitions under the current policy.
- **Policy gradient** optimizes a parametric policy; high variance, needs baselines.
- **Model-based** approaches learn a simulator; the sim-to-real gap is the risk.
- **Off-policy evaluation** is the bottleneck. Without reliable OPE, an RL policy cannot be safely compared to production.

Most production gains attributed to "RL" come from bandits with good context, better reward models, or better slates. Say which one you mean.

### 6.5 Refresh semantics

A refresh is a state transition, and most refresh bugs are state bugs:

| Concern | Question | Failure |
|---|---|---|
| Identity | What makes two refreshes the same? | Duplicates after a retry |
| Cursor | Where does the next page start? | Skipped or repeated items |
| Seen set | What has this session already shown? | The same post twice |
| Idempotency | Can the request be replayed? | Double-counted impressions |
| Cache | What may be reused, for how long? | Stale feed after a dismissal |
| Consistency | Does the UI match the server? | Optimistic card that never existed |
| Fallback | What if ranking fails? | Empty screen or infinite spinner |

Design rule: the refresh request carries a session id, a cursor, and the seen set (or a server-side reference to it), and it returns the next slate plus the new cursor. The server is the source of truth; the client renders and logs. The UI never invents an item.

**Auto-refresh vs manual.** Auto-refresh maximizes freshness and minimizes user agency; manual refresh does the reverse. The default is a claim about what the person wants.

### 6.6 Long-run effects

Short experiments cannot see:

- **Habituation.** The same content stops satisfying.
- **Taste drift.** The feed changes what you like.
- **Diversity collapse.** The model narrows the pool.
- **Social externalities.** What one person posts changes another's feed.

Measurement: long-term holdouts, cumulative metrics, reversal experiments (turn it off and see whether the effect persists), and qualitative studies. Each has a cost and a limit.

### 6.7 Serving

```
client -> API -> feature store -> candidate services -> ranker -> re-ranker -> cache -> response
                   |                    |                 |            |
                 online/offline skew   ANN index        model ver    policy
```

The engineering failure modes that change the algorithm:

- **Training–serving skew:** a feature computed differently online and offline.
- **Stale index:** new items are unretrievable for hours.
- **Cache poisoning:** a personalization cache keyed only by user serves the wrong context.
- **Fallback ranking:** popularity is not neutral; it is a policy.
- **Logging gaps:** no propensities, no OPE.

## Formal core

**Bellman.** `V* = max_a [R + γ P V*]`; the fixed point exists for `γ < 1` or finite horizons. Q-learning updates `Q(s,a) ← Q + α[r + γ max_a' Q(s',a') − Q(s,a)]`.

**Submodular guarantee.** For monotone submodular `F`, greedy `S_k` satisfies `F(S_k) ≥ (1 − 1/e) F(OPT)`. *Proof sketch:* marginal gains are non-increasing; the greedy gain is at least `(F(OPT) − F(S_k))/k` at each step; solving the recurrence gives the bound. ∎

**UCB regret.** For `K` arms and `T` rounds, UCB1 has expected regret `O(√(KT ln T))`. *Proof sketch:* each pull of a suboptimal arm is charged to its confidence radius, which shrinks as `1/√n`; summing over pulls gives the bound. ∎

**Slate OPE.** The propensity of a slate is `Π_j π(a_j | prefix_j)`, which is exponentially small in the slate size. Item-level IPS reweights each logged item, at the cost of ignoring slate interactions; the pseudo-policy approach evaluates the scoring function rather than the slate. Both trade bias for variance.

## Applied case studies

### Case 6.1 · Yahoo News contextual bandit

**What it is.** The canonical production bandit paper (Li et al., 2010).

**Public record.** Yahoo deployed a LinUCB-style algorithm to choose news articles for the front page, evaluated on logged data and an online test, with click-through as the reward.

**Mechanism.** Contextual features (user, article), exploration bonus, per-item ridge regression.

**Design lesson.** The value came from exploration as a service: the system improved by showing some articles it was unsure about. The cost was clicks, not weeks.

**What we do not know.** The current system. This is a 2010 snapshot.

### Case 6.2 · Netflix artwork personalization

**What it is.** Choosing which thumbnail to show for the same title, per person.

**Public record.** Netflix's technology blog described contextual bandits for artwork selection, with member engagement as the reward.

**Mechanism.** Many artwork variants per title, contextual reward model, exploration to find the best match.

**Design lesson.** The recommendation is the whole card, not just the title. The image is a claim about the content, and a misleading one is a dark pattern even if it raises clicks.

**What we do not know.** The reward weights and the guardrails against misleading artwork.

### Case 6.3 · YouTube's long-run satisfaction work

**What it is.** A system at a scale where long-run effects are a business question.

**Public record.** YouTube has published blog posts about using surveys and quality signals in ranking, and about reducing "borderline" recommendations. The 2016 paper describes watch time as the objective at that time.

**Design lesson.** The move from a single engagement metric to a quality signal is exactly the Unit 5 argument, implemented in Unit 6's machinery: a reward model plus a bandit/RL layer plus a holdout.

**What we do not know.** The current reward definition and the causal effects on well-being.

### Case 6.4 · TikTok's session loop

**What it is.** Short video, continuous session, fast feedback.

**Public record.** Company statements describe session signals and completion; the EU's Digital Services Act requires systemic-risk assessments of the recommender for very large platforms.

**Design lesson.** When the reward arrives every few seconds, the bandit is very fast. That is both the product advantage and the ethical risk: exploration costs are paid in seconds, and the loop can optimize a person's state rather than their goals.

**What we do not know.** The reward weights and the long-run effects.

## Studio 6 · Refreshable feed

**Brief.** Build a feed that keeps state and refreshes honestly.

**Constraints.**

- A seen set, a freshness rule, and a diversity step (MMR or a hard cap per topic).
- One exploration mechanism (ε-greedy, UCB, or Thompson) with a visible record of each choice.
- Refresh with a cursor and idempotent requests; a replay must not duplicate impressions.
- A before/after trace: state → action → reward → next state for at least five decisions.
- One simulation comparing exploration to no exploration over the same content pool.

**Deliverables.**

1. Working prototype (HTML/JS is fine).
2. State diagram and the refresh protocol.
3. Trace table and a one-paragraph verdict on whether exploration helped.

**Critique criteria.** State is honest; refresh is idempotent; exploration is justified; the trace can be checked by hand.

## Problem set 6

**P6.1 (MMR, compute).** Using the example in §6.2, compute the slate for `λ = 0.3` and compare with `λ = 0.7`. At what `λ` does the order change from relevance-first to diversity-first?

**P6.2 (Submodular).** Three sets with `F(∅) = 0`, `F({a}) = 6`, `F({b}) = 5`, `F({c}) = 4`, `F({a,b}) = 8`, `F({a,c}) = 7`, `F({b,c}) = 6`, `F({a,b,c}) = 9`. Is `F` submodular? Run greedy for `k = 2` and compare with the optimum. Compute the ratio and compare with `1 − 1/e`.

**P6.3 (UCB, compute).** Four arms, means `[0.3, 0.5, 0.45, 0.4]`, counts `[50, 5, 10, 2]`, `t = 67`. Which arm does UCB1 pick?

**P6.4 (Thompson).** Two arms, `Beta(3, 7)` and `Beta(8, 12)`. Compute means and variances. Give one sample outcome that reverses the greedy choice, and explain why that is the point.

**P6.5 (MDP).** Model a three-step session with states {fresh, engaged, bored} and actions {show similar, show diverse, stop}. Write the reward and transition tables (your choice, justified), and solve `V` for `γ = 0.9` by value iteration for two sweeps.

**P6.6 (Slate OPE).** A slate of 10 items with per-slot propensities of 0.1 has a slate propensity of `10^-10`. Explain the variance consequence and describe one lower-variance estimator.

**P6.7 (Refresh).** Write the request/response schema for an idempotent refresh with a cursor and a seen set. List three race conditions and how you handle each.

**P6.8 (Essay, 600 words).** "A feed should explore." Argue for or against, naming who bears the cost and who gets the benefit, and one constraint you would impose.

**Hints.** P6.2: check `F(A) + F(B) ≥ F(A∪B) + F(A∩B)` for all pairs.

## Seminar discussion

1. Bellman's DP assumes you know the model. What does a feed do when it does not?
2. MMR is 1998 and still in production. Why do simple diversity methods survive?
3. Is exploration on a person's attention different from exploration in an ad auction? Who consents?
4. What would it take to measure a one-year effect? Is it worth it?
5. Starbird studies a media ecosystem, not a feed. What does her method add to a bandit analysis?

## Reflection

One page: describe a time a product you use seemed to "learn" from you. What state do you think it kept, and what did it forget?

## Assessment rubric (Studio 6)

| Criterion | Emerging | Competent | Strong |
|---|---|---|---|
| State | Seen list only | Full session state | State diagram matches code |
| Slate | Top-k | Diversity step | λ justified and sensitivity shown |
| Exploration | None or random | UCB or Thompson | Reward model + regret comparison |
| Refresh | Duplicates | Idempotent | Races handled and tested |
| Trace | Output only | State-action-reward table | Hand-checkable and reproducible |

## Further reading

- Shipra Agrawal and Navin Goyal, "Analysis of Thompson Sampling for the Multi-armed Bandit Problem" (COLT 2012).
- Rishabh Agarwal et al., "Deep Reinforcement Learning at the Edge of the Statistical Precipice" (NeurIPS 2021), for OPE reporting.
- Martin Mladenov et al., "Demonstrating Principled Uncertainty Modeling for Recommender Ecosystems with RecSim NG" (RecSys 2020), for simulation environments.
- Preetam Nandy, Cyrus DiCiccio, Divya Venugopalan, Heloise Logan, Kinjal Basu, Noureddine El Karoui, "Achieving Fairness via Post-Processing in Web-Scale Recommender Systems" (FAccT 2022).

## Terms introduced

Session state · MDP · Bellman equation · value function · Q-learning · policy gradient · slate · MMR · submodular · greedy guarantee · exploration · exploitation · regret · UCB · Thompson sampling · LinUCB · contextual bandit · safe exploration · off-policy evaluation · pseudo-policy · cursor · idempotency · cache invalidation · seen set · fallback ranking · training–serving skew · long-term holdout · habituation · diversity collapse
