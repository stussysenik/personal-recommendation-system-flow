# Unit 7 · Synthetic Content and Consequence

> A recommender can only choose from the world it is given. When the world becomes cheap to generate, the choice changes even if the model does not.

| | |
|---|---|
| Weeks | 14 |
| Seminar | 3 h + 3 h studio |
| Studio | Pool simulation + consequence memo |
| Prerequisites | Units 1–6 |
| Assessment | Studio 7, Problem Set 4 (first half) |

## Overview

Every analysis so far treated the item pool as fixed. This unit opens it. Content is produced by people, firms, and increasingly by models; the pool's composition is a political and economic fact before any ranking happens. We study generative content, provenance, moderation, amplification, and the evidence about filter bubbles and echo chambers.

The intellectual discipline of the unit is **epistemic humility with evidence**. The public debate about recommendation and radicalization contains strong claims in both directions. We will read the studies, compare their access and methods, and write conclusions that are as strong as the evidence and no stronger.

The applied thread: the Facebook Files, TikTok's DSA risk assessments, the YouTube rabbit-hole disagreement, Twitter's open-source algorithm, and the 2024–2026 spread of synthetic media.

## Learning objectives

By the end of this unit you can:

1. Model a content pool as a distribution and compute amplification ratios for a recommender.
2. Distinguish exposure, consumption, and effect, and name the evidence needed for each.
3. Compare two conflicting studies on the same question by access, method, measure, and claim.
4. Design a provenance and labeling scheme for synthetic media, and state its failure modes.
5. Run a bounded simulation of a content pool and interpret it without overclaiming.
6. Evaluate an LLM judge against human labels with agreement statistics.

## Key questions

- If a feed shows 10 times more extreme content than the pool contains, is that the algorithm, the user, or the supply?
- What can a platform audit prove without internal access?
- Does labeling synthetic content work when the label can be removed?
- When is a simulation evidence and when is it illustration?

## Reading map

Required:

- [R7-1] Zeynep Tufekci, *Twitter and Tear Gas* (2017), ch. 2.
- [R7-2] Shoshana Zuboff, *The Age of Surveillance Capitalism* (2019), ch. 8 or the conclusion.
- [R7-3] Natalie Jomini Stroud, *Niche News: The Politics of News Choice* (2011), ch. 1–2.

Technical and empirical:

- [R7-4] Eytan Bakshy, Solomon Messing, Lada Adamic, "Exposure to Ideologically Diverse News and Opinion on Facebook" (*Science*, 2015).
- [R7-5] Flaxman, Goel, Rao, "Filter Bubbles, Echo Chambers, and Online News Consumption" (*Public Opinion Quarterly*, 2016).
- [R7-6] Ferenc Huszár et al., "Algorithmic Amplification of Politics on Twitter" (*PNAS*, 2022).
- [R7-7] Manoel Ribeiro et al., "Auditing Radicalization Pathways on YouTube" (FAT* 2020).
- [R7-8] Guess et al., "How Do Social Media Feed Algorithms Affect Attitudes and Behavior in an Election Campaign?" (*Science*, 2023).
- [R7-9] C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (*Episteme*, 2020).

Design, law, and synthetic media:

- [R7-10] Arvind Narayanan and Sayash Kapoor, *AI Snake Oil* (2024), ch. on generative AI.
- [R7-11] C2PA / Content Credentials specification, v1.x–2.x (read the overview).
- [R7-12] EU AI Act, Article 50 (transparency obligations for AI-generated content and deepfakes), as adopted.

## Lecture

### 7.1 The content pool

Let `p(c)` be the fraction of items in the pool of type `c` (topic, source, quality, format, language). A feed produces an exposure distribution `q(c)`:

```
q(c) = Σ_u n_u · π(c | u) / N
```

The **amplification ratio** is:

```
A(c) = q(c) / p(c)
```

`A = 1` means the feed preserves the pool mix; `A = 10` means it shows type `c` ten times more than chance. The ratio is a property of the recommender and the users together. It is not, by itself, a claim about harm or about preference.

Three distinctions that the public debate habitually collapses:

| Layer | Question | Evidence |
|---|---|---|
| Exposure | What was shown? | Logs, audits, scrapes |
| Consumption | What was attended to? | Clicks, dwell, completion |
| Effect | What changed in belief or behavior? | Experiments, causal designs |

The 2023 *Science* papers on Facebook and Instagram are valuable precisely because they worked at the effect layer with randomization. Most public claims work at the exposure layer and infer the effect layer.

