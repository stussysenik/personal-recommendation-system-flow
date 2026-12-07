# Glossary

> Every term the course uses, defined once, with the unit where it is introduced. U1–U8 are the units; F is `foundations.md`; `all` means used across the course. Cross-references are in italics.

## A

**A/B test** (F) · A randomized controlled experiment comparing two (or more) variants on a population, with one primary outcome pre-registered.
**ad library** (U7) · A platform-maintained archive of ads; the main public window into paid distribution.
**Affordance** (U1) · What an object can do given an actor's capabilities. Distinct from a *signifier*, which tells the actor it can.
**agent-based simulation** (U7) · Modeling a system as interacting agents with rules; lets you ask what happens to users when the algorithm changes.
**AI Act** (U8) · EU Regulation 2024/1689: risk-tiered obligations for AI systems; recommender disclosures are the DSA's (Article 27).
**ALS** (U3) · Alternating least squares: matrix factorization trained by fixing one latent matrix and solving the other in closed form, alternating until convergence.
**Amplification ratio** (U7) · `A(c) = q(c) / p(c)`: the exposure share of content type `c` divided by its pool share. `A > 1` means over-shown.
**antitrust** (U8) · Competition law; the remedy of structure rather than interface.
**Approximate nearest neighbor (ANN)** (U3) · A sub-linear search for the closest vectors, trading exactness for speed. *HNSW* and IVF-PQ are common indexes.
**Attention budget** (U1, U8) · The bounded amount of attention a person can spend in a period; the resource a feed allocates.
**Attention commons** (U8) · The framing of attention as a shared, depletable resource subject to congestion and enclosure.
**attention setting** (U4) · The user-facing configuration of how much and what kind of content a feed delivers; a control surface over the attention budget.
**AUC** (U5) · Area under the ROC curve: the probability a random positive ranks above a random negative. Insensitive to calibration.
**Autonomy** (U8) · A person's capacity to act on their own considered reasons; a design goal and a normative concept.
**average precision** (U5) · The mean of precision at each relevant rank; a rank-sensitive summary that rewards early hits.

## B

**Bandit** (F) · A sequential decision problem with options of unknown reward, balancing *exploration* and *exploitation*.
**Bayes' rule** (F) · `P(θ|D) ∝ P(D|θ) P(θ)`: posterior ∝ likelihood × prior.
**Bellman equation** (U6) · `V(s) = max_a [ r(s,a) + γ Σ P(s'|s,a) V(s') ]`; the optimality recursion for an *MDP*.
**Bias term** (U3) · Per-user or per-item offsets in a rating model: `r̂ = μ + b_u + b_i + x_u·y_i`.
**borderline content** (U7) · Content that is permitted but not promoted; the category where policy becomes an implicit ranking decision.
**Bounded confidence** (U7) · An opinion-dynamics model where agents update only toward agents within a threshold `ε`.
**BPR** (U3) · Bayesian Personalized Ranking: a pairwise logistic loss that ranks observed items above unobserved ones.

## C

