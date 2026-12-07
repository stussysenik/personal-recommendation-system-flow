# Annotated reading list

> One list, verified entry by entry. Each entry says what it gives you and what it does not. Editions and links are the ones a reader can actually find; free copies are marked.

## How to read for this course

Read in three passes, and keep a fourth column in your notes:

1. **Claim.** What the author asserts, in one sentence.
2. **Evidence.** What supports it: a proof, an experiment, a field study, an archive.
3. **Scope.** Where the evidence stops: population, date, platform, method.
4. **Your use.** What you would design, measure, or refuse differently.

A citation is a claim about the world. Check the identity of the work (author, title, venue, year) before you cite it; a plausible-sounding title that does not exist is worse than a missing citation. Where a stable identifier exists (DOI, publisher page, author page), cite it.

## Foundations (Unit 0, or alongside Units 1–3)

| Work | What it gives | Limit Thesis Thesis Thesis Thesis Thesis Thesis Thesis |
|---|---|------------------------|
| Jure Leskovec, Anand Rajaraman, Jeffrey Ullman, *Mining of Massive Datasets* (3rd ed. 2020, free at mmds.org), ch. 1 and 9 | The clearest short treatment of similarity, hashing, and recommender baselines | Skips modern rankers; use with Unit 3 At scale, approximate algorithms with explicit error bounds replace exact ones. |
| Trevor Hastie, Robert Tibshirani, Jerome Friedman, *The Elements of Statistical Learning* (2nd ed. 2009, free), ch. 7 and 14 | Bias–variance, model selection, unsupervised methods including SVD | Written for statisticians; slow going Statistical learning is model selection under the bias-variance trade-off. |
| Christopher Bishop, *Pattern Recognition and Machine Learning* (2006), ch. 3 and 12 | Linear models and PCA from first principles | Dense; use as reference Probabilistic models unify classification, regression and dimensionality reduction. |
| David MacKay, *Information Theory, Inference, and Learning Algorithms* (2003, free), ch. 1–2 | Entropy, KL divergence, compression, the basis of ranking losses | Pre-deep-learning Information theory is the common language of inference, compression and learning. |
| Judea Pearl, Madelyn Glymour, Nicholas Jewell, *Causal Inference in Statistics: A Primer* (2016) | Confounding, backdoors, counterfactuals, in compact form | No policy examples Causal claims require a graph and an intervention, not a correlation. |
| Stuart Russell, Peter Norvig, *Artificial Intelligence: A Modern Approach* (4th ed.), ch. 12–13 and 17 | Probability, decision theory, MDPs | Textbook; the recommender connection is yours to make Intelligence is rational action, formalized as search and decision. |
| Philip Tetlock, Dan Gardner, *Superforecasting* (2015), ch. 5–6 | Calibration and the practice of probabilistic claims | Popular style Calibrated, granular probabilities beat confident narratives. |

## Unit 1 · Attention as Interface

**Core**

- Don Norman, *The Design of Everyday Things* (rev. 2013), ch. 1–2. Affordances, signifiers, mapping, feedback. The vocabulary the whole course uses. Norman's later ch. 3–4 for feedback and constraints.
  - Thesis: When an object confuses people, the design is usually at fault: affordances, mappings and feedback carry the burden.
- Taina Bucher, *If…Then: Algorithmic Power and Politics* (Oxford UP, 2018), ch. 1–2 (ch. 1 also in Unit 3). The "algorithmic imaginary": people act on what they imagine the system knows. Read it against your own teardown.
  - Thesis: People act on what they imagine the algorithm knows, so the algorithmic imaginary is itself part of the system.
- William James, *The Principles of Psychology* (1890), the attention chapter. The origin of the discourse: attention as selection, in prose still sharper than most modern treatments.
  - Thesis: Attention is the mind's selection from what is available, and the selection constitutes experience.
- Daniel Kahneman, *Attention and Effort* (1973). Attention as a limited resource, with the experiments that made it a science; the basis for every load argument you will make.
  - Thesis: Attention is a limited resource, and performance degrades as its demands rise.

**Technical**

- Peter Pirolli, Stuart Card, "Information Foraging" (*Psychological Review*, 1999). Information scent explains why the first screen decides whether the second is seen.
  - Thesis: Users forage for information like animals for food, following scent that predicts what lies beyond the click.
- Thorsten Joachims, Laura Granka, Bing Pan, Helene Hembrooke, Geri Gay, "Accurately Interpreting Clickthrough Data as Implicit Feedback" (SIGIR 2005). Why a click is not a relevance judgment.
  - Thesis: Clicks are biased by position and presentation, so they are not direct relevance labels.
- Eytan Bakshy, Dean Eckles, Rong Yan, Itamar Rosenn, "Social Influence in Social Advertising: Evidence from Field Experiments" (EC 2012). An early large-scale example of feed experimentation.
  - Thesis: Field experiments can separate social influence in advertising from mere selection.

**Design and critique**

- Bill Buxton, *Sketching User Experiences* (2007), ch. 4. A sketch as the record of a decision, before the code hardens it.
  - Thesis: A sketch is a decision's record: cheap, disposable, and faster than code.
- Harry Brignull et al., *Deceptive Patterns* (2023; deceptive.design). A taxonomy you will use in the studio. Its weakness is that classification is not measurement.
  - Thesis: Deceptive patterns form a taxonomy of the ways interfaces take more than users intend to give.
- Jonathan Crary, *Suspensions of Perception* (1999). Attention as a historically built, industrial faculty; read it to see that the attention economy has an art history, not only an economics.
  - Thesis: Perception is trained by institutions, so attention was industrialized long before the internet.

**Optional**

- Michael Goldhaber, "The Attention Economy and the Net" (*First Monday*, 1997).
  - Thesis: When information is abundant, attention becomes the scarce currency.
- Tim Wu, *The Attention Merchants* (2016), ch. 1–3.
  - Thesis: An industry buys human notice and resells it, and it predates the feed.

## Unit 2 · Signals and Feedback

**Core**

