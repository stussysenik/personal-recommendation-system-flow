# Casebook

> Ten real systems, read the same way each time. The point is not the anecdote. The point is the method: separate what is documented from what is inferred, name the mechanism, and state what the case cannot show.

## How to read a case

Every case in this file answers the same six questions:

1. **What is it?** The product, the company, the dates, the surface.
2. **What is documented?** Papers, blog posts, filings, court records, leaks, regulator reports. Cite the source type, not just the claim.
3. **What is the mechanism?** The pipeline and the signals, as far as the record supports.
4. **What do the three lenses see?**
   - *Technical:* model, data, evaluation, failure modes.
   - *HCI/design:* interface, control, explanation, mental model.
   - *Social/ethical:* who benefits, who bears the cost, what power is exercised.
5. **What is the design lesson?** One transferable statement, not a moral.
6. **What do we not know?** The limit, stated plainly. Every case has one.

A case is evidence about a system at a time. It is never a controlled experiment unless it was one. Say which.

## The case index

| # | Case | Unit | Evidence type | Strongest claim it supports |
|---|---|---|---|---|
| 1 | Netflix Prize | 3, 5 | Competition, press, paper | A metric can be improved without the product improving |
| 2 | YouTube two-stage recommender | 3, 6 | Engineering paper | Architecture, not a single model, is the contribution |
| 3 | Facebook News Feed and MSI | 1, 5, 7 | Blog posts, leaked documents | Stated goal, measured proxy, and experienced effect differ |
| 4 | Twitter/X algorithm release | 1, 7 | Source code, audit paper | Code and effect are complementary evidence |
| 5 | TikTok For You | 1, 2, 8 | Company statements, DSA filings | A tight feedback loop is a data advantage and a risk |
| 6 | Amazon item-to-item | 2, 3 | 2003 paper | Offline/online split is the scalable idea |
| 7 | Spotify Discover Weekly | 2, 3, 4 | Engineering blog, product | Product form is part of the algorithm |
| 8 | Instagram teen well-being | 5, 8 | Leaked research, company response, follow-up studies | Averages hide heterogeneous harm |
| 9 | YouTube rabbit hole | 7 | Two conflicting audits | Definition and measure decide the conclusion |
| 10 | Google search antitrust | 8 | Court record | Quality claims and distribution claims are different claims |

---

## Case 1 · The Netflix Prize (2006–2009)

**What it is.** A public competition to improve Netflix's rating prediction by 10% in RMSE, on about 100 million ratings from roughly 480,000 users over 17,770 movies, with a $1M prize.

**Documented.** Netflix published the dataset and the rules. The winning team, BellKor's Pragmatic Chaos, crossed the threshold with an ensemble of latent-factor, neighborhood, and bias models. Netflix later reported that the accuracy gain did not justify the engineering complexity in production. The dataset was withdrawn after the Narayanan–Shmatikov re-identification attack, and a second contest was cancelled after an FTC inquiry.

**Mechanism.** Rating prediction with implicit-free explicit data. The models: biased baselines, matrix factorization, item-item neighborhood, restricted Boltzmann machines, and gradient-boosted blending. The competition rewarded ensemble size and careful validation.

**Three lenses.**

- *Technical:* RMSE is a global measure; the top of the list is what a person sees. The competition optimized the wrong part of the loss for the product.
- *HCI:* users rate a film, not a fit. The stars asked "is this a good movie", while the product needs "will you watch it tonight". The interface of the label shaped what the model could learn.
- *Social/ethical:* the dataset was released as anonymous and was not anonymous. Participants optimized a public metric while the participants whose data it was had no say. The privacy externality was not priced into the competition.

**Design lesson.** Choose the metric that matches the decision, and treat data release as an ethical act with externalities, not a neutral research resource.

**Unknown.** How much of the ensemble ever ran in production, and what the product-level effect was. Netflix's statements are from an interested party; independent measurement was never possible.

**Discussion.** If you were designing the prize today, what would you optimize, what would you withhold, and how would you pay for the privacy risk?

---

## Case 2 · YouTube's two-stage recommender (2016)

**What it is.** The canonical industrial recommender paper: candidate generation from a deep model, then ranking with a richer model.

**Documented.** Covington, Adams, and Sargin describe candidate generation as extreme multiclass classification over watched and searched items, ranking as weighted logistic regression over engagement and watch-time features, and the treatment of position bias in training. Watch time was the objective at the time.