**cache invalidation** (U6) · Deciding when a stored result is stale; with ranking, the hard part is knowing what a change actually invalidates.
**Calibration** (F, U5) · The agreement between predicted probabilities and observed frequencies. A model can rank well and be miscalibrated.
**calibration curve** (U5) · Predicted probability plotted against observed frequency; the visual test of calibration.
**Calibration within groups** (U5) · A fairness criterion: among people scored `s`, the positive rate is equal across groups.
**Campbell's law** (U5) · The more a metric is used for decisions, the more it is corrupted; the social-science cousin of Goodhart's law.
**Candidate generation** (U1, U3) · Retrieval of a manageable subset of items for ranking. Its recall caps the whole system.
**Capability approach** (U8) · Sen and Nussbaum: judge arrangements by what people are actually able to do and be.
**Cascade model** (U2) · A click model in which examination depends on prior clicks and stops at the first click.
**Case study** (all) · An account of a real system that separates documented record, mechanism, interpretation, and limit.
**Click model** (U2) · A probabilistic model of how examination, relevance, and clicks relate in a ranked list.
**Clickbait gap** (U2) · The gap between click-through and post-click satisfaction; optimizing clicks alone widens it in the wrong direction.
**code audit** (U4) · Inspection of a system's implementation from the inside, with access; the alternative to a scraping audit.
**Cohen's κ** (U7) · Chance-corrected agreement, `(a − a_e)/(1 − a_e)`; used to validate an automatic judge against humans.
**Cold start** (U3) · The new-user or new-item problem: no interaction history for a collaborative model.
**Collaborative filtering** (U3) · Recommendation from the behavior of other people (user-user or item-item).
**commitment device** (U8) · A pre-commitment that binds your future self; a design pattern for attention autonomy.
**compensating variation** (U8) · The income change that restores a person's welfare after a price or quality change; how economists price attention.
**Completion** (U2) · The fraction of an item consumed; a stronger engagement signal than a click for short media.
**Confidence weighting** (U3) · In implicit ALS, `c_ui = 1 + α r_ui`; more interaction means more confidence in the positive.
**conflict of interest** (U8) · When an actor's incentive compromises the independence of a judgment; the reason audit access and funding are disclosed.
**Confounding** (F) · A common cause of treatment and outcome that creates a spurious association.
**Congestion externality** (U8) · The cost one feed's attention capture imposes on alternatives; the basis of the attention-commons argument.
**Content pool** (U7) · The distribution of available items by type, source, quality, format, language.
**Content-based filtering** (U3) · Recommendation from item features and a user profile.
**Contextual integrity** (U2) · Nissenbaum's theory: privacy is the appropriateness of information flows to their context, not secrecy.
**COPPA** (U8) · U.S. Children's Online Privacy Protection Act: parental consent and limited collection for children under 13.
**Counterfactual explanation** (U4) · The nearest change to the input that would change the outcome; actionable but possibly implausible.
**Coverage** (U5) · The share of the catalog that is exposed; a supply-side diversity measure.
**CUPED** (U5) · Variance reduction using a pre-period covariate: `Y − θ(X − E[X])`.

## D