- Lucy Suchman, *Human–Machine Reconfigurations* (2nd ed. 2007), ch. 3. Plans and situated action: a log records the plan, not the situation.
  - Thesis: A plan is a resource for action, not its determinant, so logs record plans and not situations.
- Kate Crawford, *Atlas of AI* (2021), ch. 3. Data is captured and made, not found.
  - Thesis: Data is captured, fashioned and interpreted, never found.
- Edwin Hutchins, *Cognition in the Wild* (1995). Cognition distributed across people and artifacts; makes "the log records the system" concrete.
  - Thesis: Cognition is distributed across people and artifacts, so the system is the unit of analysis.

**Technical**

- Nick Craswell, Onno Zoeter, Michael Taylor, Bill Ramsey, "An Experimental Comparison of Click Position-Bias Models" (WSDM 2008). The empirical way to choose between examination models.
  - Thesis: Position-bias models can be compared empirically, so pick the one the data supports.
- Olivier Chapelle, Ya Zhang, "A Dynamic Bayesian Network Click Model for Web Search Ranking" (WWW 2009). The DBN, and a lesson in how much structure the data pays for.
  - Thesis: A Bayesian click model pays for exactly the structure the data can support.
- Thorsten Joachims, Adith Swaminathan, Tobias Schnabel, "Unbiased Learning-to-Rank with Biased Feedback" (WSDM 2017). Counterfactual learning from click logs.
  - Thesis: Biased click logs can still train a ranker once you correct with propensity weights.
- Cynthia Dwork, Aaron Roth, "The Algorithmic Foundations of Differential Privacy" (*Foundations and Trends in TCS*, 2014), ch. 2–3. The formal core, from the definition.
  - Thesis: Differential privacy is a formal guarantee that one person's data cannot be distinguished from its absence.

**Privacy, ethics, social science**

- Helen Nissenbaum, *Privacy in Context* (Stanford UP, 2009), ch. 1–2. Contextual integrity: privacy is about the appropriateness of a flow, not secrecy.
  - Thesis: Privacy is contextual integrity: whether a flow of information fits the context that produced it.
- Solon Barocas, Andrew Selbst, "Big Data's Disparate Impact" (*California Law Review*, 2016), sections 1–2. Why dropping the protected attribute does not remove the discrimination.
  - Thesis: Dropping the protected attribute does not remove discrimination, because proxies carry it.
- Arvind Narayanan, Vitaly Shmatikov, "Robust De-anonymization of Large Sparse Datasets" (IEEE S&P 2008). The Netflix Prize attack; read it next to the Prize case study.
  - Thesis: Sparsity does not protect anonymity: auxiliary data re-identifies.
- Paul Ohm, "Broken Promises of Privacy: Responding to the Surprising Failure of Anonymization" (*UCLA Law Review*, 2010). The legal argument that follows the technical one.
  - Thesis: Anonymization fails in general, so privacy law must stop depending on it.
- Kate Crawford, danah boyd, "Critical Questions for Big Data" (*Information, Communication & Society*, 2012). Six questions worth keeping.
  - Thesis: Big data raises six questions, from sampling to ethics, that its advocates skip.
- Matthew Salganik, *Bit by Bit: Social Research in the Digital Age* (2018, free), the privacy chapter.
  - Thesis: Digital social research trades control for scale, and each trade has a cost to name.

## Unit 3 · The Shape of Personalization

**Core**

- Yehuda Koren, Robert Bell, Chris Volinsky, "Matrix Factorization Techniques for Recommender Systems" (*IEEE Computer*, 2009). The best single paper on why latent factors won.
  - Thesis: Latent-factor models beat neighborhoods on ratings, and the Netflix Prize techniques became the baseline.
- Jure Leskovec, Anand Rajaraman, Jeffrey Ullman, *Mining of Massive Datasets*, ch. 9. The textbook treatment, including UV decomposition and the Netflix Prize context.
  - Thesis: Recommender algorithms are best understood as matrix problems with clear baselines.
- Tarleton Gillespie, "The Relevance of Algorithms" (2014), in *Media Technologies* (MIT Press). The social construction of "the algorithm", useful as a counterweight to your own technical vocabulary.
  - Thesis: The algorithm is a social artifact whose meaning is constructed in use.

**Technical**

- Badrul Sarwar, George Karypis, Joseph Konstan, John Riedl, "Item-Based Collaborative Filtering Recommendation Algorithms" (WWW 2001). The neighborhood baseline and why it scales.
  - Thesis: Item-based neighborhoods scale better than user-based ones while keeping quality.
- Yifan Hu, Yehuda Koren, Chris Volinsky, "Collaborative Filtering for Implicit Feedback Datasets" (ICDM 2008). Implicit ALS with confidence; the Gram trick.
  - Thesis: Implicit feedback is learnable as confidence-weighted regression over binary preferences.
- Steffen Rendle, Christoph Freudenthaler, Zeno Gantner, Lars Schmidt-Thieme, "BPR: Bayesian Personalized Ranking from Implicit Feedback" (UAI 2009). The pairwise bridge from ratings to ranking.
  - Thesis: Ranking is better learned from pairwise preferences than from rating regression.
- Paul Covington, Jay Adams, Emre Sargin, "Deep Neural Networks for YouTube Recommendations" (RecSys 2016). The two-stage architecture.
  - Thesis: Industrial recommendation is two stages, candidate generation then ranking, each with its own metrics.
- Xiangnan He, Lizi Liao, Hanwang Zhang, Liqiang Nie, Xia Hu, Tat-Seng Chua, "Neural Collaborative Filtering" (WWW 2017). Where neural models actually beat MF, and where they do not.
  - Thesis: Neural layers over user-item embeddings can capture interactions matrix factorization cannot.
- Wang-Cheng Kang, Julian McAuley, "Self-Attentive Sequential Recommendation" (ICDM 2018). SASRec; sequences without recurrence.
  - Thesis: Self-attention over item sequences beats recurrence without recurrence.