### 7.2 Synthetic content

Generative models make the pool cheaper. Consequences:

- **Pool inflation.** More items per creator, more creators per topic. The head can be flooded faster than moderation can react.
- **Provenance.** C2PA Content Credentials attach a signed manifest to an asset. They are tamper-evident, not tamper-proof: a screenshot strips them, and most consumers do not check.
- **Watermarking.** Statistical watermarks (e.g., token-sampling schemes) can be detected by the model owner; they are fragile to paraphrase and absent when the model is open.
- **The liar's dividend.** Once fakes are common, a real image can be dismissed as fake. Detection technology does not solve this; institutional trust does.
- **Training-data contamination.** Synthetic text on the web enters future training sets. Model collapse is a debated risk; the honest statement is that the effect depends on filtering and mixing.
- **Synthetic personas.** Fake accounts with real-seeming histories are a pool-level attack, not a single-item problem.

The design question is not "can we detect it" but "what does a person need to decide whether to trust this, and who is accountable if they are wrong".

### 7.3 Moderation

A platform's policy stack:

```
legal removal (CSAM, terrorist content, copyright) -> policy violation -> borderline/reduced -> quality/ranking
```

The scale problem: billions of items, millions of appeals, thousands of reviewers. Automated classifiers handle volume; humans handle context and appeals; both make errors. The asymmetry of costs (a false negative can harm a person; a false positive can silence one) is a normative choice encoded in a threshold.

Moderation is also labor: outsourced reviewers exposed to traumatic content, with documented mental-health costs. Any serious treatment includes the people in the loop.

### 7.4 Filter bubbles, echo chambers, and what the evidence says

Definitions matter:

- **Filter bubble** (Pariser, 2011): personalization narrows what you see.
- **Echo chamber** (Nguyen, 2020): a community that produces distrust of outsiders and makes beliefs resilient to correction.
- **Epistemic bubble:** a gap in information, without the adversarial structure.

The evidence is more nuanced than either pole:

- Bakshy et al. (2015): friends' shares were the largest source of cross-cutting content, algorithmic ranking reduced cross-cutting exposure modestly, and individual choice reduced it more than the ranking did. The paper's decomposition is the important part.
- Flaxman et al. (2016): search engines and social media can increase the ideological distance of news exposure; the largest factor is individual choice.
- Huszár et al. (2022): Twitter's algorithm amplified right-leaning political content in most countries studied. An amplification finding, not a persuasion finding.
- Guess et al. (2023): switching users to chronological or "friends" feeds changed what they saw and how much they used the product, with little detectable change in political attitudes over the study window.
- YouTube: Ribeiro et al. found migration toward more extreme channels for some audiences; Ledwich and Zaitsev argued the opposite with different measures. Different data, different measures, different claims.

What to take: **exposure effects are real and measurable; persuasion effects are smaller and harder; long-run and heterogeneous effects are genuinely uncertain.** Say which layer your claim lives on.

### 7.5 Auditing

| Method | Access | Can show | Cannot show |
|---|---|---|---|
| Black-box querying | Public | Outputs for chosen inputs | Training data, weights |
| Sock puppets | Accounts | Personalization differences | Ground truth about a person |
| Ad libraries | Public | Who paid, targeting ranges | Organic ranking |
| Researcher API (DSA Art. 40) | Vetted | Large-scale traces | The model |
| Platform code release | Voluntary | A snapshot | Production parity |
| Leak / litigation discovery | Involuntary | Internal claims | Generalizability |
| Participant experiment | Users, consent | Causal effects | Platform-wide scale |

Read every audit with the question "what would this method be unable to see". Then check whether the paper claims only what it can see.

### 7.6 Simulation

Simulations are cheap, controllable, and easy to overinterpret. Use them to:

- explore mechanisms (does homophily alone produce polarization?),
- generate hypotheses,
- stress-test a policy before an experiment.

Do not use them to claim an effect in the world. Calibrate against a known measurement, report sensitivity to parameters, and label every output as conditional on the model.

A minimal bounded-confidence model: agents hold opinions `x_i ∈ [0, 1]`; at each step two agents interact if `|x_i − x_j| < ε`, and move toward each other by a rate `μ`:

```
x_i' = x_i + μ (x_j − x_i)
x_j' = x_j + μ (x_i − x_j)
```

With `ε` small, clusters form; with `ε` large, consensus. A recommender changes *who meets whom*, not the update rule. That is the modeling insight: feed design is a matching policy.

