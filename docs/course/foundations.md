# Foundations

A compact reference for the math, methods, and frameworks used across the
eight units. Read the section a unit assigns; skip the rest until it is
assigned. Every formula states its assumptions, and every metric has a
worked example.

If you already have probability and linear algebra, this is review. If you
have one but not the other, do the missing sections before Unit 3. The
self-check at the end tells you where you stand.

## 1. Notation

| Symbol | Meaning |
|---|---|
| `u`, `i`, `c` | user, item, context |
| `U`, `I` | set of users, set of items |
| `R` | interaction matrix, `r_ui` = 1 if observed |
| `x_u`, `y_i` | user and item embedding vectors, dimension `d` |
| `s(u, i, c)` | score of item `i` for user `u` in context `c` |
| `π_k` | ranking policy that returns the top `k` |
| `π_0`, `π_e` | logging policy, evaluation policy |
| `p` | probability; `E[·]` expectation; `1[·]` indicator |
| `σ(z)` | logistic function `1 / (1 + e^-z)` |
| `‖x‖` | Euclidean norm; `⟨x, y⟩` inner product |

## 2. Probability and Bayes

A recommender is a conditional distribution over items,
`p(i | u, c)`, estimated from data. Bayes' rule is the update rule for
beliefs about a person:

```
p(θ | data) ∝ p(data | θ) p(θ)
```

**Worked example.** A spam filter runs on mail that is 1% spam, catches 99% of
spam, and falsely flags 5% of non-spam. The probability a flagged message is
spam:

```
p(spam | flag) = (0.01 · 0.99) / (0.01 · 0.99 + 0.99 · 0.05)
               = 0.0099 / 0.0594
               ≈ 0.167
```

Most flagged mail is not spam. The base rate dominates. The same arithmetic
governs "the system predicted you would like it": precision at a fixed
threshold depends on prevalence, so a classifier's precision does not
transfer across populations with different base rates.

**Beta–Bernoulli update.** With prior `Beta(α, β)` and `c` successes in
`c + s` trials, the posterior is `Beta(α + c, β + s)`. The posterior mean is
`(α + c) / (α + β + c + s)`. This is Thompson sampling's engine in Unit 6.

## 3. Estimation

**Maximum likelihood.** For independent observations, maximize
`Σ log p(x_n | θ)`. For a Bernoulli with parameter `p`, the MLE is the
empirical mean. For a Gaussian with known variance, it is the empirical mean
too; with unknown variance, the MLE variance divides by `n` and is biased.

**Logistic regression.** `p(y = 1 | x) = σ(w·x + b)`. The loss is
cross-entropy:

```
L(w) = -Σ [ y_n log σ(w·x_n) + (1 - y_n) log(1 - σ(w·x_n)) ]
```

Its gradient is `Σ (σ(w·x_n) - y_n) x_n`: prediction error times input. Every
neural ranker in Unit 3 is this idea with a learned representation.

**Calibration.** A model is calibrated if among items scored `0.8`, about
80% are positive. Ranking only needs order; decisions need calibration.
Report a reliability diagram or the expected calibration error:

```
ECE = Σ_b (n_b / n) · | accuracy(b) − confidence(b) |
```

## 4. Linear algebra

- **Inner product and cosine.** `⟨x, y⟩ = Σ x_j y_j`; `cos(x, y) = ⟨x,y⟩ / (‖x‖ ‖y‖)`. Cosine ignores magnitude, which is why it is the default for embeddings.
- **Norms.** `‖x‖_1 = Σ |x_j|` (sparsity), `‖x‖_2 = sqrt(Σ x_j²)` (smoothness), `‖x‖_∞ = max |x_j|`.
- **Rank.** The number of independent directions in a matrix. A user–item matrix of 100 million cells is usually low rank in practice: taste has few effective dimensions.
- **SVD.** Any real matrix `A` factors as `A = U Σ Vᵀ`, with orthogonal `U`, `V` and non-negative singular values on the diagonal of `Σ`.
- **Eckart–Young.** The best rank-`k` approximation in Frobenius norm is `A_k = U_k Σ_k V_kᵀ`. This is why truncated SVD is the cleanest derivation of latent-factor recommendation.
- **Worked example.** `A = [[3, 0], [0, 2]]` has singular values 3 and 2. The best rank-1 approximation is `[[3, 0], [0, 0]]`, with error 2. For `A = [[1, 2], [2, 4]]`, the rows are dependent: singular values `√25 = 5` and `0`, and rank 1 is exact.

## 5. Optimization