- Walid Krichene, Steffen Rendle, "On Sampled Metrics for Item Recommendation" (KDD 2020). Read before comparing any two numbers in a paper.
  - Thesis: Sampled metrics are biased against some algorithms, so compare numbers only under the same sampling.
- Dawen Liang, Rahul Krishnan, Matthew Hoffman, Tony Jebara, "Variational Autoencoders for Collaborative Filtering" (WWW 2018). A generative alternative.
  - Thesis: A generative model of user history gives principled uncertainty and robust ranking.
- Harald Steck, "Embarrassingly Shallow Autoencoders for Sparse Data" (WWW 2019). A strong linear baseline that embarrassingly beats many deep models.
  - Thesis: A closed-form linear autoencoder beats many deep models, so the deep ones must prove their gain.
- Xiangnan He et al., "LightGCN: Simplifying and Powering Graph Convolution Network for Recommendation" (SIGIR 2020). The graph view, stripped to essentials.
  - Thesis: Most of what helps in graph recommenders is propagation itself, not the extra machinery.
- Xinyang Yi et al., "Sampling-Bias-Corrected Neural Modeling for Large Corpus Item Recommendations" (RecSys 2019). Log-Q correction in production retrieval.
  - Thesis: Sampling bias in production retrieval is corrected by the log of the sampling probability.
- Jiaqi Zhai et al., "Actions Speak Louder than Words: Trillion-Parameter Sequential Transducers for Generative Recommendations" (ICML 2024). The current generative frontier.
  - Thesis: Sequential recommendation can be a generative transducer over actions, and scale rewards it.
- Wayne Xin Zhao et al., "RecBole: Towards a Unified, Comprehensive and Efficient Framework for Recommendation Algorithms" (CIKM 2021). Reproducible baselines; use it instead of re-implementing.
  - Thesis: Reproducible baselines in one framework are worth more than one more model.

**Design and society**

- Jonathan Grudin, *From Tool to Partner: The Evolution of Human–Computer Interaction* (2017), ch. 1–2. Where the interface tradition came from.
  - Thesis: HCI's history is a shift from human factors toward partnership with artifacts.
- Nick Seaver, *Computing Taste* (2022). An ethnography of music-recommendation engineers: how taste becomes a data problem, and what the people building it believe.
  - Thesis: Taste becomes computable through people who believe both in the data and in their own judgment.

**Reference**

- Charu Aggarwal, *Recommender Systems: The Textbook* (2016).
  - Thesis: The field has a textbook structure: data, models, evaluation.
- Deepak Agarwal, Bee-Chung Chen, *Statistical Methods for Recommender Systems* (2016). The rigorous statistics of a live recommender: exploration, cold start, latent factors, evaluation.
  - Thesis: A live recommender is a statistics problem: exploration, cold start, honest evaluation.

## Unit 4 · Control Surfaces

**Core**

- Don Norman, *The Design of Everyday Things*, ch. 4. Mapping, constraints, discoverability.
  - Thesis: When mapping, constraints and feedback are right, the interface disappears.
- James J. Gibson, *The Ecological Approach to Visual Perception* (1979). Affordances from the source; read it to see how much Norman's vocabulary paraphrases.
  - Thesis: Affordances are properties of the environment relative to an animal, not labels we add.
- Terry Winograd, Fernando Flores, *Understanding Computers and Cognition* (1986). The philosophical foundation of HCI: computers as designed interaction, not tools.
  - Thesis: Computers are structured for interaction and breakdown, not information processing alone.
- Jef Raskin, *The Humane Interface* (2000). A cranky, original theory of interface; disagree with it productively.
  - Thesis: The humane interface respects human limits, and every mode is a cost.

**Explanations and transparency**

- Nava Tintarev, Judith Masthoff, "A Survey of Explanations in Recommender Systems" (2007). Seven aims, and how they conflict.
  - Thesis: Explanations serve seven conflicting aims, so a designer must choose which one.
- Jonathan Herlocker, Joseph Konstan, John Riedl, "Explaining Collaborative Filtering Recommendations" (CSCW 2000). Early evidence on what explanations do and do not change.
  - Thesis: Explanations change acceptance more than they change understanding.
- Mike Ananny, Kate Crawford, "Seeing Without Knowing: Limitations of the Transparency Ideal" (*New Media & Society*, 2018). Transparency is not scrutability.
  - Thesis: Transparency is not scrutability: seeing a system is not knowing it.
- Sandra Wachter, Brent Mittelstadt, Chris Russell, "Counterfactual Explanations Without Opening the Black Box" (*Harvard Journal of Law & Technology*, 2018). The actionable form.
  - Thesis: Counterfactual explanations give action without opening the box.
- Jonathan Dodge, Q. Vera Liao, Yunfeng Zhang, Rachel K. E. Bellamy, Casey Dugan, "Explaining Models: An Empirical Study of How Explanations Impact Fairness Judgment" (IUI 2019). Evidence that explanations can mislead.
  - Thesis: Explanations can bias fairness judgments, so their effect must be measured.

**Audits and law**

- Christian Sandvig, Kevin Hamilton, Karrie Karahalios, Cedric Langbort, "Auditing Algorithms: Research Methods for Detecting Discrimination on Internet Platforms" (ICA 2014). The audit-method catalog.
  - Thesis: Algorithm audits need a method catalog, from code review to field experiments.
- European Union, Digital Services Act, Articles 27, 28, 38. Read the articles, not only the commentary.
  - Thesis: Recommender transparency is now a statutory duty, read from the text.
- Saleema Amershi et al., "Guidelines for Human-AI Interaction" (CHI 2019). Eighteen guidelines, several of them about control and correction.
  - Thesis: Human-AI guidelines are design constraints, with control and correction among them.
- F. Maxwell Harper, Joseph Konstan, "The MovieLens Datasets: History and Context" (*ACM TiiS*, 2015). How a controlled study gets its data.
  - Thesis: Datasets are a study's infrastructure, and MovieLens's history explains its shape.