## Formal core

**Amplification.** `A(c) = q(c)/p(c)`; `Σ_c p(c) A(c) = 1` weighted by `p`, so amplification must be compensated by suppression somewhere. If a feed amplifies extreme content, it suppresses something else. *Proof:* `Σ_c q(c) = Σ_c p(c) A(c) = 1`. ∎

**Effective number of items.** With exposure shares `q_c`, the entropy is `H = −Σ q_c ln q_c` and the effective count is `exp(H)`. It ranges from 1 (all exposure on one item) to `N` (uniform). It is a better diversity summary than "unique items shown", which one outlier can inflate.

**Worked example.** Exposure shares `[0.5, 0.25, 0.25]`: `H = −(0.5 ln 0.5 + 0.25 ln 0.25 + 0.25 ln 0.25) = 0.347 + 0.347 + 0.347 = 1.040`; `exp(H) = 2.83` effective items. With `[0.34, 0.33, 0.33]`, `exp(H) ≈ 3`.

**Calibrating an LLM judge.** Agreement `a`, chance agreement `a_e`, Cohen's κ:

```
κ = (a − a_e) / (1 − a_e)
```

With 80% agreement and 50% chance, `κ = 0.6`: moderate. With 95% and 90%, `κ = 0.5`: less impressive than it looks. Always report the judge's agreement on a human-labeled sample, and its failure cases.

**Importance sampling for a counterfactual pool.** To estimate a metric under pool `p'` using data from `p`, weight each item by `p'(c)/p(c)` where the support allows. If `p'(c) > 0` and `p(c) = 0`, no weight can help: you need new data.

## Applied case studies

### Case 7.1 · The Facebook Files (2021)

**What it is.** Internal documents published by whistleblower Frances Haugen and reported by the *Wall Street Journal*.

**Public record.** The documents include internal research on teen mental health, on the "meaningful social interactions" change, and on moderation failures. The company disputed the framing and said the research was not representative.

**Design lesson.** A leak is evidence about what the company believed internally, at a time. It is not a controlled experiment. Read it as testimony, triangulate with external studies, and say which claim rests on which source.

**What we do not know.** The causal effects, and how representative the selected documents are.

### Case 7.2 · The YouTube rabbit hole

**What it is.** A disagreement about whether YouTube's recommendations push people toward extreme content.

**Public record.** Ribeiro et al. (FAT* 2020) audited channel-to-channel migration using public data and found paths from milder to more extreme channels in some communities. Ledwich and Zaitsev (2020) analyzed recommendation chains and argued there was no systematic rabbit hole. Tufekci's 2018 op-ed and Roose's 2019 reporting on a YouTube radicalization path popularized the strong claim. YouTube has said it reduced borderline recommendations.

**Design lesson.** The studies differ in data, measures, and definitions of "extreme". A path exists does not mean people walk it; people walking it does not mean the recommendation caused it. The effect layer needs experiments or instruments.

**What we do not know.** The causal effect of recommendations on belief and behavior.

### Case 7.3 · Twitter's algorithm release and amplification audit

**What it is.** A rare combination: source code plus an independent audit.

**Public record.** The 2023 release of parts of the recommendation pipeline on GitHub; Huszár et al. (2022) measured algorithmic amplification by comparing algorithmic and chronological exposure in a controlled experiment. The audit found amplification of right-leaning political content in several countries.

**Design lesson.** The two sources are complementary: code tells you the mechanism, the audit tells you the effect. Neither alone is enough.

**What we do not know.** Production parity, and whether the finding generalizes to other platforms.

### Case 7.4 · Synthetic media in elections

**What it is.** The 2024–2026 election cycles with cheap image, audio, and video generation.

**Public record.** Documented incidents of cloned voices, AI images, and mislabeled content; platform policies; regulatory responses (AI Act Art. 50, state laws, campaign rules). The evidence on persuasive effect is mixed, and the evidence on spread is clearer than the evidence on belief change.

**Design lesson.** The first-order problem is provenance and trust, not detection. A label can help a person who checks; it cannot repair an institution that has lost trust.

**What we do not know.** The net effect of synthetic content on the information ecosystem.

## Studio 7 · Pool simulation + consequence memo

**Brief.** Build a 30-item content pool (mix topics, sources, quality, and at least five synthetic items), run a simple ranking policy, and write a consequence memo.

**Constraints.**