**Least squares.** Minimize `‖Ax − b‖²`. The normal equations are
`AᵀA x = Aᵀ b`; the closed form is `x = (AᵀA)⁻¹ Aᵀ b` when `AᵀA` is
invertible. Ridge adds `λI`: `x = (AᵀA + λI)⁻¹ Aᵀ b`, which trades a little
bias for stability.

**Gradient descent.** `θ ← θ − η ∇L(θ)`. For `L(θ) = (θ − 3)²`, the
gradient is `2(θ − 3)`; with `η = 0.1` from `θ = 0` the iterates are
0, 0.6, 1.08, 1.464, … converging to 3. Too large an `η` diverges; too small
wastes the session.

**Stochastic gradient descent.** Replace the full gradient with a
mini-batch estimate. Unbiased but noisy; the noise is what lets it escape
bad regions and what makes the learning-rate schedule matter.

**Regularization.** `L + λ‖θ‖²` penalizes complexity and shrinks the parameters. In recommendation it is the shrinkage term; the implicit-feedback case, where unobserved pairs are missing rather than negative, is handled by confidence weighting (Unit 3), not by `λ`.

## 6. Information retrieval

**TF-IDF.** `tf(t, d) · log(N / df(t))`. A term that is frequent in a
document and rare in the corpus is informative.

**BM25.** The default lexical ranker:

```
score(q, d) = Σ_t IDF(t) · ( f(t,d) · (k₁ + 1) ) /
              ( f(t,d) + k₁ · (1 − b + b · |d| / avgdl) )
IDF(t) = ln( 1 + (N − n(t) + 0.5) / (n(t) + 0.5) )
```

`k₁` controls term-frequency saturation (default 1.2–2.0), `b` controls
length normalization (default 0.75). BM25 is still the honest baseline for
"does the fancy ranker actually help".

**Inverted index.** For each term, the list of documents containing it.
Query time is proportional to the postings touched, not the corpus.

## 7. Ranking metrics

Fix a user and a ranked list of length `k`.

- **Precision@k** = relevant in top k / k.
- **Recall@k** = relevant in top k / all relevant.
- **Average precision** = mean of precision at each relevant position.
- **MRR** = mean of `1 / rank of first relevant item`.
- **NDCG@k** = `DCG@k / IDCG@k`, with `DCG = Σ rel_i / log₂(i + 1)` (1-based) and `IDCG` the DCG of the ideal ordering.

**Worked example.** Graded relevance `[3, 2, 0]` in that order:

```
DCG = 3/log₂2 + 2/log₂3 + 0 = 3 + 1.262 = 4.262
```

The ideal order is already `[3, 2, 0]`, so `IDCG = 4.262` and `NDCG = 1`.
If the system returns `[2, 3, 0]`:

```
DCG = 2/1 + 3/log₂3 = 2 + 1.893 = 3.893
NDCG = 3.893 / 4.262 = 0.913
```

NDCG rewards putting the *most* relevant item first, not merely including
it. It is the default offline metric for graded relevance; it says nothing
about whether the relevance labels are right.

## 8. Online evaluation

**A/B test.** Randomize users, compare a primary metric, pre-register one
primary metric and a small set of guardrails. The difference in means has
standard error `sqrt(σ_A²/n_A + σ_B²/n_B)`.

**Power.** For a two-sided test at `α = 0.05` and 80% power, the required
sample per arm is roughly `n ≈ 16 σ² / Δ²`. With `σ = 0.2` and a minimum
detectable effect `Δ = 0.02`, `n ≈ 1600` per arm.

**Traps.**

- Peeking: checking repeatedly inflates false positives; use a sequential test or a fixed horizon.
- Multiple comparisons: Bonferroni or FDR control.
- Interference: one user's feed affects another's (social products); cluster randomization.
- Novelty and primacy: the first week is not the steady state.
- Survivorship: users who leave stop contributing to the metric.
- Unexplained variance: CUPED uses a pre-period covariate to reduce variance without bias.

**Long-term holdouts** measure effects that a four-week test cannot see.
Keep one untouched population for a quarter and compare it to the fully launched population.

## 9. Causal inference

**Potential outcomes.** `Y_i(1), Y_i(0)`; the effect is `Y_i(1) − Y_i(0)`, of which we observe one. The average treatment effect is `E[Y(1) − Y(0)]`.

**Confounding.** Treatment and outcome share a cause. Randomization breaks the link; observation does not.

**Simpson's paradox.** The classic kidney-stone data: treatment B has the higher overall success rate (83% vs 78%) while treatment A wins in both strata (small stones 93% vs 87%; large stones 73% vs 69%). B was given more often to the easier small-stone cases. The stratified effect and the aggregate effect answer different questions; state which one you mean.

**Identification strategies.**

