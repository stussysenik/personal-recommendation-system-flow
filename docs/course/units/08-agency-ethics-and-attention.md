# Unit 8 · Agency, Ethics, and Attention

> The design question is not whether a feed shapes attention. It is who gets to decide what it shapes attention toward, and what recourse the person has.

| | |
|---|---|
| Weeks | 15 |
| Seminar | 3 h + 3 h studio |
| Studio | Design position + defense |
| Prerequisites | Units 1–7 |
| Assessment | Studio 8, Problem Set 4 (second half) |

## Overview

The last unit makes the normative layer explicit. Every earlier unit contained a value judgment disguised as a technical one: what counts as relevance, whose satisfaction, which diversity, how much exploration. Here we give those judgments names and frameworks, and we ask who has the standing to make them.

Four framings organize the unit: **welfare** (what makes people better off), **autonomy** (what respects a person's own will), **justice** (who bears the costs), and **capability** (what a person can actually do). Each has a technical footprint: a metric, an interface, a data practice, a governance mechanism. The final studio asks you to write and defend a position, which is the course's capstone in miniature.

## Learning objectives

By the end of this unit you can:

1. Apply at least two normative frameworks to one recommendation decision, and state where they conflict.
2. Analyze a manipulative interface using a precise definition, and distinguish it from persuasion and coercion.
3. Map a harm to the laws and standards that reach it, and name the gap that remains.
4. Do a welfare analysis of an attention allocation, including its limits.
5. Use value-sensitive design and design justice as methods, not slogans.
6. Write and defend a design position that names trade-offs, red lines, and who decides.

## Key questions

- Is attention a commodity, a commons, a capability, or a relationship? What follows from each?
- When does personalization cross from service into manipulation?
- Who should decide what a feed optimizes: the person, the platform, the regulator, or the commons?
- What does professional responsibility require when your employer's metric harms people?

## Reading map

Required:

- [R8-1] Sasha Costanza-Chock, *Design Justice* (2020), ch. 2.
- [R8-2] Virginia Eubanks, *Automating Inequality* (2018), ch. 1.
- [R8-3] James Williams, *Stand Out of Our Light* (2018), ch. 6.

Technical, legal, philosophical:

- [R8-4] Langdon Winner, "Do Artifacts Have Politics?" (*Daedalus*, 1980).
- [R8-5] Batya Friedman and David Hendry, *Value Sensitive Design* (2019), ch. 2.
- [R8-6] Daniel Susser, Beate Roessler, Helen Nissenbaum, "Online Manipulation: Hidden Influences in a Digital World" (*Georgetown Law Technology Review*, 2019).
- [R8-7] Julie Cohen, *Between Truth and Power* (2019), ch. 1–2.
- [R8-8] Tim Wu, *The Attention Merchants* (2016), ch. 1–2 or conclusion.
- [R8-9] Shoshana Zuboff, *The Age of Surveillance Capitalism* (2019), introduction and ch. 1.
- [R8-10] Elinor Ostrom, *Governing the Commons* (1990), ch. 3 (design principles).

Law and governance:

- [R8-11] EU General Data Protection Regulation, Articles 5, 13–15, 22.
- [R8-12] EU Digital Services Act, Articles 25, 27, 28, 34, 35, 38, 40.
- [R8-13] EU AI Act, Article 50 and the prohibition on manipulative techniques (Article 5).
- [R8-14] U.S. Children's Online Privacy Protection Act (COPPA) and the FTC's 2023–2025 enforcement actions.
- [R8-15] *Moody v. NetChoice* (2024, U.S. Supreme Court) and *Murthy v. Missouri* (2024), read the holdings, not the spin.

Labor and professional practice:

- [R8-16] Sarah T. Roberts, *Behind the Screen* (2019), ch. 1.
- [R8-17] Mary Gray and Siddharth Suri, *Ghost Work* (2019), ch. 1.
- [R8-18] ACM Code of Ethics (2018), skim all, read §1 and §2.

## Lecture

### 8.1 Attention: four theories, four consequences

| Theory | Attention is… | Consequence for the feed |
|---|---|---|
| Commodity | A scarce resource sold to advertisers | Maximize time, price it, harvest it |
| Commons | A shared resource that can be depleted | Govern it, limit enclosure, monitor use |
| Capability | What lets a person do and be things (Sen, Nussbaum) | Protect the capacity to choose what to attend to |
| Relationship | How people show what matters to them | Design for the quality of the relationship |

The theory is not decoration. It determines what counts as a good feed and who has standing to complain. A commodity theory makes the person a supplier; a capability theory makes them the point.

**Attention budget.** About 16 waking hours. Subtract 8 for obligations, 3 for bodily needs, and 5 discretionary hours remain. If five apps each optimize session length, the marginal hour is contested. The welfare question is not "how much attention was captured" but "was the marginal hour worth more than its alternative". Diminishing marginal value makes the third hour of a feed less valuable than the first; a market that prices only the total will over-supply.

### 8.2 Manipulation, persuasion, coercion

- **Persuasion** offers reasons that the person can evaluate.
- **Coercion** removes the option to refuse.
- **Manipulation** influences by bypassing the person's capacity for reflective choice (Susser et al.).

A test that works in practice: after the fact, with the mechanism disclosed, would the person endorse the choice? If yes, it was persuasion or a helpful default. If no, it was manipulation. That is a normative test, not a UX heuristic.

Dark patterns (Unit 1), variable rewards, personalized emotional targeting, and default-on sharing are candidates. The line is not "anything that changes behavior" - all design changes behavior - but "anything that changes it by defeating the evaluation it claims to serve".

### 8.3 Values in design, design justice

**Value-sensitive design** runs three investigations:

- **Conceptual:** which values are implicated, and what does each mean here?
- **Empirical:** how do stakeholders understand them?
- **Technical:** what in the system supports or undermines them?

**Design justice** adds power and participation: who is at the table, who benefits, who is displaced? The Design Justice Network's principles include centering those directly affected, prioritizing impact over intention, and seeing design as a site of struggle. Applied to a feed, that means testing with the people the feed shapes, not only about them.

### 8.4 Governance map

| Harm | Instrument | What it requires | Gap |
|---|---|---|---|
| Sensitive inference | GDPR 5, 22; CPRA | Lawful basis, access, objection | Consent theater; enforcement slow |
| Recommender opacity | DSA 27, 38 | Terms, main parameters, non-profiled option | Quality of the alternative |
| Advertising to minors | DSA 28 | No profiling-based ads to minors | Age assurance |
| Systemic risk | DSA 34–35 | Risk assessment, mitigation, audit | Auditor access and independence |
| Manipulative design | DSA 25; AI Act 5 | Bans on dark patterns / manipulation | Definitional fights |
| Children's data | COPPA; state AADC laws | Verifiable parental consent, best interests | Enforcement; constitutional challenges |
| Speech and moderation | Sec. 230; First Amendment; *NetChoice* | Liability limits, speech protections | The merits remain contested |
| Competition | DMA; antitrust | Interoperability, remedies | Google's remedies are still in litigation |
| Copyright | *NYT v. OpenAI*; Authors Guild | Licensing, fair use | Ongoing |
| Labor | Employment law, supply-chain | Wages, safety | Contractors fall outside |

Two disciplines for reading law: distinguish *what the statute says* from *what a platform does*, and distinguish *a filed case* from *a holding*. A complaint is a claim, not a finding.

### 8.5 Economics of attention

The ad auction is the money pump. A second-price auction with reserve `r`: bids `[5, 3, 1]`, reserve `2`; the winner pays `max(3, 2) = 3`. Revenue is not welfare: the advertiser's value, the user's cost, and the platform's revenue are three different ledgers.

Attention has externalities. If one app captures an hour, the alternatives lose it. A congestion model: with `T` total attention and `n` competing feeds, each feed's marginal gain is private, while the loss to others is external. The equilibrium over-captures relative to a social optimum. This is the formal content of "attention as a commons", and it is why Ostrom's principles (boundaries, monitoring, graduated sanctions, collective choice) are more useful than a moralizing slogan.

**Worked welfare example.** Two hours available. Hour 1 value: feed 10, alternative 8. Hour 2: feed 6, alternative 7. Total value with two feed hours = 16; with one feed hour and one alternative hour = 17. The second feed hour destroys welfare even though it raises engagement. If the user has present bias (`β < 1`), they may choose the feed hour anyway; a commitment device can restore the better choice without forcing it.

### 8.6 Professional ethics

The ACM Code's general principles include contributing to society and human well-being, avoiding harm, being honest, and respecting privacy. The hard questions are structural:

- **Refusal.** When should an engineer refuse to build? What are the costs, and who bears them?
- **Disclosure.** Whistleblowing requires exhausted internal channels, serious harm, and evidence; the legal protections vary wildly.
- **Documentation.** Model cards, system cards, datasheets for datasets, and nutrition labels make claims checkable.
- **Audit.** Internal audit is conflicted; independent audit needs access; adversarial audit is often the most informative.
- **Conflicts of interest.** Funding shapes questions. State it.

A useful test: could you explain your design to the person it affects, with the mechanism visible? If not, the problem is not communication.

### 8.7 Writing the position

A position is not a vibe. It has:

1. A claim about what a personal feed should optimize.
2. The theory of value behind it (welfare, autonomy, capability, justice).
3. The trade-offs accepted, named with their costs.
4. Red lines: what the feed must never do, even for a gain.
5. Governance: who decides, how they are held accountable, how a person exits.
6. The strongest counter-case, answered.
7. What evidence would change your mind.

The defense is ten minutes: four to state, three to demonstrate, three to answer.

## Formal core

**Welfare.** `W = Σ_i u_i` in a simple utilitarian accounting; Pareto efficiency requires no one can be made better off without making someone worse off. Compensating variation `CV` is the money that restores a person's original utility after a change. Kaldor–Hicks counts a change as an improvement if the winners could compensate the losers, whether or not they do. The last clause is where politics enters.

**Attention congestion.** With `n` feeds and a fixed attention `T`, feed `j`'s private benefit is `b_j(a_j)`. The private feed treats attention as free and expands until `b_j' = 0`. A planner maximizing `Σ_j b_j(a_j)` subject to `Σ_j a_j = T` equalizes marginals, `b_j' = b_k' = μ` for all `j, k`. Each extra hour taken by `j` costs the best foregone alternative use, `max_{k≠j} b_k'`, which the private feed ignores; over-capture follows while `b_j' > μ`. ∎

**Manipulation (working definition).** An influence is manipulative when it changes behavior through a channel that the person would reject if they understood it, i.e., when it bypasses rather than addresses their deliberative capacity. It is not equivalent to "effective persuasion".

**Auction.** In a second-price sealed-bid auction with reserve `r`, truthful bidding is weakly dominant; the winner pays `max(second_highest, r)`. Revenue equivalence holds under standard assumptions; welfare is the winner's value.

**Ostrom's principles applied.** Boundaries (where attention can be captured), rules fitting context (time of day, mode), collective choice (who sets limits), monitoring (screen time), graduated sanctions (nudges before blocks), conflict resolution (appeals), rights recognition, nested governance.

## Applied case studies

### Case 8.1 · Cambridge Analytica (2018)

**What it is.** A political consultancy obtained Facebook profile data through a personality quiz and its downstream graph.

**Public record.** Roughly 87 million users were affected according to Facebook. The revelations came from ex-employee Christopher Wylie, the *Guardian* and *New York Times*. The FTC imposed a $5 billion penalty in 2019 over privacy practices. Claims about the effectiveness of the psychographic targeting remain disputed; the campaign outcome effects were never demonstrated publicly.

**Design lesson.** The data-flow problem was a third-party API with broad access, not a single bad actor. Platform architecture distributes responsibility; law assigns it slowly.

**What we do not know.** Whether the targeting changed votes. The answer is "not established", and the honest version says so.

### Case 8.2 · TikTok, minors, and the DSA

**What it is.** A short-video platform under European regulatory scrutiny for its effects on minors.

**Public record.** The European Commission opened DSA proceedings against TikTok concerning minors, advertising transparency, and researcher access (2024). TikTok has modified default settings for teens and published risk assessments. U.S. children's-privacy enforcement has also targeted the company.

**Design lesson.** The regulation is process-oriented: risk assessment, mitigation, audit. Its success depends on auditors' access and independence, which is exactly where the fight is.

**What we do not know.** The effects of the changes, and the outcome of the proceedings as of this writing.

### Case 8.3 · Apple's App Tracking Transparency (2021)

**What it is.** A prompt that asks whether an app may track across other apps and sites.

**Public record.** iOS 14.5, April 2021. Apple is also an ad seller. Advertisers reported large effects on targeting; Apple reported privacy benefits; competition authorities in several jurisdictions opened inquiries.

**Design lesson.** A privacy control by a platform with a competing ad business is both a protection and a strategic move. Both can be true. Analyze the user benefit and the market effect separately.

**What we do not know.** The causal split between privacy protection and competitive advantage.

### Case 8.4 · Google search antitrust

**What it is.** The U.S. Department of Justice suit (2020) over default distribution agreements.

**Public record.** In 2024 the district court found Google liable for maintaining a monopoly in general search services. A remedies judgment in December 2025 ordered data sharing and limits on distribution deals, without a Chrome sale or a ban on default payments; Google appealed, and the D.C. Circuit scheduled argument for January 2027. The case is about distribution, not recommendations, but the recommendation quality is the consumer benefit at the heart of the defense.

**Design lesson.** Antitrust asks whether a product's quality justifies its distribution. "Users prefer it" is not a complete answer if the preference was manufactured by the default.

**What we do not know.** The final remedy, pending appeal.

### Case 8.5 · X v. Center for Countering Digital Hate (2023)

**What it is.** A platform sued a research nonprofit over scraping-related claims.

**Public record.** The case was dismissed in 2024; the judge held that X's claims were about the researchers' speech and sought to punish it. The platform appealed; the Ninth Circuit heard argument in September 2026 and had not ruled as of this writing.

**Design lesson.** Independent research is a governance mechanism, and it depends on legal protection. Section 230, copyright, and contract law are part of the recommender stack.

**What we do not know.** The final appellate outcome.

## Studio 8 · Design position and defense

**Brief.** Write a two-page position on what a personal feed should optimize, and defend it.

**Constraints.**

- Use at least two normative frameworks and name where they conflict.
- Name three trade-offs with their costs.
- State three red lines.
- Name the governance: who decides, who audits, how a person exits.
- Answer the strongest counter-case in its own terms.
- State what evidence would change your mind.

**Deliverables.**

1. Two-page position (700–900 words).
2. A one-slide diagram of the decision structure.
3. A ten-minute defense, with three questions from the class.

**Critique criteria.** Coherence between values and design, honesty about trade-offs, engagement with the counter-case, and a governance proposal that could actually be implemented.

## Problem set 8

**P8.1 (Attention budget).** With 16 waking hours, 8 of obligations, and 3 of necessities, allocate 5 discretionary hours between a feed and an alternative with marginal values feed `[10, 6, 3, 1, 0]` and alternative `[8, 7, 6, 5, 4]`. What is the welfare-maximizing allocation? What would a feed that maximizes its own total choose?

**P8.2 (Auction).** Bids `[6, 4, 2]`, reserve `3`. What does the winner pay in a second-price auction? Compute the seller's revenue if the reserve is raised to `5`. Who loses?

**P8.3 (Welfare).** Three users value a feature at `[12, 6, 2]`; the marginal cost is 0. A price of 5 is charged. Compute consumer surplus, producer surplus, and total welfare. Then price-discriminate perfectly and compare. Which allocation is efficient, and which is fair?

**P8.4 (Regulation map).** A feed infers a teen's sexual orientation and shows ads based on it. Which GDPR, DSA, AI Act, and COPPA provisions might apply? For each, state what it requires and one enforcement gap. Mark each as "text" vs "litigation".

**P8.5 (Manipulation).** Classify five patterns (streak with loss aversion, "you're missing out" modal, personalized sad content, autoplay, a confirmation dialog that defaults to sharing) as persuasion, manipulation, coercion, or benign default. Justify with the disclosed-endorsement test.

**P8.6 (Power map).** For a feed you use, list the stakeholders (person, platform, advertisers, creators, moderators, regulators, researchers) with their interests and their power. Which stakeholder is least represented at the design table, and what would give them a seat?

**P8.7 (Ostrom).** Apply four of Ostrom's principles to attention in a household or dorm. What are the boundaries, the monitoring, the sanctions? What fails?

**P8.8 (Essay, 800 words).** "An ethical feed is possible only if it is not the business model." Argue for or against, using one technical mechanism from the course and one governance mechanism.

**Hints.** P8.1: allocate each hour to the higher marginal value. P8.2: `max(second, reserve)`.

## Seminar discussion

1. Williams argues that attention is the substrate of will. Is that a claim about psychology, ethics, or both? What evidence bears on it?
2. Costanza-Chock and Eubanks both center affected people. What would that mean concretely for a class's studio testing?
3. Is "manipulation" a useful technical term or a moralizing one? Defend a precise use.
4. *Moody v. NetChoice* did not resolve how the First Amendment applies to feeds. What should the law assume about a feed: a publisher, a conduit, or a utility?
5. Who should own the decision about what your feed optimizes: you, the platform, or a regulator? What is the best argument against your answer?

## Reflection

One page: what do you now believe about personal recommendation that you did not believe in Unit 1? What would change it?

## Assessment rubric (Studio 8)

| Criterion | Emerging | Competent | Strong |
|---|---|---|---|
| Position | A preference | A claim with a value theory | A claim that implies a design |
| Frameworks | One | Two, with a conflict named | The conflict is resolved or openly accepted |
| Trade-offs | Named | Costed | Who bears the cost is named |
| Red lines | Vague | Specific | Specific and defensible under pressure |
| Governance | "Regulate it" | A mechanism | A mechanism with an accountability path |
| Defense | Reads the page | Answers questions | Concedes what should be conceded |

## Further reading

- Neil Postman, *Amusing Ourselves to Death* (1985), ch. 1.
- Jenny Odell, *How to Do Nothing* (2019), introduction.
- Matthew Crawford, *The World Beyond Your Head* (2015), ch. 1–2.
- Julie Cohen, *Between Truth and Power* (2019), the whole book is worth it.
- Elettra Bietti, "From Ethics Washing to Ethics Bashing: A View on Tech Ethics from Within Moral Philosophy" (FAT* 2020).
- Frank Pasquale, *The Black Box Society* (2015), ch. 1.

## Terms introduced

Welfare · Pareto efficiency · compensating variation · Kaldor–Hicks · attention budget · attention commons · congestion externality · manipulation · persuasion · coercion · dark pattern · value-sensitive design · design justice · participatory design · capability approach · present bias · commitment device · second-price auction · reserve price · revenue equivalence · antitrust · Section 230 · First Amendment · GDPR · DSA · AI Act · COPPA · model card · system card · datasheet · whistleblowing · refusal · conflict of interest · governance · red line