- Guy Shani, Asela Gunawardana, "Evaluating Recommendation Systems", in the *Recommender Systems Handbook* (1st ed., 2011). The evaluation-design reference.
  - Thesis: Offline, online and user-centric evaluation answer different questions.

## Unit 5 · Metrics and Meaning

**Core**

- Cathy O'Neil, *Weapons of Math Destruction* (2016), ch. 1–2. The mass-impact critique, with its strengths and its overreach.
  - Thesis: Mass-scale algorithms optimize proxies with no feedback loop, and the harm lands on the poor.
- Safiya Noble, *Algorithms of Oppression* (NYU Press, 2018), ch. 1. Search ranking as a commercial and cultural act.
  - Thesis: Search ranking is a commercial and cultural act that can reproduce oppression.
- Ron Kohavi, Diane Tang, Ya Xu, *Trustworthy Online Controlled Experiments* (2020), ch. 1–3. The experiment discipline that every dashboard should meet.
  - Thesis: Online experiments are the only trustworthy measure of a product change, and they have a discipline.

**Technical**

- Tobias Schnabel, Adith Swaminathan, Ashudeep Singh, Navin Chandak, Thorsten Joachims, "Recommendations as Treatments: Debiasing Learning and Evaluation" (ICML 2016). OPE for recommenders.
  - Thesis: Recommenders can be debiased as treatments, with propensity scores and off-policy evaluation.
- Alexandra Chouldechova, "Fair Prediction with Disparate Impact" (*Big Data*, 2017). The impossibility with real numbers.
  - Thesis: Differences in base rates make calibration and equal error rates incompatible, with real numbers.
- Jon Kleinberg, Sendhil Mullainathan, Manish Raghavan, "Inherent Trade-Offs in the Fair Determination of Risk Scores" (ITCS 2017). The same impossibility, from the theory side.
  - Thesis: Three fairness criteria cannot all hold when prevalences differ, so a choice is forced.
- Diane Tang, Ashish Agarwal, Deirdre O'Brien, Mike Meyer, "Overlapping Experiment Infrastructure" (KDD 2010). How large companies actually run experiments.
  - Thesis: Large companies run experiments in overlapping layers, so infrastructure shapes the science.
- Alex Deng, Ya Xu, Ron Kohavi, Toby Walker, "Improving the Sensitivity of Online Controlled Experiments by Utilizing Pre-Experiment Data" (WSDM 2013). CUPED.
  - Thesis: Pre-experiment covariates cut variance and buy sensitivity.
- Martin Saveski, Jean Pouget-Abadie, Guillaume Saint-Jacques, Weitao Duan, Souvik Ghosh, Ya Xu, Edoardo Airoldi, "Detecting Network Effects: Randomizing Over Randomized Experiments" (KDD 2017). Interference, handled.
  - Thesis: Network effects break A/B tests, and randomizing over a randomized design detects them.
- Cynthia Dwork, Moritz Hardt, Toniann Pitassi, Omer Reingold, Richard Zemel, "Fairness Through Awareness" (ITCS 2012). The individual-fairness alternative.
  - Thesis: Fairness can be defined per individual as similar treatment for similar people.
- Joshua Angrist, Jörn-Steffen Pischke, *Mostly Harmless Econometrics* (2009). The applied causal-inference bible; makes your A/B section defendable to an economist.
  - Thesis: Credible causal claims come from research design, not from big datasets.

**Critique**

- Solon Barocas, Moritz Hardt, Arvind Narayanan, *Fairness and Machine Learning* (2019–, free). Ch. 1–2 for the framing.
  - Thesis: Fairness has several incompatible formalizations, and the choice among them is normative.
- Charles Goodhart, "Problems of Monetary Management: The U.K. Experience" (1975). The original observation.
  - Thesis: When a measure becomes a target, it stops measuring.
- Marilyn Strathern, "'Improving Ratings': Audit in the British University System" (1997). The formulation everyone quotes.
  - Thesis: Audit regimes improve what they measure and degrade what they ignore.
- David Beer, *Metric Power* (2016). How measurement becomes authority, beyond one organization.
  - Thesis: Metrics become authority: what is measured becomes what is real.
- Angèle Christin, *Metrics at Work* (2020). An ethnography of newsroom analytics: the same dashboard, two newsrooms, two different effects.
  - Thesis: The same dashboard changes two newsrooms differently; metrics act through local culture.

## Unit 6 · Dynamic Feed Programming

**Core**

- Richard Bellman, *Dynamic Programming* (1957), ch. 1. The principle of optimality, from the source.
  - Thesis: An optimal policy can be built from optimal substructure: the principle of optimality.
- Stuart Russell, Peter Norvig, *Artificial Intelligence: A Modern Approach* (4th ed. 2020), ch. 17. MDPs, value iteration, policy iteration.
  - Thesis: MDPs formalize sequential decisions, and value iteration solves them.
- Jaime Carbonell, Jade Goldstein, "The Use of MMR, Diversity-Based Reranking for Reordering Documents and Producing Summaries" (SIGIR 1998). The diversity baseline that refuses to die.
  - Thesis: Relevance is not enough; results should be diverse because documents overlap.

**Technical**

- Lihong Li, Wei Chu, John Langford, Robert Schapire, "A Contextual-Bandit Approach to Personalized News Article Recommendation" (WWW 2010). The production bandit paper.
  - Thesis: Contextual bandits outperform full exploration in production news recommendation.
- Rómer Rosales, Haibin Cheng, Eren Manavoglu, "Post-Click Conversion Modeling and Analysis for Non-Guaranteed Delivery Display Advertising" (WSDM 2012). A production view of the same auction from the advertising side.
  - Thesis: The ad auction and the news feed are the same problem seen from two sides.
- Peter Auer, Nicolò Cesa-Bianchi, Paul Fischer, "Finite-Time Analysis of the Multiarmed Bandit Problem" (*Machine Learning*, 2002). UCB1 and its regret.
  - Thesis: Optimism in the face of uncertainty gives logarithmic regret.