| Design | Assumption | Use in this course |
|---|---|---|
| RCT / A-B | Random assignment | Launch decisions |
| Propensity weighting | No unmeasured confounding, overlap | Observational logs |
| Instrumental variable | Instrument affects outcome only through treatment | Policy changes |
| Difference-in-differences | Parallel trends | Feature rollouts |
| Regression discontinuity | Continuity at a threshold | Ranking cutoffs |
| Mediation | Sequential ignorability | Why an effect happens |

**Counterfactuals in recommendations.** "What would this user have
clicked under a different ranking?" is a causal question. Off-policy
evaluation (Unit 5) is the attempt to answer it from logged data, and it is
only as good as the overlap assumption: the new policy must not take
actions the logging policy never took.

## 10. Bandits

An agent chooses among `K` actions, observes a reward, and wants low
regret: `R_T = T μ* − Σ_t μ_{a_t}`.

- **ε-greedy:** explore with probability `ε`. Simple; regret linear in the worst case.
- **UCB1:** choose `argmax_a [ μ̂_a + sqrt(2 ln t / n_a) ]`. Regret `O(√(KT ln T))` for bounded rewards.
- **Thompson sampling:** sample `θ ~ posterior`, act greedily. Strong empirical performance; the Beta–Bernoulli case is exact.

Bandits are the right frame when the feed must learn while it serves.
They are the wrong frame when the reward is delayed, non-stationary, or
harmful to explore (a recommendation can cost a person, not just a click).

## 11. Learning theory, in practice

- **Bias–variance.** Expected error = bias² + variance + irreducible noise. More capacity lowers bias and raises variance.
- **Capacity and VC dimension.** Capacity is how varied a hypothesis class's fits can be; VC dimension is the largest set of points it can shatter. Both feed generalization bounds, which are informative but loose.
- **Generalization.** Train on past, validate on the next period, test on a held-out future. A random split of interactions leaks the future into the past.
- **Leakage.** Features computed with the label, items that appear in both train and test with their future interactions, or normalization fitted on the test set. The most common failure in student projects.
- **Distribution shift.** Users, items, and culture drift. A model that wins offline can lose online because the offline data came from the old policy.
- **Baselines.** Popularity, random, and the previous production model. A result without a baseline is a demo.

## 12. HCI research methods

| Method | Answer it gives | Cost |
|---|---|---|
| Semi-structured interview | Why people interpret a feed as they do | Low |
| Diary study | Behavior over days, in context | Medium |
| Log analysis | What happened, at scale | Medium |
| Usability test | Where the interface fails | Low |
| In-the-wild deployment | Whether it survives real life | High |
| Research through design | What a possible future feels like | Medium |
| Algorithm audit | What a system does under controlled inputs | Medium–high |

Qualitative work is not a smaller version of quantitative work. It answers
questions numbers cannot: what a control means to the person using it, and
why they stopped trusting it.

## 13. Normative frameworks

| Framework | Core question | Strength | Weakness |
|---|---|---|---|
| Consequentialism | What outcome is best? | Clear trade-offs | Can justify sacrificing a minority |
| Deontology | What duties and rights bind us? | Protects persons | Conflicting duties |
| Virtue ethics | What would a good practitioner do? | Character and judgment | Hard to operationalize |
| Capabilities (Sen, Nussbaum) | What can people actually do and be? | Plural, human-centered | Needs a list |
| Design justice | Who is excluded by this design? | Centers power and participation | Can be hard to measure |
| Value-sensitive design | Whose values are inscribed? | Method, not just critique | Slow |

Every unit asks for at least two frameworks, because a single framework
always flatters its own assumptions.

## 14. Self-check

1. A test has 2% prevalence, 95% sensitivity, 90% specificity. What is `p(disease | positive)`? *(≈ 0.162)*
2. For `A = [[2, 0], [0, 1]]`, what is the best rank-1 approximation? *([[2, 0], [0, 0]])*
3. A ranking returns relevance `[0, 1, 3]`. Compute NDCG@3. *(DCG = 0 + 0.631 + 1.5 = 2.131; ideal `[3,1,0]` = 3 + 0.631 = 3.631; NDCG ≈ 0.587)*
4. With `σ = 0.5` and `Δ = 0.05`, how many users per arm for 80% power? *(≈ 1,600)*
5. UCB1 with means `[0.5, 0.6]`, counts `[100, 4]`, `t = 104`. Which arm? *(arm 2: 0.6 + sqrt(2 ln 104 / 4) ≈ 0.6 + 1.52 = 2.12 vs 0.5 + 0.30 = 0.80)*
6. Name one metric that improves while the user experience gets worse. *(watch time with autoplay; click-through with clickbait; retention by removing an exit)*
