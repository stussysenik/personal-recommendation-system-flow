# Unit 3 · The Shape of Personalization

> A recommender is a compression of other people's behavior into a guess about yours. The guess is a ranking, and the ranking is the product.

| | |
|---|---|
| Weeks | 5–6 |
| Seminar | 3 h + 3 h studio |
| Studio | Rule chain + scoring notebook |
| Prerequisites | Unit 2; `foundations.md` §3–5, §7 |
| Assessment | Studio 3, Problem Set 2 (first half) |

## Overview

This is the technical spine of the course. We start from a utility matrix and build, in order: content-based similarity, neighborhood collaborative filtering, matrix factorization, pairwise and listwise ranking losses, two-tower retrieval, and sequence models. Every step is derived, not asserted, and every step is connected to what it costs at production scale.

The organizing idea is the **funnel**. A large catalog cannot be scored exhaustively under a latency budget, so systems retrieve a few thousand candidates, rank them, re-rank a slate, and present a dozen. Each stage has a different objective and a different evaluation. Confusing the stages is the most common architectural error in student projects and in product debates.

The applied thread: Netflix Prize, YouTube's 2016 two-stage system, Spotify's playlist embeddings, TikTok's For You, and Amazon's item-to-item graph.

## Learning objectives

By the end of this unit you can:

1. Implement item-item cosine similarity, matrix factorization by SGD, and implicit ALS, and explain when each is appropriate.
2. Derive the ALS update for implicit feedback, including the Gram-matrix trick.
3. Write the BPR and sampled-softmax objectives, compute their gradients, and explain what each optimizes.
4. Diagram a two-stage retrieval–ranking system and state the metric for each stage.
5. Explain cold start, popularity bias, and the sampled-metric trap, with a mitigation for each.
6. Evaluate a recommender with the right offline protocol: temporal split, full ranking, and a baseline.

## Key questions

- Is collaborative filtering a theory of taste or a compression scheme?
- Why does a model that wins the RMSE prize fail to ship?
- What exactly is a "candidate", and what does it cost to retrieve one?
- When does a sequence model beat a matrix factorization, and when is it just more parameters?
- What does an LLM change about recommendation, and what does it not?

## Reading map

Required:

- [R3-1] Yehuda Koren, Robert Bell, Chris Volinsky, "Matrix Factorization Techniques for Recommender Systems" (*IEEE Computer*, 2009).
- [R3-2] Jure Leskovec, Anand Rajaraman, Jeffrey Ullman, *Mining of Massive Datasets*, ch. 9 ("Recommendation Systems"). Free online.
- [R3-3] Tarleton Gillespie, "The Relevance of Algorithms", in *Media Technologies* (MIT Press, 2014).

Technical:

- [R3-4] Badrul Sarwar et al., "Item-Based Collaborative Filtering Recommendation Algorithms" (WWW 2001).
- [R3-5] Steffen Rendle et al., "BPR: Bayesian Personalized Ranking from Implicit Feedback" (UAI 2009).
- [R3-6] Paul Covington, Jay Adams, Emre Sargin, "Deep Neural Networks for YouTube Recommendations" (RecSys 2016).
- [R3-7] Xiangnan He et al., "Neural Collaborative Filtering" (WWW 2017).
- [R3-8] Wang-Cheng Kang and Julian McAuley, "Self-Attentive Sequential Recommendation" (ICDM 2018).
- [R3-9] Walid Krichene and Steffen Rendle, "On Sampled Metrics for Item Recommendation" (KDD 2020).

Design and social science:

- [R3-10] Jonathan Grudin, *From Tool to Partner: The Evolution of Human–Computer Interaction* (2017), ch. 1–2.
- [R3-11] Taina Bucher, *If…Then*, ch. 1, for the "algorithm" as a socially constructed category.
- [R3-12] Eric Niiler, "Can AI Be a Fair Judge in Court? Estonia Thinks So" (*Wired*, 2019), as a caution on translating a model into a decision.

Optional:

- Yehuda Koren, "The BellKor Solution to the Netflix Grand Prize" (2009).
- Charu Aggarwal, *Recommender Systems: The Textbook* (2016), ch. 1–3.
- Francesco Ricci, Lior Rokach, Bracha Shapira (eds.), *Recommender Systems Handbook* (3rd ed., 2022).

## Lecture

### 3.1 The utility matrix

Users (rows) by items (columns), mostly empty:

```
        i1   i2   i3   i4
  u1     5    3    ?    ?
  u2     4    ?    2    ?
  u3     ?    1    ?    5
```