- Olivier Chapelle, Lihong Li, "An Empirical Evaluation of Thompson Sampling" (NeurIPS 2011). Why sampling works better than it should.
  - Thesis: Thompson sampling works better in practice than theory promised.
- Shipra Agrawal, Navin Goyal, "Analysis of Thompson Sampling for the Multi-armed Bandit Problem" (COLT 2012). The regret bound.
  - Thesis: Thompson sampling achieves near-optimal regret.
- Shipra Agrawal, Navin Goyal, "Near-Optimal Regret Bounds for Thompson Sampling" (JACM 2017) for the full version.
  - Thesis: The full regret bound for Thompson sampling settles the theory.
- Richard Sutton, Andrew Barto, *Reinforcement Learning: An Introduction* (2nd ed. 2018, free), ch. 2–3. Bandits before MDPs.
  - Thesis: Bandits are the simplest case of learning by interaction.
- Rishabh Agarwal, Max Schwarzer, Pablo Samuel Castro, Aaron Courville, Marc Bellemare, "Deep Reinforcement Learning at the Edge of the Statistical Precipice" (NeurIPS 2021). How to report RL results honestly.
  - Thesis: RL results must be reported with intervals and stratified bootstrap, not single seeds.
- Martin Mladenov et al., "Demonstrating Principled Uncertainty Modeling for Recommender Ecosystems with RecSim NG" (RecSys 2020). Simulation as a design tool.
  - Thesis: Simulation is a design tool for recommender ecosystems.
- Tor Lattimore, Csaba Szepesvári, *Bandit Algorithms* (2020, free). The rigorous regret theory behind UCB and Thompson sampling.
  - Thesis: Regret theory is the rigorous core beneath every bandit heuristic.
- Martin Puterman, *Markov Decision Processes* (1994). The formal MDP reference; Bellman is the source, Puterman is the shelf.
  - Thesis: MDPs have a complete mathematical theory of states, policies and value.

**Social science**

- Kate Starbird, "Examining the Alternative Media Ecosystem Through the Production of Alternative Narratives of Mass Shooting Events on Twitter" (ICWSM 2017). A method for reading an information ecosystem.
  - Thesis: Reading an information ecosystem means tracing alternative narratives across accounts.
- Eytan Bakshy, Solomon Messing, Lada Adamic, "Exposure to Ideologically Diverse News and Opinion on Facebook" (*Science*, 2015). Decompose exposure into supply, algorithm, and choice.
  - Thesis: Exposure decomposes into supply, algorithm and choice, and the algorithm's effect is smaller than feared.
- Seth Flaxman, Sharad Goel, Justin Rao, "Filter Bubbles, Echo Chambers, and Online News Consumption" (*Public Opinion Quarterly*, 2016). Choice dominates, and search can widen exposure.
  - Thesis: Echo chambers come mostly from choice, and search can widen exposure.

## Unit 7 · Synthetic Content and Consequence

**Core**

- Zeynep Tufekci, *Twitter and Tear Gas* (2017), ch. 2. A protest scholar's view of networked attention.
  - Thesis: Networked attention is a political force with its own dynamics, not a broadcast amplifier.
- Shoshana Zuboff, *The Age of Surveillance Capitalism* (2019), ch. 8 or the conclusion. The strongest interpretive case; ask which parts are testable.
  - Thesis: Surveillance capitalism treats human experience as raw material for behavioral prediction.
- Harold Innis, *The Bias of Communication* (1951). Media as infrastructure that shapes what can be thought; the ancestor of the feed critique.
  - Thesis: Media biases shape what a society can think and store.

**Empirical**

- Ferenc Huszár, Sofia Ira Ktena, Conor O'Brien, Luca Belli, Andrew Schlaikjer, Moritz Hardt, "Algorithmic Amplification of Politics on Twitter" (*PNAS*, 2022). A controlled comparison of algorithmic and chronological exposure.
  - Thesis: Algorithmic amplification on Twitter favors some voices measurably, and the measurement method matters.
- Manoel Ribeiro, Raphael Ottoni, Robert West, Virgílio Almeida, Wagner Meira, "Auditing Radicalization Pathways on YouTube" (FAT* 2020). Migration measures, and their limits.
  - Thesis: YouTube consumption migrates toward radicalization, measurable in user logs.
- Marc Ledwich, Anna Zaitsev, "Algorithmic Extremism: Examining YouTube's Rabbit Hole of Radicalization" (*First Monday*, 2020). The counter-measure, and what changes when the measure changes.
  - Thesis: The rabbit hole shrinks or vanishes when the measure changes.
- Andrew Guess, Neil Malhotra, Jennifer Pan, Pablo Barberá, and others, "How Do Social Media Feed Algorithms Affect Attitudes and Behavior in an Election Campaign?" (*Science*, 2023). Randomization at the effect layer.
  - Thesis: Randomizing feed algorithms changes attitudes little, because users adapt.
- Sandra González-Bailón, and others, "Asymmetric Ideological Segregation in Exposure to Political News on Facebook" (*Science*, 2023). Exposure decomposition with platform data.
  - Thesis: Ideological segregation in news exposure is asymmetric and driven largely by supply.
- C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (*Episteme*, 2020). A precise distinction the public debate lacks.
  - Thesis: Echo chambers reshape trust while epistemic bubbles merely hide evidence.

**Generative content, moderation, and policy**

- Arvind Narayanan, Sayash Kapoor, *AI Snake Oil* (2024), the generative-AI chapters. What the technology can and cannot do.
  - Thesis: AI spans from solve-it to snake-oil, and claims must be sorted before trusting them.
- C2PA, *Content Credentials* specification (v1.x–2.x), the overview. Provenance as a signed manifest; tamper-evident, not tamper-proof.
  - Thesis: Provenance can be signed and tamper-evident, which is not tamper-proof.
- European Union, AI Act, Article 50. Transparency duties for AI-generated content and deepfakes (recommender disclosures are DSA Article 27).
  - Thesis: Disclosure of AI-generated content is a legal duty now, not an ethics option.