**Mechanism.**

```
millions of videos -> candidate generation (hundreds) -> ranking (tens) -> top page
                      embedding + ANN                 rich features + logistic
```

**Three lenses.**

- *Technical:* the funnel is a compute decision and an evaluation decision. Recall@k of retrieval is a ceiling on the whole system. The ranker's objective is a theory of value, and the paper chooses watch time.
- *HCI:* the page is a slate, not a list. Position, thumbnail, title, and duration are all part of the recommendation. The paper treats position as a confound to be corrected, which is an interface fact modeled as a statistical one.
- *Social/ethical:* watch time as objective rewards time spent, not value received. The paper is not making an ethical claim, but the choice of objective is one.

**Design lesson.** Separate the recall problem from the precision problem, and state the objective in the units the product cares about.

**Unknown.** The current system. The paper is a 2016 snapshot, and the company has changed models, objectives, and policy many times since.

**Discussion.** What would it mean to evaluate the *funnel* rather than each stage? Where does position bias enter the candidate stage?

---

## Case 3 · Facebook News Feed and "meaningful social interactions"

**What it is.** The feed that normalized the algorithmic timeline, and a later, publicly announced change of objective.

**Documented.** News Feed launched in 2006. Engineers described EdgeRank (affinity, weight, time decay) around 2010. In January 2018, Zuckerberg announced a shift toward "meaningful social interactions" and away from public content. The 2021 "Facebook Files" reported internal research, including teen well-being material and concerns about engagement-based ranking. Academic follow-ups (e.g., the 2023 *Science* feed experiments) found little detectable change in political attitudes and measurable effects on what people saw.

**Mechanism.** A ranked list of units (posts, stories, later reels) scored by predicted engagement, with distribution and recency features, subject to filters and integrity systems.

**Three lenses.**

- *Technical:* the proxy is predicted engagement. If the proxy correlates with the construct only locally, optimization moves the system along the proxy until the correlation breaks (Goodhart, Unit 5).
- *HCI:* the product's stated goal is about the person; the interface communicates the goal through what it rewards. Infinite scroll, autoplay, and notification badges are claims about what a person wants.
- *Social/ethical:* the 2018 shift changed what the system measured without changing its underlying power. The leaked documents are testimony from inside, not a controlled trial. The honest sentence: "internal research suggested harms for some groups; the causal size is still debated."

**Design lesson.** A company can change its stated goal, its measured proxy, and the experienced effect independently. The public sees the first, researchers see part of the second, and people experience the third.

**Unknown.** The current weights; the causal effects on well-being; the representativeness of the leaked documents.

**Discussion.** If the internal research is not a controlled experiment, what evidence would settle the harm question? Who should be allowed to collect it?

---

## Case 4 · Twitter/X's algorithm release and the amplification audit

**What it is.** A rare pairing: partial source code made public, plus an independent controlled audit.

**Documented.** In 2023, parts of the recommendation pipeline were published on GitHub (`twitter/the-algorithm`) with blog explanations of candidate sourcing, ranking models, and filters. Separately, Huszár et al. (*PNAS*, 2022) compared algorithmic and chronological exposure in a controlled setting and found that the algorithm amplified right-leaning political content in several countries studied.

**Mechanism.** Candidate generation from follows, engagement-based sources, and models; ranking over predicted engagement; heuristics and filters; a final mix.

**Three lenses.**

- *Technical:* code shows the mechanism; the audit shows the effect. Neither alone is enough. The code may not match production; the audit may not generalize.
- *HCI:* the "For You" surface is a control over provenance, not a control over parameters. The interface presents one ranked answer and hides the alternative.
- *Social/ethical:* amplification is a zero-sum mix (Unit 7): what is amplified is compensated by suppression. The normative question is what should be amplified, and who decides.

**Design lesson.** Read a code release as a snapshot of intent and an audit as a measurement of effect. Put them side by side, and do not let one stand in for the other.

**Unknown.** Production parity of the release; the training data; whether the amplification finding generalizes to other platforms and years.

**Discussion.** What would an audit of the *slate* (not the item) require, and why is it harder?

---

## Case 5 · TikTok's For You page

**What it is.** Short vertical video with a nearly frictionless feedback loop.