The question "what goes in the `?`" has four classical answers:

| Family | Idea | Strength | Weakness |
|---|---|---|---|
| Content-based | Similar items to what you liked | Cold start for items; explainable | Over-specializes; needs item features |
| Collaborative | Similar people liked it | Discovers surprising items | Cold start; popularity bias; sparse |
| Hybrid | Combine both | Practical default | More moving parts |
| Learned ranking | Optimize the order directly | Matches the product metric | Needs logs, labels, and care |

The rest of the unit fills in the strengths and weaknesses.

### 3.2 Content-based: from text to vectors

Represent each item by its features. For text, TF-IDF or BM25 (foundations §6); for images, audio, or video, an embedding from a pretrained model. Score with cosine:

```
s(u, i) = cos(profile(u), vec(i)),   profile(u) = Σ_{j ∈ liked(u)} w_uj · vec(j)
```

This is Rocchio relevance feedback with an embedding. It works on day one and it is legible ("because it is similar to X"). It fails by narrowing: the user's profile becomes a point, and the feed converges to the nearest neighbor of the nearest neighbor.

The fix is not a bigger model; it is exploration and diversity (Unit 6).

### 3.3 Neighborhood collaborative filtering

Item-item: precompute `sim(i, j)` from the columns, then score an item by the weighted sum of the user's interactions with its neighbors.

**Worked example.** Interaction matrix (users × items):

```
        i1  i2  i3
  u1     1   1   0
  u2     1   1   1
  u3     0   1   1
```

Item vectors: `i1 = [1,1,0]`, `i2 = [1,1,1]`, `i3 = [0,1,1]`.

```
sim(1,2) = 2 / (√2 · √3) = 0.816
sim(1,3) = 1 / (√2 · √2) = 0.500
sim(2,3) = 2 / (√3 · √2) = 0.816
```

For `u3`, who interacted with `i2` and `i3`, the score for `i1` is `0.816 + 0.5 = 1.316` before normalization. Neighborhood methods are still strong baselines: they are cheap, incremental, and explainable. Their weakness is that similarity is local; they cannot represent "people who like A and B tend to like C even though C is unlike both".

### 3.4 Matrix factorization

Assume `r_ui ≈ x_u · y_i` with `x_u, y_i ∈ R^d`, `d ≪ min(|U|, |I|)`. With biases:

```
r̂_ui = μ + b_u + b_i + x_uᵀ y_i
```

The objective is regularized squared error over observed entries:

```
L = Σ_{(u,i) ∈ O} (r_ui − r̂_ui)² + λ(‖x_u‖² + ‖y_i‖² + b_u² + b_i²)
```

SGD updates, with error `e_ui = r_ui − r̂_ui`:

```
x_u ← x_u + η (e_ui y_i − λ x_u)
y_i ← y_i + η (e_ui x_u − λ y_i)
b_u ← b_u + η (e_ui − λ b_u)
b_i ← b_i + η (e_ui − λ b_i)
```

**Why ALS.** Alternating least squares fixes `Y` and solves for each `x_u` in closed form:

```
x_u = (Σ_{i ∈ I_u} y_i y_iᵀ + λI)⁻¹ Σ_{i ∈ I_u} r_ui y_i
```

Each step is a ridge regression, parallelizable across users. The biconvex objective decreases at every step and converges to a local optimum.

**Implicit feedback.** With `p_ui = 1[r_ui > 0]` and confidence `c_ui = 1 + α r_ui`, minimize:

```
L = Σ_{u,i} c_ui (p_ui − x_uᵀ y_i)² + λ(Σ_u ‖x_u‖² + Σ_i ‖y_i‖²)
```

The solution for `x_u` uses `C^u = diag(c_ui)`:

```
x_u = (Yᵀ C^u Y + λI)⁻¹ Yᵀ C^u p_u
```

The Gram-matrix trick makes it tractable: `C^u = I + C^u − I`, and `C^u − I` is nonzero only for observed items, so:

```
Yᵀ C^u Y = YᵀY + Yᵀ (C^u − I) Y
```

`YᵀY` is shared across all users and precomputed once per iteration. This is why implicit ALS was the workhorse of large-scale recommendation before deep retrieval.

### 3.5 Ranking losses

Squared error optimizes rating prediction. Feeds optimize order. Three families:

**Pointwise.** Treat each `(user, item)` as a classification or regression example. Logistic loss:

```
L = −Σ [ y log σ(s) + (1 − y) log(1 − σ(s)) ]
```