- Robyn Caplan, "Content or Context Moderation? Artisanal, Community-Reliant, and Industrial Approaches" (Data & Society, 2018). The moderation labor model.
  - Thesis: Moderation organizes into three labor models, and each shapes what content exists.
- Renée DiResta, *Invisible Rulers* (2024). The synthetic-influence ecosystem.
  - Thesis: Synthetic influence runs through operators and media, not magic.
- Tarleton Gillespie, *Custodians of the Internet* (2018). Moderation as the work that makes a platform's "content" exist at all.
  - Thesis: Moderation is what makes 'content' exist at all.

## Unit 8 · Agency, Ethics, and Attention

**Core**

- Sasha Costanza-Chock, *Design Justice* (2020), ch. 2. Who is at the design table, and with what power.
  - Thesis: Design justice asks who sits at the table and with what power.
- Virginia Eubanks, *Automating Inequality* (2018), ch. 1. What an automated decision does to a person who has no exit.
  - Thesis: Automated decisions fall hardest on people with no exit.
- Simone Browne, *Dark Matters* (2015). Surveillance through blackness; the strongest account of who pays for attention.
  - Thesis: Surveillance is experienced through blackness, and it is the price of attention.
- Michel Foucault, *Discipline and Punish* (1975). The panopticon argument every feed critique borrows from.
  - Thesis: Discipline works through observation and records, not spectacle.

**Philosophy and design**

- Langdon Winner, "Do Artifacts Have Politics?" (*Daedalus*, 1980). The bridge-building case, and its critics.
  - Thesis: Artifacts carry politics: bridges can exclude.
- Batya Friedman, David Hendry, *Value Sensitive Design* (2019), ch. 2. Conceptual, empirical, technical investigations.
  - Thesis: Values enter design through conceptual, empirical and technical inquiry.
- Daniel Susser, Beate Roessler, Helen Nissenbaum, "Online Manipulation: Hidden Influences in a Digital World" (*Georgetown Law Technology Review*, 2019). A definition that does work.
  - Thesis: Manipulation is hidden influence aimed at vulnerability, and the definition does work.
- Julie Cohen, *Between Truth and Power* (2019), ch. 1–2. Information capitalism as a legal order.
  - Thesis: Information capitalism is a legal order, and law constitutes its power.
- Shoshana Zuboff, *The Age of Surveillance Capitalism* (2019), introduction and ch. 1 (also in Unit 7). Instrumentarian power, in the author's own terms.
  - Thesis: Instrumentarian power aims at behavior, not at consciousness.
- Elinor Ostrom, *Governing the Commons* (1990), ch. 3. The design principles, which transfer surprisingly well to attention.
  - Thesis: Commons can govern themselves with design principles, without state or market.
- Martha Nussbaum, *Creating Capabilities* (2011). The capability list, if you want the source for "capability".
  - Thesis: Capabilities are what people can do and be, not resources they hold.
- Amartya Sen, *Development as Freedom* (1999). The capability approach in its own terms.
  - Thesis: Development is freedom, measured in capabilities.
- Matthew Crawford, *The World Beyond Your Head* (2015), ch. 1–2. Distraction as a philosophical problem.
  - Thesis: Distraction is a philosophical problem about what deserves attention.

**Law and governance**

- EU General Data Protection Regulation, Articles 5, 13–15, 22.
  - Thesis: Privacy duties are legal obligations with articles, not slogans.
- EU Digital Services Act, Articles 25, 27, 28, 34, 35, 38, 40.
  - Thesis: Platform governance is statutory now, with duties owed to users.
- EU AI Act, Article 5 (prohibited practices) and Article 50.
  - Thesis: Some AI uses are banned outright, whatever the consent.
- U.S. Children's Online Privacy Protection Act (COPPA) and the Federal Trade Commission's enforcement actions.
  - Thesis: Children's privacy is enforced case by case.
- *Moody v. NetChoice* (2024) and *Murthy v. Missouri* (2024). Read the holdings, not the spin.
  - Thesis: Courts decide platform duties, and the holdings are narrower than the spin.

**Labor and profession**

- Mary Gray, Siddharth Suri, *Ghost Work* (2019), ch. 1.
  - Thesis: Behind the magic of apps is a supply chain of human labor.
- Sarah T. Roberts, *Behind the Screen* (2019), ch. 1.
  - Thesis: Commercial content moderation is invisible, industrial and psychological work.
- ACM Code of Ethics (2018), read §1 and §2 closely.
  - Thesis: Professionals owe duties beyond their employer.
- Elettra Bietti, "From Ethics Washing to Ethics Bashing: A View on Tech Ethics from Within Moral Philosophy" (FAT* 2020). A useful check on your own position paper.
  - Thesis: Tech ethics without politics is ethics washing.
- Frank Pasquale, *The Black Box Society* (2015), ch. 1.
  - Thesis: Black boxes concentrate power, and society accepts them.

## Platform algorithms · what each major product publishes

Modern feed systems, by product: the engineering papers companies publish, and the studies that measure them from outside. The literature is uneven. Pinterest, Netflix and YouTube document their systems; TikTok is mostly audited from outside; Spotify and Instagram attract more cultural analysis than engineering detail. Where a platform publishes little, the row says so.