**Data-oriented programming** (all) · Separate code from data; represent state with generic immutable structures.
**datasheet** (U8) · A structured description of a dataset's provenance, composition, and intended use.
**Deceptive pattern** (U1, U8) · An interface that makes a person do something they would not choose with full information. Also called a dark pattern.
**Deep Q-learning (DQN)** (U6) · Q-learning with a neural function approximator and experience replay.
**Default** (U4, U8) · The option in force without action; the most powerful control because most people never change it.
**demographic parity** (U5) · A fairness criterion: equal positive rates across groups, regardless of base rates.
**Design justice** (U8) · A practice-centered framework that centers people affected by design and attends to structural power.
**Differential privacy** (U2) · A randomized mechanism whose output distribution changes little when one person's data changes: `P[M(D) ∈ S] ≤ e^ε P[M(D') ∈ S] + δ`.
**Direct manipulation** (U4) · Shneiderman's principles: continuous representation, physical action, incremental reversible operations with visible effect.
**Discount factor (γ)** (U6) · How much future reward counts relative to present reward.
**Diversity** (U5, U6) · Variety within a slate or across exposures; measured by intra-list similarity, topic entropy, or effective items.
**diversity collapse** (U6) · The tendency of an optimizing feed to converge on a narrow set of items or topics, starving the rest.
**Doubly robust (DR)** (U5) · An OPE estimator combining a reward model with IPS correction; unbiased if either the model or the propensities are right.
**DP-SGD** (U2) · Differentially private stochastic gradient descent: clip per-example gradients, add Gaussian noise.
**Dynamic Bayesian network (DBN)** (U2) · A click model with latent examination states over time, fit by EM.

## E

**ECE** (U5) · Expected calibration error: Σ_b (n_b / n) · |accuracy(b) − confidence(b)| over probability bins.
**Echo chamber** (U7) · A community that makes beliefs resilient to outside correction and produces distrust of outsiders.
**Eckart–Young** (F) · The truncated SVD is the best rank-`k` approximation in Frobenius norm.
**Effective number of items** (U7) · `exp(H)` of the exposure distribution; a diversity summary robust to a single outlier.
**Effective sample size (ESS)** (U2, U5) · `(Σw)² / Σw²` for importance weights `w`; how much data you are effectively using.
**Embedding** (U3) · A learned dense vector representation of a user or item.
**Endogenous** (U7) · Caused within the system (the pool changes because the feed exposes it), as opposed to exogenous.
**epistemic bubble** (U7) · A network where people lack opposing information; distinct from an echo chamber, where opposing views are present but rejected.
**Equalized odds** (U5) · Equal true positive and false positive rates across groups.
**Event schema** (U2) · The named fields and types of a logged interaction; a design decision about what can be learned later.
**Examination probability (`e_p`)** (U2) · The chance a person examines the item at position `p`.
**example-based explanation** (U4) · Justifying a recommendation by the items or users it resembles ("because you liked X").
**explainability** (U4) · The property that a system's behavior can be understood by the people who must act on it; weaker than scrutability.
**Explicit feedback** (U2) · Deliberate judgments: ratings, likes, saves, reports.
**Exploitation** (U6) · Choosing the action believed best now.
**Exploration** (U6) · Choosing an action to learn, not only to earn.
**Exposure** (U7) · What was shown. The first of three evidence layers (consumption, effect).
**Exposure bias** (U2) · The model learns only from what the old policy showed.

## F

**Fairness impossibility** (U5) · When base rates differ, calibration, equal FPR, and equal PPV cannot all hold.
**Faithfulness** (U4) · Whether an explanation reflects the model that actually produced the output.
**Fallback ranking** (U6) · What is served when ranking fails; popularity is a policy, not a neutral default.
**Feature attribution** (U4) · Explaining a score by the contribution of its inputs.
**Feed** (U1) · A stateful, ranked, presented stream of items; formally `(C, S, π, L, R)`.
**field experiment** (U4) · A randomized intervention in a real product or market; the strongest design for causal claims, the hardest to run.
**Filter bubble** (U7) · Personalization narrowing what a person encounters.
**First Amendment** (U8) · U.S. protection against government restriction of speech; central to Moody v. NetChoice and Murthy v. Missouri.
**Fitts's law** (U1) · Movement time grows with `log₂(2D/W)`: distance and target width.
**Flip point** (U4) · The weight value at which two items swap order: `w·(φ(i) − φ(j)) = 0`.
**FNR / FPR** (U5) · False negative rate and false positive rate.
**friction** (U4) · Deliberate effort inserted into a flow; a cost by default, a safeguard when the action is consequential.
**Funnel** (U3) · The retrieval → ranking → re-ranking → slate architecture.
**Future-aware** (U6) · The fact that a recommendation changes the user's future state, so a one-step reward is incomplete.

## G

**GDPR** (U8) · EU General Data Protection Regulation (2016/679): lawful basis, transparency, and rights over personal data.
**Goodhart's law** (U5) · When a measure becomes a target, it ceases to be a good measure.
**Governance** (U8) · The mechanisms that decide who sets objectives, who audits, and how people exit.
**Greedy submodular guarantee** (U6) · For monotone submodular `F`, greedy achieves at least `1 − 1/e` of the optimum.
**Guardrail metric** (U5) · A metric that must not degrade while the primary metric is optimized.
**Gulf of evaluation** (U4) · Norman's gap between the system's state and the person's understanding of what happened.
**Gulf of execution** (U4) · Norman's gap between what a person wants to do and what the interface lets them do; its counterpart is the *gulf of evaluation*.

## H

**Habituation** (U6) · Reduced response to repeated content; a long-run effect a short experiment cannot see.
**Hick–Hyman law** (U1) · Reaction time grows with the log of the number of choices.
**HNSW** (U3) · Hierarchical navigable small-world graph; a common ANN index.
**Holdout** (U5, U6) · Data kept out of training or decisions for an unbiased check.
**Hybrid recommendation** (U3) · Combining content and collaborative signals.

## I

**Idempotency** (U6) · A request that can be replayed without duplicating effects; essential for refresh.
**Implicit feedback** (U2) · Behavior (click, dwell, purchase) that is abundant and ambiguous.
**Impression** (U1) · The event that an item was rendered in a slot; the denominator of most engagement metrics.
**In-batch negatives** (U3) · Using other items in the batch as negatives for a softmax; efficient but biased toward popular items.
**incremental reversible action** (U4) · Shneiderman's principle: every operation is small, visible, and undoable, so exploration stays cheap.
**Inferred attribute** (U2) · A property the system predicts rather than observes (age, income, intent); powerful and unaccountable, and every inference carries error and a privacy cost.
**Interference** (U5) · Treatment of one unit affects outcomes of another; breaks standard A/B independence.
**Interleaving** (U5) · Mixing two rankers' results to compare them with less traffic.
**IPS (inverse propensity scoring)** (U2, U5) · Reweighting logged events by `1/π` to estimate a target policy's value.
**Item-item similarity** (U3) · Cosine or adjusted cosine between item interaction vectors.

## J

**Jaccard@k** (U4) · `|top_k(A) ∩ top_k(B)| / |top_k(A) ∪ top_k(B)|`; overlap between two rankings.
**Judgment call** (U8) · A decision that mixes a factual claim and a value claim; the two should be separated before the choice.

## K

**k-anonymity** (U2) · Each record is indistinguishable from at least `k − 1` others on quasi-identifiers. Weak against attribute inference.
**Kaldor–Hicks** (U8) · An improvement if winners could compensate losers, whether or not they do.
**Knowledge graph** (U3) · Structured entities and relations used as features or candidates.

## L

**LambdaRank** (U3) · Pairwise gradients weighted by the NDCG change from swapping the pair.
**Latent factor** (U3) · An unobserved dimension in a matrix factorization.
**Liar's dividend** (U7) · The advantage that ubiquitous fakes give to deniers of real evidence.
**LinUCB** (U6) · A contextual bandit with a ridge-regression mean and an exploration bonus.
**Listwise loss** (U3) · A loss over the whole ranked list, e.g. softmax over positives and negatives.
**Log-Q correction** (U3) · Subtracting `ln q_j` when negatives are sampled with probability `q_j`, to recover the full-softmax logit.
**Long-term holdout** (U5, U6) · A small untouched population measured over a long horizon to catch cumulative effects.
**LTV** (U8) · Lifetime value; the business construct that often sits behind retention metrics.

## M

**Manipulation** (U8) · Influence that bypasses a person's capacity for reflective choice; distinct from persuasion (reasons offered) and coercion (refusal removed).
**Margin** (U4) · The score gap between adjacent items; the bound on how much a perturbation can change the top-k.
**Matrix factorization** (U3) · Approximating the utility matrix as a low-rank product plus biases.
**MDE** (U5) · Minimum detectable effect at a given power and sample size.
**MDP** (U6) · Markov decision process: states, actions, rewards, transitions, discount.
**Mean-matching** (U5) · Adjusting scores so groups have equal average exposure; a fairness intervention.
**Mixed-initiative** (U4) · An interaction where both person and system propose and correct.
**MMR** (U6) · Maximal marginal relevance: greedily trade relevance against similarity to the slate.
**Model card** (U8) · A short documented summary of a model's intent, performance, and limits.
**Model collapse** (U7) · Degradation from training on model-generated data; debated, depends on filtering and mixing.
**Moderation stack** (U7) · The layered system of legal removal, policy enforcement, borderline demotion, and ranking.
**MRR** (U5) · Mean reciprocal rank of the first relevant item.
**multiple comparisons** (U5) · Testing many hypotheses at once, which multiplies false positives unless corrected (Bonferroni, FDR).

## N

**NDCG** (F, U3) · Normalized discounted cumulative gain: graded relevance with a position discount, divided by the ideal.
**Netflix Prize** (U3, U5) · The 2006–2009 RMSE competition whose accuracy gain did not translate into product value.
**Non-personalized option** (U4, U8) · A feed that is not based on profiling, required for very large platforms by DSA Art. 38.
**Normative framework** (U8) · A theory of what should be (welfare, autonomy, justice, capability) used to evaluate a design.
**Novelty** (U5) · How new an item is to the person; not the same as quality or serendipity.

## O

**Off-policy evaluation (OPE)** (U5, U6) · Estimating a target policy's value from logs produced by another policy.
**Offline–online gap** (U5) · The difference between offline metric gains and online outcomes, driven by distribution shift.
**Operationalization** (U5) · The exact computation of a proxy: `7-day return rate`, not "retention".
**Optimistic UI** (U1) · Rendering the expected result before the server confirms; hides latency, not work.
**Ostrom's principles** (U8) · Design principles for governing commons: boundaries, fit, collective choice, monitoring, graduated sanctions, conflict resolution, rights, nesting.

## P

**p99 latency** (U1) · The 99th-percentile response time; the tail users actually feel, unlike the mean.
**Pairwise loss** (U3) · A loss over pairs of items, e.g. BPR.
**Pareto efficiency** (U8) · No one can be made better off without making someone else worse off.
**participatory design** (U8) · Designing with the people affected rather than for them; the method behind Design Justice.
**peeking** (U5) · Checking an experiment repeatedly and stopping when it looks significant; the error a sequential test must control.
**Personalization** (all) · Selecting items or presentation for a person from their signals.
**Persuasion** (U8) · Influence by offering reasons the person can evaluate.
**Policy (π)** (U6) · A mapping from states (or contexts) to actions (or distributions over actions).
**policy gradient** (U6) · Updating a parameterized policy in the direction that increases expected return, estimated from sampled trajectories.
**Popularity bias** (U3) · The rich-get-richer skew toward already-popular items.
**popularity feedback** (U2) · The loop where exposure creates interactions that look like preference and justify more exposure.
**Position bias** (U1, U2) · Higher positions get more attention independent of relevance.
**Position-based model (PBM)** (U2) · `P(click) = e_p · r_i`.
**Power** (U5) · The probability of detecting an effect of a given size when it exists; `1 − β`.
**Precision@k / Recall@k** (U5) · The fraction of the top-k that is relevant; the fraction of relevant items in the top-k.
**Present bias** (U8) · Overweighting immediate rewards relative to later ones.
**Presentation** (U1) · The render layer: slots, gestures, labels, controls.
**Prior / posterior** (F) · Belief before and after evidence.
**Propensity (`π`)** (U2) · The probability that the logging policy took the observed action in the observed context.
**Provenance** (U7) · The origin and history of a piece of content; C2PA attaches a signed manifest.
**Proxy** (U5) · A measurable stand-in for a construct; every metric is one.
**proxy gaming** (U5) · Optimizing the measurable proxy instead of the goal it stands for.
**Pseudo-policy** (U6) · Evaluating a scoring function rather than a specific slate policy, to reduce variance in slate OPE.

## Q

**Q-learning** (U6) · Off-policy value learning: `Q ← Q + α[r + γ max Q' − Q]`.
**Query expansion** (U3) · Adding terms or vectors to a query to improve recall.

## R

**Ranking** (U1) · Ordering candidates by a score. The order is the product; only the order matters for top-k.
**Re-identification** (U2) · Linking supposedly anonymous records to identities. The Netflix Prize attack is the canonical case.
**Re-ranking** (U1) · Adjusting the ranked list for constraints: diversity, dedupe, policy, ads.
**Reciprocal rank** (U5) · `1/rank` of the first relevant item.
**red line** (U8) · A pre-committed limit that no objective may cross; the design answer to unbounded optimization.
**regret** (U6) · The cumulative gap between the reward of the best fixed action and what the algorithm got; the currency of bandit analysis.
**Relevance** (U2) · The probability a person who examines an item would engage with it, under the click model's assumptions.
**researcher API** (U7) · A controlled data-access channel for independent research; its terms define what can be audited at all.
**Reserve price** (U8) · A minimum bid in an auction; raising it can raise revenue and exclude low-value buyers.
**revenue equivalence** (U8) · The auction-theory result that many auction formats yield the same expected revenue under standard assumptions; why ad-market design debates hinge on the assumptions.
**Reward model** (U5, U6) · A learned predictor of the reward used in ranking or RL.

## S

**safe exploration** (U6) · Exploration constrained so that it cannot cause unacceptable harm; the hard part of bandits in production.
**Sampled softmax** (U3) · A softmax over the positive plus sampled negatives for tractable training.
**Sampled-metric trap** (U3) · Evaluating with a few sampled negatives, which inflates scores and can reverse model comparisons.
**scraping audit** (U4) · Black-box measurement of a system from outside by querying it with controlled inputs; limited by what the interface exposes.
**Scrutability** (U4) · A person's ability to inspect and edit the system's model of them.
**Second-price auction** (U8) · The highest bidder pays the second-highest bid (or the reserve); truthful bidding is weakly dominant.
**Section 230** (U8) · The U.S. statute shielding platforms from liability for user content while leaving moderation choices protected.
**seen set** (U6) · The record of what a user has already been shown; its consistency decides repetition and freshness.
**Selective exposure** (U7) · People choosing congenial information; a pre-algorithmic phenomenon.
**Self-normalized IPS (SNIPS)** (U2, U5) · IPS divided by the mean weight; lower variance, small bias.
**Sensitivity** (U4) · How a ranking changes as a parameter changes; measured by flip points and top-k overlap.
**sequential test** (U5) · A test evaluated continuously as data arrives; without correction it inflates the false-positive rate.
**Serendipity** (U5) · A surprising and useful recommendation; hard to define, easy to game.
**Session state** (U6) · What the feed remembers within a session: seen items, cursor, recent actions, model state.
**Signifier** (U1) · What communicates that an affordance exists.
**Simpson's paradox** (F) · An association that reverses when data are aggregated or disaggregated.
**Slate** (U6) · The set of items presented together; the action in slate-level MDPs.
**Sock-puppet audit** (U4, U7) · Controlling accounts with specified histories to observe personalization differences.
**Submodular** (U6) · Diminishing returns: `F(A∪{x}) − F(A) ≥ F(B∪{x}) − F(B)` for `A ⊆ B`.
**Substituted attention** (U8) · Attention moved from one target to another; the externality of a feed's gain.
**survivorship** (U5) · Analyzing only the cases that survived a filter; the bias that makes the dead invisible.
**synthetic persona** (U7) · A generated user or creator identity; useful for simulation, dangerous when treated as evidence about real people.
**system card** (U8) · A published account of a model's capabilities, limits, and risks; a governance artifact, not a proof.

## T

**Temporal split** (U3) · Train on the past, test on the future; the minimum honest offline protocol.
**Thompson sampling** (U6) · Sample from each arm's posterior, act greedily on the sample.
**Training–serving skew** (U6) · A feature computed differently online and offline; a silent quality leak.
**Transparency** (U4) · Visibility into the system; necessary but not sufficient for *scrutability*.
**Two-tower model** (U3) · Separate user and item encoders trained for retrieval, served by ANN.

## U

**UCB1** (U6) · `μ̂_a + sqrt(2 ln t / n_a)`: optimism in the face of uncertainty.
**User simulation** (U5, U6) · A model of user behavior used to test policies before deployment; only as good as its assumptions.
**Utility matrix** (U3) · Users × items of interactions or ratings, mostly empty.

## V

**Validity** (U5) · Whether a metric or design measures what it claims: construct, internal, external, statistical.
**value function** (U6) · `V(s)`: expected return from a state under a policy; the object value iteration converges to.
**Value-sensitive design** (U8) · Conceptual, empirical, and technical investigations of values in a system.
**Variable ratio reinforcement** (U1) · Rewards on an unpredictable schedule; produces persistent behavior.
**Variance reduction** (U5) · Techniques (CUPED, stratification, paired designs) that raise power without more traffic.
**VC dimension** (F) · A capacity measure; related to generalization bounds.

## W

**Watch time** (U5) · Total minutes viewed; an engagement objective that rewards time, not necessarily value.
**Watermark** (U7) · A statistical or embedded mark in generated content; fragile to editing, absent for open models.
**Welfare** (U8) · The normative accounting of benefit and harm; utilitarian, capability-based, or otherwise.
**Welfare metric** (U5) · A measure of what is good for people, as opposed to what is good for the platform.
**Whistleblowing** (U8) · Disclosing wrongdoing after internal channels fail; protection varies by jurisdiction.
**Word2vec** (U3) · Predictive embeddings from context; used for item embeddings from playlists or sessions.

## Z

**Zero-shot ranking** (U3) · Applying an LLM or another model to rank without task-specific training.