**Documented.** Company statements describe signals including likes, comments, shares, follows, completion, replays, skips, and device/language context. European DSA transparency materials and regulator proceedings add externally visible claims. Independent research has measured the quick adaptation of the feed to new accounts and the rapid shifts it can induce.

**Mechanism.** Candidate generation, a multi-task engagement model, session-level re-ranking, and a UI where the next item costs one swipe.

**Three lenses.**

- *Technical:* the loop's density, not a single model, is the data advantage. Completion and rewatch are strong labels because the unit is short.
- *HCI:* the interface makes the label nearly free. That is good feedback design and an efficient extraction of attention. The "not interested" control is the main explicit brake, alongside hide, block, and report.
- *Social/ethical:* a system that can model a person's state minute by minute raises the manipulation question (Unit 8) more sharply than a weekly playlist does. The regulator's problem is that the evidence is inside a black box.

**Design lesson.** Feedback cost determines learning speed. Reducing the cost of a signal is a product decision with an ethical shadow.

**Unknown.** The reward weights; long-run effects; the effect of the controls.

**Discussion.** Design a "signal budget": what a feed may learn per minute from you, and how you would enforce it.

---

## Case 6 · Amazon's item-to-item collaborative filtering (2003)

**What it is.** "Customers who bought X also bought Y", computed offline and served online.

**Documented.** Linden, Smith, and York described precomputing item-item similarities from co-purchase data and serving them in real time, which scaled better than user-user neighborhoods on a large catalog.

**Mechanism.** Offline similarity computation; online lookup of neighbors for the items in your cart or history; blending with content and popularity.

**Three lenses.**

- *Technical:* the algorithm is simple. The systems insight is the offline/online split, which turns an O(catalog²) problem into an O(1)-ish serving problem.
- *HCI:* the recommendation is presented as a social proof sentence ("customers who..."), a claim about other people. That framing does work independent of the model.
- *Social/ethical:* a purchase is not a preference. Returns, gifts, and regret break the label. On ad-funded surfaces, the incentive is to make sponsored results indistinguishable from organic ones.

**Design lesson.** The scalable idea is often where the computation happens, not the model. And the interface's sentence is part of the system's claim.

**Unknown.** The organic/sponsored mix today.

**Discussion.** If a purchase is a poor satisfaction label, what would you collect instead, and what would it cost the person?

---

## Case 7 · Spotify's Discover Weekly

**What it is.** A weekly personalized playlist, built from listening and playlist co-occurrence.

**Documented.** Spotify's engineering blog describes track embeddings from playlist co-occurrence (word2vec-style), collaborative filtering, and later deep models. Discover Weekly launched in 2015 and became a widely cited example of a recommendation *artifact* rather than a stream.

**Mechanism.** Embed tracks, retrieve candidates by ANN, rank by predicted affinity and novelty, assemble a bounded playlist, deliver weekly.

**Three lenses.**

- *Technical:* the evaluation target is a playlist, not a single item: diversity, coherence, and novelty are slate-level properties (Unit 6).
- *HCI:* a bounded, saveable, shareable list is reviewable in a way an infinite stream is not. The cadence (weekly) sets expectations and makes the artifact feel authored.
- *Social/ethical:* the playlist is a cultural product that shapes taste, not just a mirror of it. The "taste profile" page is transparency without editability (Unit 4).

**Design lesson.** The product form is part of the algorithm: a recommendation delivered as a bounded artifact is a different object from a feed, with different evaluation and different user agency.

**Unknown.** The current model; how much editorial curation remains.

**Discussion.** Compare a weekly playlist with an infinite feed on autonomy, satisfaction measurement, and discovery.

---

## Case 8 · Instagram and teen well-being

**What it is.** The 2021 *Wall Street Journal* reporting on internal research, and the scientific argument that followed.

**Documented.** The Journal published internal slides suggesting some teen girls attributed worsened body image or anxiety to Instagram. The company said the research was mischaracterized and the effects mixed or small. Regulators cited the materials. Academic follow-up studies found mixed evidence, with stronger signals for some groups and some measures. A 2023 *Science* experiment on feed algorithms found little attitude change in a campaign window, which does not settle long-run well-being.

**Mechanism.** The claim chain is: exposure → comparison → body image → anxiety/depression. Each arrow needs its own evidence.

**Three lenses.**