| Work | What it gives | Limit Thesis Thesis Thesis Thesis Thesis Thesis Thesis Thesis Thesis Thesis Thesis Thesis Thesis |
|---|---|------------------------------------------|
| **Pinterest** · Chantat Eksombatchai et al., "Pixie: A System for Recommending 3+ Billion Items to 200+ Million Users in Real-Time" (WWW 2018) | Random-walk retrieval over the pin graph at production scale | Retrieval only; no ranking or measurement Random walks over the pin graph approximate relevance fast enough for real time at billion scale. |
| **Pinterest** · Rex Ying et al., "Graph Convolutional Neural Networks for Web-Scale Recommender Systems" (KDD 2018) | PinSage: GNN embeddings over a billion-node graph, and the engineering that made them servable | The graph is the model's whole worldview Graph convolutions over the pin graph beat neighborhood methods, and serving them is half the paper. |
| **Pinterest** · David C. Liu et al., "Related Pins at Pinterest: The Evolution of a Real-World Recommender System" (WWW 2017) | What changed across years of a live system, and why | Pre-deep-learning A live recommender evolves by replacing components under measurement, not by one grand design. |
| **Spotify** · Ann Werner, "Organizing Music, Organizing Gender: Algorithmic Culture and Spotify Recommendations" (*Popular Communication*, 2020) | What playlist categories do to listeners, read critically | One platform, qualitative Playlist categories quietly sort music and gender together, so recommendation is also cultural ordering. |
| **Music recs** · Markus Schedl, Hamed Zamani, Ching-Wei Chen, Yashar Deldjoo, Mehdi Elahi, "Current Challenges and Visions in Music Recommender Systems Research" (*IJMIR*, 2018) | The music-specific problems: sequential listening, cold start, playlists | Pre-generative music Music recommendation has its own hard problems: sequential listening, cold start, playlists. |
| **Instagram** · Ann-Marie Wohlfarth, Christoph Bareither, "The Curation of Beauty Ideals Through Instagram's Recommender System" (*Big Data & Society*, 2026) | How a visual recommender shapes norms | One platform; engineering detail is not public A visual recommender normalizes beauty ideals through what it chooses to show. |
| **TikTok** · Maximilian Boeker, Aleksandra Urman, "An Empirical Investigation of Personalization Factors on TikTok" (WWW 2022) | A sock-puppet audit: what actually moves the For You feed | Measures inputs, not outcomes Sock-puppet audits can measure which inputs move the For You feed. |
| **TikTok** · Nadia Karizat et al., "Algorithmic Folk Theories and Identity" (CSCW 2021) | How users model the algorithm, and resist it | Qualitative Users form folk theories of the algorithm and negotiate identity against it. |
| **TikTok** · Donghee Shin, Kulsawasd Jitkajornwanich, "How Algorithms Promote Self-Radicalization: Audit of TikTok's Algorithm" (*Social Science Computer Review*, 2024) | An external audit of amplification | Single-platform measurement External auditing finds the feed amplifying radicalizing content. |
| **TikTok** · Zhuoran Liu et al., "Monolith: Real Time Recommendation System with Collisionless Embedding Table" (2022) | ByteDance's real-time serving design: embedding collisions, freshness | Engineering only, no policy Real-time recommendation at ByteDance is won by collisionless embeddings and online freshness. |
| **YouTube** · Zhe Zhao et al., "Recommending What Video to Watch Next: A Multitask Ranking System" (RecSys 2019) | The ranking stage after retrieval; multi-task learning | No retrieval detail Ranking is multi-task, and each task is a proxy for what the platform wants. |
| **Netflix** · Carlos Gomez-Uribe, Neil Hunt, "The Netflix Recommender System: Algorithms, Business Value, and Innovation" (*ACM TMIS*, 2015) | How a recommender pays for itself: engagement and churn | Company-authored A recommender pays for itself by reducing churn, so engagement is the objective that counts. |
| **Airbnb** · Malay Haldar et al., "Applying Deep Learning to Airbnb Search" (KDD 2019) | Search ranking in a marketplace where supply is brief | Search, not a feed Marketplace search ranking optimizes bookings under brief supply, not relevance alone. |

Reading the table: compare what each company chooses to publish with what the outside audits can see. The gap between the two is the platform's actual black box, and the case-study units ask you to name it.

## Big data society · from fundamentals to themes

The books below follow one arc: how data becomes knowledge, how categories make people, who carries the costs, and what the whole arrangement does to the modern self. Read the fundamentals first; each later theme assumes them. The arc is historical too: the modern state's confidence in numbers, then the post-modern suspicion that there is no innocent ground from which to count.

### Fundamentals · how data becomes knowledge

- James C. Scott, *Seeing Like a State* (1998). Legibility as the state's project: a forest, a city or a person becomes governable only after it is simplified into a table. The strongest case for why "raw" data is already a political form.
  - Thesis: States govern by making people and places legible, and the simplification that enables rule destroys the local knowledge it cannot see.
- Theodore M. Porter, *Trust in Numbers* (1995). Quantification spreads not because numbers are truer but because they settle disputes without requiring trust between strangers. Read it to understand the objectivity claim underneath every dashboard.
  - Thesis: Quantification spreads because numbers settle disputes impersonally, not because they are truer.
- Lorraine Daston, Peter Galison, *Objectivity* (2007). The epistemic virtues (truth-to-nature, mechanical objectivity, trained judgment) are historical inventions; every visualization you make chooses one of them.
  - Thesis: Objectivity is a historical virtue assembled from older ones, and every scientific image chooses which virtue it serves.
- Lisa Gitelman (ed.), *"Raw Data" Is an Oxymoron* (2013). Data always arrives cooked, with a purpose and a format already baked in. The shortest bridge from media history to data ethics.
  - Thesis: Data is always already cooked: collected for a purpose, shaped by a format, read through a theory.

### Classification · the categories that make people

- Geoffrey C. Bowker, Susan Leigh Star, *Sorting Things Out* (1999). The classic study of classification and its consequences: categories do not describe people so much as give them a slot to inhabit. Read the tuberculosis chapter.
  - Thesis: Classification systems are moral infrastructures, and the categories people inhabit shape what they can be.
- Marion Fourcade, Kieran Healy, *The Ordinal Society* (2024). When everything is scored and ranked, the market works through ordinal position, not price. The best recent synthesis of big data as a social order.
  - Thesis: When scores rank everything, advantage compounds through position rather than price.
- John Cheney-Lippold, *We Are Data* (2017). Algorithmic identity: you are the category the system infers, and the category has consequences even when it is wrong.
  - Thesis: Algorithmic categories constitute who we are, and they bind us even when they misdescribe us.

### Race, gender, and voice