- Pool table: id, type, source, quality, format, synthetic flag.
- Policy: a score you can vary (relevance + a popularity term + a recency term).
- Measure `p(c)`, `q(c)`, amplification `A(c)`, and effective items, for two policy settings.
- Simulate a two-week loop where the policy's exposure changes the pool (popular items get more creators). Show the effect on diversity.
- Memo: name one real-world consequence and one audit that would test it, with the audit's limit.

**Deliverables.** Pool JSON, a script, a table of amplification ratios, and a 400-word memo.

**Critique criteria.** Distinguishes exposure from effect; measures the loop; states what the simulation cannot show.

## Problem set 7

**P7.1 (Amplification).** Pool shares `[0.5, 0.3, 0.1, 0.1]`; exposure shares `[0.2, 0.3, 0.4, 0.1]`. Compute `A(c)` for each. Which category is amplified most? What must be suppressed to compensate?

**P7.2 (Effective items).** Compute `exp(H)` for `[0.7, 0.2, 0.1]` and for `[0.4, 0.35, 0.25]`. Which is more diverse, and by how much?

**P7.3 (Bounded confidence).** Five agents with opinions `[0.1, 0.3, 0.5, 0.7, 0.9]`, `ε = 0.35`, `μ = 0.5`. Run two synchronous steps. Which clusters form?

**P7.4 (Judge calibration).** An LLM judge agrees with humans on 90 of 100 items; the human labels are 60% positive, and the judge labels 54% positive. Compute chance agreement using `a_e = p_h(+)·p_j(+) + p_h(−)·p_j(−)` and κ.

**P7.5 (Evidence appraisal).** Compare Ribeiro et al. and Ledwich–Zaitsev: data, measure, claim, limitation. Write the sentence you would put in a news article that neither author would object to.

**P7.6 (Provenance).** Design a labeling scheme for synthetic media in a feed. What does it label, who signs it, what happens when it is stripped, and what is the fallback for unsourced content?

**P7.7 (Moderation).** A classifier has precision 0.9 and recall 0.6 at threshold `t`. Raising the threshold raises precision to 0.97 and lowers recall to 0.3. For a harm that can kill someone, which threshold do you choose, and what else must you build?

**P7.8 (Essay, 700 words).** "The filter bubble is a user problem, not an algorithm problem." Argue with at least two empirical studies, and answer the strongest counter-case.

**Hints.** P7.4: compute `a` first, then `a_e` from the marginals.

## Seminar discussion

1. Tufekci wrote about protest movements before the algorithm debates. What does she see that a recommender engineer would miss?
2. Zuboff's "instrumentarian power" is a strong claim. Which part is testable and which is interpretive?
3. If amplification is a zero-sum mix, what should a platform amplify?
4. Guess et al. found small attitude effects in a campaign window. Does that settle the long-run question? Why not?
5. Should researchers have a legal right to platform data? What would they do with it, and what could go wrong?

## Reflection

One page: describe a time you changed your mind about a system's effect after reading evidence. What evidence would change it again?

## Assessment rubric (Studio 7)

| Criterion | Emerging | Competent | Strong |
|---|---|---|---|
| Pool | A list | Typed and labeled | Synthetic and real distinguished |
| Measurement | One number | Amplification + effective items | Both policy settings and the loop |
| Consequence | Generic | Named | Testable audit with a stated limit |
| Simulation honesty | Treats output as truth | Reports parameters | Sensitivity and what it cannot show |
| Craft | Hard to reproduce | Runnable | Data and memo agree |

## Further reading

- Sinan Aral, *The Hype Machine* (2020), for the business and social layers.
- Sandra González-Bailón et al., "Asymmetric Ideological Segregation in Exposure to Political News on Facebook" (*Science*, 2023).
- Brendan Nyhan et al., "Like-minded sources on Facebook are prevalent but not polarizing" (*Nature*, 2023), or the related 2023 *Science* papers, as a set.
- Renée DiResta, *Invisible Rulers* (2024), on the synthetic ecosystem.
- Solon Barocas, "Data Mining and the Discourse on Discrimination" (2014).
- Robyn Caplan, "Content or Context Moderation" (Data & Society, 2018).

## Terms introduced

Content pool · exposure distribution · amplification ratio · filter bubble · echo chamber · epistemic bubble · selective exposure · provenance · C2PA · watermark · liar's dividend · model collapse · synthetic persona · moderation stack · borderline content · researcher API · sock-puppet audit · ad library · agent-based simulation · bounded confidence · effective number of items · Cohen's κ · LLM judge