- *Technical:* effects are heterogeneous; the average hides the vulnerable. Self-report measures are noisy; validated instruments exist but are not the same as the platform's internal metrics.
- *HCI:* the interface (filters, likes, explore) shapes comparison. The design question is not only "how much" but "which interaction".
- *Social/ethical:* the disagreement is partly about who gets to define the construct. A company that owns the data and the construct definition has a conflict of interest.

**Design lesson.** When the harm is heterogeneous, report distributions and subgroups, not only means. And distinguish "attributed" from "caused".

**Unknown.** The causal effect size. The honest current answer: uncertain, with evidence of harm for some groups.

**Discussion.** Design a study that could ethically settle the question, and say what you would do with the answer.

---

## Case 9 · The YouTube rabbit hole

**What it is.** A disagreement about whether YouTube's recommendations push people toward extreme content.

**Documented.** Ribeiro et al. (FAT* 2020) audited channel-to-channel migration with public data and found paths from milder to more extreme channels in some communities. Ledwich and Zaitsev (*First Monday*, 2020) analyzed recommendation flows for hundreds of political channels and argued the algorithm favors mainstream content and does not systematically push viewers toward extremism. Journalists (Tufekci, Roose) popularized the strong claim. YouTube has said it reduced borderline recommendations.

**Mechanism.** Different data (migration of audiences vs recommendation edges), different measures (channel category vs flow), different definitions of "extreme".

**Three lenses.**

- *Technical:* a path existing is not a person walking it. People walking it is not the recommendation causing it. The causal question needs an experiment or an instrument.
- *HCI:* the autoplay next item is a default, and defaults are the strongest control (Unit 4).
- *Social/ethical:* platforms have an interest in a narrow measure; auditors have an interest in a striking one. Both interests are reasons to read the method.

**Design lesson.** Two studies can disagree because their measures answer different questions. Before choosing a side, translate both claims into the same sentence.

**Unknown.** The causal effect on belief and behavior; the current pipeline.

**Discussion.** Write the one-sentence finding that both papers would sign. Then write what would have to be true for the disagreement to matter.

---

## Case 10 · Google search antitrust (United States v. Google, 2020–)

**What it is.** A U.S. Department of Justice case about default distribution agreements, not about the ranking algorithm.

**Documented.** In 2024 the district court found Google liable for maintaining a monopoly in general search services. A Final Judgment in December 2025 ordered data sharing and limits on distribution deals, without a Chrome sale or a ban on default payments; Google appealed, and the D.C. Circuit has argument scheduled for January 2027. The record includes payments for default placement and evidence about quality.

**Mechanism.** Defaults as the most powerful control; scale as a data and quality advantage; the auction and revenue-sharing deals.

**Three lenses.**

- *Technical:* quality improvements from scale are real and hard to separate from the advantage created by defaults.
- *HCI:* the default is the product. Most people never change it, which is exactly why it is contested.
- *Social/ethical:* antitrust asks whether quality justifies distribution, or distribution manufactured the quality. "Users prefer it" is not a complete answer if the preference was made by the default.

**Design lesson.** A control's power is inversely related to the effort of changing it. The legal question and the design question meet at the default.

**Unknown.** The final remedy, pending appeal.

**Discussion.** If a recommender is genuinely better, how much distribution should it be allowed to buy? What evidence would distinguish quality from incumbency?

---

## Cross-case synthesis

Read together, the ten cases teach five durable things:

1. **The metric is a theory of value.** Netflix Prize, YouTube watch time, MSI, TikTok completion: each objective is an argument, and the argument is visible in what the system does not measure.
2. **The interface is part of the algorithm.** Position, defaults, swipe cost, playlist cadence, and thumbnail choice change what the model learns and what the person does.
3. **Evidence has layers.** Exposure, consumption, effect. Most public claims live on the first layer and speak as if they were on the third.
4. **Interests shape evidence.** Companies publish selectively; auditors choose striking measures; both are understandable and both require method-reading.
5. **The unknown is part of the case.** A case study that does not state its limit is an advertisement.

## Case analysis template (copy for studio work)

```
Case:            <name>
Source type:     <paper | blog | filing | court | leak | audit | regulator>
Date of record:  <YYYY-MM>
What is claimed: <one sentence>
Evidence layer:  <exposure | consumption | effect | mechanism>
Mechanism:       <pipeline, signals, objective>
Three lenses:    technical / HCI / social-ethical, one paragraph each
Design lesson:   <transferable statement>
What we cannot know: <limit + what evidence would settle it>
```