Easy, but it treats unobserved items as negatives, which they are not.

**Pairwise (BPR).** For user `u`, a positive `i` and a negative `j`:

```
L = −Σ ln σ(ŝ_uij) + λ‖Θ‖²,   ŝ_uij = s(u,i) − s(u,j)
∂L/∂θ = −(1 − σ(ŝ_uij)) · ∂ŝ_uij/∂θ
```

BPR says: rank observed items above unobserved ones. It is the Bayesian posterior under a preference likelihood, and it is the cleanest bridge from ratings to ranking.

**Worked step.** `x·i = 0.8`, `x·j = 0.3`, so `ŝ = 0.5`, `σ(0.5) = 0.622`, loss `= 0.475`. The gradient scale is `1 − 0.622 = 0.378`: confident pairs move less. That is the useful property of logistic losses.

**Listwise / softmax.** With one positive and many negatives:

```
L = −ln (exp(s_i) / Σ_j exp(s_j))
```

Full softmax is expensive over a million items. Sampled softmax replaces the denominator with the positive plus `K` sampled negatives. The sample distribution matters: if negatives are sampled by popularity, correct with the log-Q correction:

```
s'_j = s_j − ln q_j
```

where `q_j` is the probability that `j` was sampled. Without it, the model learns popularity.

**LambdaRank / LambdaNDCG.** Pairwise gradients weighted by the change in NDCG from swapping the pair:

```
λ_ij = −σ/(1 + exp(σ(ŝ_ij))) · |ΔNDCG_ij|
```

The metric is not differentiable; the weighting is the heuristic that makes the gradient point toward the metric. It works, and it is worth knowing that the justification is empirical.

### 3.6 Two-tower retrieval and the funnel

At scale, scoring every item is impossible. The two-stage design:

```
millions of items -> two-tower retrieval (100s-1000s) -> ranker (10s) -> re-ranker -> slate
```

Two-tower: a user encoder `f(u)` and an item encoder `g(i)`, trained with:

```
p(i | u) = exp(f(u)·g(i)) / Σ_j exp(f(u)·g(j))
```

At serving time, `g(i)` is precomputed for every item and stored in an approximate nearest-neighbor index (HNSW, IVF-PQ). The dot product becomes a maximum inner product search. Recall@k of the index against exact search is a first-class metric: a perfect ranker cannot recover an item the retriever missed.

The YouTube 2016 paper is the canonical description: candidate generation as extreme multiclass classification, ranking as a weighted logistic model, watch time as the objective. Its lesson is architectural: different stages optimize different things and are evaluated differently.

### 3.7 Sequences, transformers, and LLMs

A session is a sequence. SASRec applies self-attention to the item sequence, predicting the next item; BERT4Rec masks items and predicts them; HSTU and generative recommenders treat the interaction stream as tokens. The empirical question is whether the extra capacity buys anything over a tuned MF or item-item baseline on your data. Often it does at large scale and does not on a small academic dataset.

LLMs enter in three ways:

1. **As encoders.** Semantic embeddings of items and queries, used in retrieval.
2. **As rankers.** A prompt with user history and candidate items, ranked zero-shot or fine-tuned.
3. **As generators.** Produce a recommendation, an explanation, or a whole slate.

What they do not change: the need for evaluation, the position bias in the logs, the cold-start problem for new items, and the cost of serving. What they do change: the cold-start problem for *language-shaped* preferences ("I want something like X but sadder"), and the possibility of explaining a recommendation in the user's own terms.

### 3.8 Cold start, popularity, and the evaluation trap

- **Cold start.** New user: ask, use content, or explore. New item: content features, contextual bandits, or a guaranteed slot.
- **Popularity bias.** The rich get richer. Mitigate in the data (propensity), the model (regularization, calibration), or the output (diversity, calibration constraints).
- **The sampled-metric trap.** Evaluating with 100 sampled negatives makes every model look good and can reverse the ranking of models. Krichene and Rendle show it. Use full ranking when you can, or report the sampling protocol and never compare across protocols.
- **The temporal split.** Random splits leak the future. Train on the past, test on the next period.

## Formal core

**Definition (recommender).** A function `s: U × I × C → R` plus a policy that selects the top `k`. Learning picks `s` from a hypothesis class `H` to minimize expected loss over the distribution of interactions induced by the policy.

**Proposition 1 (SVD is optimal reconstruction, not optimal ranking).** Among rank-`k` matrices, `A_k = U_k Σ_k V_kᵀ` minimizes `‖A − B‖_F` (Eckart–Young). But the top-`k` entries of `A_k` need not maximize ranking metrics such as NDCG on the observed entries. Reconstruction error and ranking loss are different objectives. ∎