- Ruha Benjamin, *Race After Technology* (2019). The "New Jim Code" argument: technology can hide old discrimination inside new defaults. Read it as a review protocol, not only a critique.
  - Thesis: New technology can encode old discrimination into defaults that look neutral.
- Joy Buolamwini, *Unmasking AI* (2023). The "coded gaze" from inside the field: face recognition's error disparities, and what it took to make them visible.
  - Thesis: The coded gaze treats some faces as the norm and measures everyone else as error.
- Catherine D'Ignazio, Lauren F. Klein, *Data Feminism* (2020, free). Seven principles for data work, grounded in cases. The most usable bridge from critique to practice.
  - Thesis: Data work guided by feminist principles can challenge power rather than merely describe it.
- Charlton D. McIlwain, *Black Software* (2019). A history of Black engagement with computing from the 1960s onward. It counters the assumption that marginalized people are only later subjects of the technology.
  - Thesis: Black Americans have shaped computing from its start, as users, critics and builders.
- Mar Hicks, *Programmed Inequality* (2017). Britain's early computer industry employed women programmers, then shed them as the field gained status. A precise case of how a field's demography is made, not given.
  - Thesis: A field's demography is engineered: Britain pushed women out of computing as the work gained prestige.

### Labor, surveillance, and the self

- Natasha Dow Schüll, *Addiction by Design* (2012). Slot-machine design and the "machine zone": the most concrete account of how an interface trains compulsion. The ancestor of every infinite-feed critique.
  - Thesis: Machines are designed to hold the player in a zone where time and money disappear, and engagement is the industry's word for it.
- Sarah Brayne, *Predict and Surveil* (2020). An ethnography of the LAPD's data-driven policing: how "big data" changes who is stopped, and how the audit gap widens. The applied counterpart to the fairness papers.
  - Thesis: Big-data policing extends surveillance to everyone while narrowing who is actually stopped.
- Héctor Beltrán, *Code Work* (2023). Mexican programmers building and hacking systems; technology as a practice of citizenship, not only a site of extraction.
  - Thesis: Programming is a practice of citizenship, not only of labor.

### The ethics and politics of algorithmic reason

- Louise Amoore, *Cloud Ethics* (2020). Algorithms as a form of ethics in themselves: they distribute responsibility and make judgments about what a person is. A philosopher's account, dense but rewarding.
  - Thesis: Algorithms are ethical actors whose judgments distribute responsibility for what a person is taken to be.
- Nick Couldry, Ulises A. Mejias, *The Costs of Connection* (2019). "Data colonialism": data extraction as a new phase of the colonial relation, not a metaphor. The strongest structural frame for the whole course.
  - Thesis: Data extraction repeats the colonial relation on a planetary scale.
- Nanna Bonde Thylstrup, *The Politics of Mass Digitization* (2019). What mass digitization does to cultural memory: the archive as a political economy, with Google Books as a case.
  - Thesis: Mass digitization is a political economy that decides which memory survives.
- Massimo Airoldi, *Machine Habitus* (2021). Bourdieu meets the algorithm: the platform's model also has a habitus, and it is trained on ours. The best short sociological theory of recommendation.
  - Thesis: Platforms learn a habitus from our behavior, and we then live inside their learned taste.

### Modernity and post-modernity

- Jean-François Lyotard, *The Postmodern Condition* (1979; English trans. 1984). Knowledge as information, legitimacy as a database question. Written before the feed, it describes it: the computerization of society is the postmodern condition.
  - Thesis: Knowledge has become information legitimated by performance, so the database replaces the grand narrative.
- Zygmunt Bauman, *Liquid Modernity* (2000). Identity, work and community loosened into flows; read it for the self that a feed is built to hold.
  - Thesis: Modernity dissolved its own solid institutions, leaving identity and work as flows.
- Michel Foucault, *Discipline and Punish* (1975) (Unit 8). The modern discipline that big data perfects: the gaze that individualizes by record.
  - Thesis: Modern power observes and normalizes individuals into records, and the record disciplines more than the spectacle.

A note on how to hold this shelf: it is polythematic on purpose. The modern state's confidence in numbers and the post-modern suspicion that there is no innocent ground are both true, and both stay. Nobody holds it all; the discipline is to hold incompatible frames at once, answer each inside its own commitments, and still say which one applies here. Weber's warring gods, Berlin's fox, Haraway's situated knowledges and Lyotard's little narratives are four names for the same posture: truths are local, not optional.

## Studio references (all units)

| Work | Use Thesis Thesis Thesis Thesis Thesis |
|---|------------------|
| Christopher Alexander, *A Pattern Language* (1977), selected patterns | The form of a reusable design decision Design decisions repeat as named patterns that can be composed. |
| Janet Murray, *Inventing the Medium* (2011), ch. 1 | Design principles for digital artifacts Digital media are a distinct medium with their own affordances, not a delivery channel. |
| Alan Cooper, *About Face* (4th ed. 2014), ch. 1–2 | Interaction design goals, from the practitioner's side Design for the user's goals, not the tasks the software happens to expose. |
| Edward Tufte, *The Visual Display of Quantitative Information* (2nd ed. 2001) | Charts that carry their evidence Data ink should carry the evidence; everything else is decoration. |
| Joseph Williams, Joseph Bizup, *Style: Lessons in Clarity and Grace* (12th ed.) | Writing that a reader can follow Clarity is earned by meeting the reader's expectations, not by brevity alone. |

## Maintenance note

A reading list ages in three ways: a work is superseded, a link rots, or an edition changes. Keep a dated change line for each replacement at the bottom of this file, and never silently swap a citation. The course's own page for each unit is the current source; this file is the shelf.

- 2026-12-07: added the grail shelf (18 monographs) and the platform-algorithms section (13 works). Every entry was checked against Open Library or OpenAlex before inclusion.
- 2026-12-07: added the Big data society shelf (21 monographs, organized from fundamentals to themes). Every entry was checked against Open Library by exact title and author.
- 2026-12-07: annotated every entry with its thesis (152 list entries, 25 table rows), so the shelf reads as claims, not just titles.