**Proposition 2 (BPR = pairwise logistic).** With preference likelihood `P(i >_u j) = σ(ŝ_uij)` and a Gaussian prior on parameters, the MAP estimate minimizes the BPR objective. *Proof sketch:* take `−log` of the posterior; the likelihood term is the log-sigmoid sum, the prior term is `λ‖Θ‖²`. ∎

**Proposition 3 (sampled softmax bias).** If negatives are drawn from `q` instead of the uniform/full distribution, the full-softmax logit can be recovered (up to a constant) by subtracting `ln q_j`. Without the correction, the learned score includes `ln q_j`, i.e., popularity. ∎

**Complexity.** Item-item scoring is `O(|I| · k)` for `k` neighbors per item; MF inference is `O(|I| d)` per user; two-tower retrieval is `O(log |I|)` with HNSW in expectation, at the cost of approximate recall.

## Applied case studies

### Case 3.1 · The Netflix Prize (2006–2009)

**What it is.** A $1M open competition to improve Netflix's rating prediction by 10% in RMSE.

**Public record.** About 100 million ratings, 480,000 users, 17,770 movies. The winning team, BellKor's Pragmatic Chaos, reached the threshold with a large ensemble of models. Netflix later said that the winning complexity did not translate into a product gain, and the second competition was cancelled over privacy concerns. The Prize dataset was subject to the Narayanan–Shmatikov re-identification attack.

**Mechanism.** Bias models + latent factor models + neighborhood models + gradient-boosted combinations.

**Design lesson.** The metric defined the competition, and the metric was not the product. A 10% RMSE gain can be invisible in the experience of choosing a movie. It also created a privacy externality that the participants did not internalize.

**What we do not know.** How much of the ensemble was ever deployed; the exact product value. Netflix's public statements are the source.

### Case 3.2 · YouTube's two-stage recommender (2016)

**What it is.** The paper most people mean when they say "industrial recommender".

**Public record.** Covington, Adams, Sargin describe candidate generation (a deep model over watch history and search tokens) and ranking (a weighted logistic model over richer features), with watch time as the objective and a careful treatment of position bias in training.

**Mechanism.** Funnel; embedding features; sampled softmax in candidate generation; weighted logistic loss in ranking; serving constraints.

**Design lesson.** The architecture, not the model, is the contribution: separate the recall problem from the precision problem, and choose an objective that reflects the product's theory of value.

**What we do not know.** The current system; the exact features; how watch time is combined with satisfaction today. The paper is a 2016 snapshot.

### Case 3.3 · Spotify's playlist embeddings

**What it is.** Music recommendation from listening and playlist co-occurrence.

**Public record.** Spotify's engineering blog describes embedding tracks with word2vec-style objectives over playlists, and later deep models for podcasts. Discover Weekly is a playlist product built on this class of method.

**Mechanism.** Items as words, playlists as sentences, co-occurrence as context; then ANN retrieval and ranking.

**Design lesson.** The product form (a weekly playlist) is part of the algorithm: it creates a bounded, reviewable, shareable artifact. A recommendation delivered as a list you can save is different from a stream you cannot inspect.

**What we do not know.** The current model; how much editorial curation remains.

### Case 3.4 · Amazon item-to-item (2003)

**What it is.** The scalable "customers who bought X also bought Y" system.

**Public record.** Linden, Smith, and York described precomputing item-item similarities from co-purchase data and serving them in real time, which scaled better than user-user neighborhoods.

**Mechanism.** Item-based neighborhood; offline similarity; online lookup.

**Design lesson.** The offline/online split is the architecture that made personalization affordable. The algorithm was simple; the systems decision was the innovation.

**What we do not know.** How much of today's surface is organic vs sponsored.

## Studio 3 · Rule chain + scoring notebook

**Brief.** Build a small recommender over the course's 20-item sample catalog (`site/course/data/sample-catalog.json`; source `docs/course/data/sample-catalog.json`), with two scorers, and defend one recommendation.

**Constraints.**

- One content-based scorer (TF-IDF or embedding cosine).
- One collaborative scorer (item-item or MF trained on the provided interaction log, `site/course/data/interactions.json`).
- A combined ranker with one weight you can change.
- Precision@5 and NDCG@5 on a temporal split, with a popularity baseline.
- A one-paragraph explanation of one recommendation, in the user's terms, that cites the signals.

**Deliverables.**

1. Notebook or script, runnable end to end.
2. Results table: baseline, content, collaborative, hybrid.
3. The explanation, plus one case where the explanation would be wrong.

**Critique criteria.** Correct split; baseline present; metric computed by hand-checkable code; explanation faithful to the model.

## Problem set 3

**P3.1 (Item-item, compute).** For the matrix in §3.3, compute `sim(1,2)`, `sim(1,3)`, `sim(2,3)` with cosine, then score `i1` for a user who liked `i2` and `i3`.

**P3.2 (MF, compute).** One observed rating `r = 5`, prediction `x·y + b_u + b_i = 3.5`, with `x = [0.5, 1]`, `y = [1, 0.5]`, `b_u = 1.5`, `b_i = 1`, `η = 0.05`, `λ = 0.1`. Do one simultaneous SGD step (compute the error first, then update `x`, `y`, `b_u`, `b_i` from the old values).

**P3.3 (ALS, derive).** Starting from the implicit-feedback objective, derive `x_u = (YᵀC^uY + λI)⁻¹YᵀC^up_u`. Then show the Gram trick.

**P3.4 (BPR vs logistic).** Write both losses for the same positive/negative pair. When do they give the same gradient direction? When do they differ?

**P3.5 (Cold start, design).** A new user opens the app with no history. Design three interactions that produce usable signal in under a minute, and state what each one costs the user.

**P3.6 (Sampling bias).** A two-tower model is trained with in-batch negatives on a popular-item-heavy catalog. Explain why it over-recommends popular items and give two fixes.

**P3.7 (NDCG, compute).** Relevance `[2, 0, 3, 1]` at positions 1–4. Compute NDCG@4 with linear gain (as defined in `foundations.md`). Compare with the ideal order.

**P3.8 (Essay, 600 words).** "Collaborative filtering has no theory of taste; it has a theory of co-occurrence." Argue for or against, using one model from this unit and one design consequence.

**Hints.** P3.2: compute `e = r − r̂` first, then update each parameter with its own gradient. P3.6: think about what a batch of popular items shares.

## Seminar discussion

1. Koren's MF is 2009. What has actually changed since: the model, the data, the compute, or the product?
2. Gillespie says "algorithm" is a label people use. Does that make the technical term useless?
3. The Netflix Prize optimized RMSE and produced an ensemble Netflix did not ship. What should a competition optimize?
4. Is a sequence model a better theory of preference or a better memory?
5. If an LLM can explain a recommendation perfectly, does that make the recommendation better? What is the difference between explanation quality and system quality?

## Reflection

One page: which model would you trust with your own feed, and what evidence would change your mind?

## Assessment rubric (Studio 3)

| Criterion | Emerging | Competent | Strong |
|---|---|---|---|
| Correctness | Runs on one split | Temporal split, baseline, no leakage | Reproducible; hand-checked metric |
| Modeling | One scorer | Two, combined | Each choice justified by a failure it fixes |
| Interpretation | Describes the output | Explains a recommendation | Names when the explanation would be false |
| Comparison | No baseline | Popularity baseline | Discusses the sampled-metric and popularity traps |
| Craft | Notebook entropy | Readable | Another student can rerun it |

## Further reading

- Hu, Koren, Volinsky, "Collaborative Filtering for Implicit Feedback Datasets" (ICDM 2008).
- Liang et al., "Variational Autoencoders for Collaborative Filtering" (WWW 2018).
- Steck, "Embarrassingly Shallow Autoencoders for Sparse Data" (WWW 2019).
- He et al., "LightGCN: Simplifying and Powering Graph Convolution Network for Recommendation" (SIGIR 2020).
- Yi et al., "Sampling-Bias-Corrected Neural Modeling for Large Corpus Item Recommendations" (RecSys 2019).
- Zhai et al., "Actions Speak Louder than Words: Trillion-Parameter Sequential Transducers for Generative Recommendations" (ICML 2024), for the frontier.
- Zhao et al., "RecBole: Towards a Unified, Comprehensive and Efficient Framework for Recommendation Algorithms" (CIKM 2021), for reproducible baselines.

## Terms introduced

Utility matrix · content-based filtering · collaborative filtering · hybrid · item-item similarity · matrix factorization · latent factor · bias term · ALS · implicit feedback · confidence weighting · BPR · pairwise loss · listwise loss · sampled softmax · log-Q correction · LambdaRank · NDCG · two-tower model · candidate generation · approximate nearest neighbor · HNSW · in-batch negatives · funnel · cold start · popularity bias · sampled-metric trap · temporal split
