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

| Work | What it gives | Limit |
|---|---|---|
| Jure Leskovec, Anand Rajaraman, Jeffrey Ullman, *Mining of Massive Datasets* (3rd ed. 2020, free at mmds.org), ch. 1 and 9 | The clearest short treatment of similarity, hashing, and recommender baselines | Skips modern rankers; use with Unit 3 |
| Trevor Hastie, Robert Tibshirani, Jerome Friedman, *The Elements of Statistical Learning* (2nd ed. 2009, free), ch. 7 and 14 | Bias–variance, model selection, unsupervised methods including SVD | Written for statisticians; slow going |
| Christopher Bishop, *Pattern Recognition and Machine Learning* (2006), ch. 3 and 12 | Linear models and PCA from first principles | Dense; use as reference |
| David MacKay, *Information Theory, Inference, and Learning Algorithms* (2003, free), ch. 1–2 | Entropy, KL divergence, compression, the basis of ranking losses | Pre-deep-learning |
| Judea Pearl, Madelyn Glymour, Nicholas Jewell, *Causal Inference in Statistics: A Primer* (2016) | Confounding, backdoors, counterfactuals, in compact form | No policy examples |
| Stuart Russell, Peter Norvig, *Artificial Intelligence: A Modern Approach* (4th ed.), ch. 12–13 and 17 | Probability, decision theory, MDPs | Textbook; the recommender connection is yours to make |
| Philip Tetlock, Dan Gardner, *Superforecasting* (2015), ch. 5–6 | Calibration and the practice of probabilistic claims | Popular style |

## Unit 1 · Attention as Interface

**Core**

- Don Norman, *The Design of Everyday Things* (rev. 2013), ch. 1–2. Affordances, signifiers, mapping, feedback. The vocabulary the whole course uses. Norman's later ch. 3–4 for feedback and constraints.
- Taina Bucher, *If…Then: Algorithmic Power and Politics* (Oxford UP, 2018), ch. 1–2 (ch. 1 also in Unit 3). The "algorithmic imaginary": people act on what they imagine the system knows. Read it against your own teardown.
- William James, *The Principles of Psychology* (1890), the attention chapter. The origin of the discourse: attention as selection, in prose still sharper than most modern treatments.
- Daniel Kahneman, *Attention and Effort* (1973). Attention as a limited resource, with the experiments that made it a science; the basis for every load argument you will make.

**Technical**

- Peter Pirolli, Stuart Card, "Information Foraging" (*Psychological Review*, 1999). Information scent explains why the first screen decides whether the second is seen.
- Thorsten Joachims, Laura Granka, Bing Pan, Helene Hembrooke, Geri Gay, "Accurately Interpreting Clickthrough Data as Implicit Feedback" (SIGIR 2005). Why a click is not a relevance judgment.
- Eytan Bakshy, Dean Eckles, Rong Yan, Itamar Rosenn, "Social Influence in Social Advertising: Evidence from Field Experiments" (EC 2012). An early large-scale example of feed experimentation.

**Design and critique**

- Bill Buxton, *Sketching User Experiences* (2007), ch. 4. A sketch as the record of a decision, before the code hardens it.
- Harry Brignull et al., *Deceptive Patterns* (2023; deceptive.design). A taxonomy you will use in the studio. Its weakness is that classification is not measurement.
- Jonathan Crary, *Suspensions of Perception* (1999). Attention as a historically built, industrial faculty; read it to see that the attention economy has an art history, not only an economics.

**Optional**

- Michael Goldhaber, "The Attention Economy and the Net" (*First Monday*, 1997).
- Tim Wu, *The Attention Merchants* (2016), ch. 1–3.

## Unit 2 · Signals and Feedback

**Core**

- Lucy Suchman, *Human–Machine Reconfigurations* (2nd ed. 2007), ch. 3. Plans and situated action: a log records the plan, not the situation.
- Kate Crawford, *Atlas of AI* (2021), ch. 3. Data is captured and made, not found.
- Edwin Hutchins, *Cognition in the Wild* (1995). Cognition distributed across people and artifacts; makes "the log records the system" concrete.

**Technical**

- Nick Craswell, Onno Zoeter, Michael Taylor, Bill Ramsey, "An Experimental Comparison of Click Position-Bias Models" (WSDM 2008). The empirical way to choose between examination models.
- Olivier Chapelle, Ya Zhang, "A Dynamic Bayesian Network Click Model for Web Search Ranking" (WWW 2009). The DBN, and a lesson in how much structure the data pays for.
- Thorsten Joachims, Adith Swaminathan, Tobias Schnabel, "Unbiased Learning-to-Rank with Biased Feedback" (WSDM 2017). Counterfactual learning from click logs.
- Cynthia Dwork, Aaron Roth, "The Algorithmic Foundations of Differential Privacy" (*Foundations and Trends in TCS*, 2014), ch. 2–3. The formal core, from the definition.

**Privacy, ethics, social science**

- Helen Nissenbaum, *Privacy in Context* (Stanford UP, 2009), ch. 1–2. Contextual integrity: privacy is about the appropriateness of a flow, not secrecy.
- Solon Barocas, Andrew Selbst, "Big Data's Disparate Impact" (*California Law Review*, 2016), sections 1–2. Why dropping the protected attribute does not remove the discrimination.
- Arvind Narayanan, Vitaly Shmatikov, "Robust De-anonymization of Large Sparse Datasets" (IEEE S&P 2008). The Netflix Prize attack; read it next to the Prize case study.
- Paul Ohm, "Broken Promises of Privacy: Responding to the Surprising Failure of Anonymization" (*UCLA Law Review*, 2010). The legal argument that follows the technical one.
- Kate Crawford, danah boyd, "Critical Questions for Big Data" (*Information, Communication & Society*, 2012). Six questions worth keeping.
- Matthew Salganik, *Bit by Bit: Social Research in the Digital Age* (2018, free), the privacy chapter.

## Unit 3 · The Shape of Personalization

**Core**

- Yehuda Koren, Robert Bell, Chris Volinsky, "Matrix Factorization Techniques for Recommender Systems" (*IEEE Computer*, 2009). The best single paper on why latent factors won.
- Jure Leskovec, Anand Rajaraman, Jeffrey Ullman, *Mining of Massive Datasets*, ch. 9. The textbook treatment, including UV decomposition and the Netflix Prize context.
- Tarleton Gillespie, "The Relevance of Algorithms" (2014), in *Media Technologies* (MIT Press). The social construction of "the algorithm", useful as a counterweight to your own technical vocabulary.

**Technical**

- Badrul Sarwar, George Karypis, Joseph Konstan, John Riedl, "Item-Based Collaborative Filtering Recommendation Algorithms" (WWW 2001). The neighborhood baseline and why it scales.
- Yifan Hu, Yehuda Koren, Chris Volinsky, "Collaborative Filtering for Implicit Feedback Datasets" (ICDM 2008). Implicit ALS with confidence; the Gram trick.
- Steffen Rendle, Christoph Freudenthaler, Zeno Gantner, Lars Schmidt-Thieme, "BPR: Bayesian Personalized Ranking from Implicit Feedback" (UAI 2009). The pairwise bridge from ratings to ranking.
- Paul Covington, Jay Adams, Emre Sargin, "Deep Neural Networks for YouTube Recommendations" (RecSys 2016). The two-stage architecture.
- Xiangnan He, Lizi Liao, Hanwang Zhang, Liqiang Nie, Xia Hu, Tat-Seng Chua, "Neural Collaborative Filtering" (WWW 2017). Where neural models actually beat MF, and where they do not.
- Wang-Cheng Kang, Julian McAuley, "Self-Attentive Sequential Recommendation" (ICDM 2018). SASRec; sequences without recurrence.
- Walid Krichene, Steffen Rendle, "On Sampled Metrics for Item Recommendation" (KDD 2020). Read before comparing any two numbers in a paper.
- Dawen Liang, Rahul Krishnan, Matthew Hoffman, Tony Jebara, "Variational Autoencoders for Collaborative Filtering" (WWW 2018). A generative alternative.
- Harald Steck, "Embarrassingly Shallow Autoencoders for Sparse Data" (WWW 2019). A strong linear baseline that embarrassingly beats many deep models.
- Xiangnan He et al., "LightGCN: Simplifying and Powering Graph Convolution Network for Recommendation" (SIGIR 2020). The graph view, stripped to essentials.
- Xinyang Yi et al., "Sampling-Bias-Corrected Neural Modeling for Large Corpus Item Recommendations" (RecSys 2019). Log-Q correction in production retrieval.
- Jiaqi Zhai et al., "Actions Speak Louder than Words: Trillion-Parameter Sequential Transducers for Generative Recommendations" (ICML 2024). The current generative frontier.
- Wayne Xin Zhao et al., "RecBole: Towards a Unified, Comprehensive and Efficient Framework for Recommendation Algorithms" (CIKM 2021). Reproducible baselines; use it instead of re-implementing.

**Design and society**

- Jonathan Grudin, *From Tool to Partner: The Evolution of Human–Computer Interaction* (2017), ch. 1–2. Where the interface tradition came from.
- Nick Seaver, *Computing Taste* (2022). An ethnography of music-recommendation engineers: how taste becomes a data problem, and what the people building it believe.

**Reference**

- Charu Aggarwal, *Recommender Systems: The Textbook* (2016).
- Deepak Agarwal, Bee-Chung Chen, *Statistical Methods for Recommender Systems* (2016). The rigorous statistics of a live recommender: exploration, cold start, latent factors, evaluation.

## Unit 4 · Control Surfaces

**Core**

- Don Norman, *The Design of Everyday Things*, ch. 4. Mapping, constraints, discoverability.
- James J. Gibson, *The Ecological Approach to Visual Perception* (1979). Affordances from the source; read it to see how much Norman's vocabulary paraphrases.
- Terry Winograd, Fernando Flores, *Understanding Computers and Cognition* (1986). The philosophical foundation of HCI: computers as designed interaction, not tools.
- Jef Raskin, *The Humane Interface* (2000). A cranky, original theory of interface; disagree with it productively.

**Explanations and transparency**

- Nava Tintarev, Judith Masthoff, "A Survey of Explanations in Recommender Systems" (2007). Seven aims, and how they conflict.
- Jonathan Herlocker, Joseph Konstan, John Riedl, "Explaining Collaborative Filtering Recommendations" (CSCW 2000). Early evidence on what explanations do and do not change.
- Mike Ananny, Kate Crawford, "Seeing Without Knowing: Limitations of the Transparency Ideal" (*New Media & Society*, 2018). Transparency is not scrutability.
- Sandra Wachter, Brent Mittelstadt, Chris Russell, "Counterfactual Explanations Without Opening the Black Box" (*Harvard Journal of Law & Technology*, 2018). The actionable form.
- Jonathan Dodge, Q. Vera Liao, Yunfeng Zhang, Rachel K. E. Bellamy, Casey Dugan, "Explaining Models: An Empirical Study of How Explanations Impact Fairness Judgment" (IUI 2019). Evidence that explanations can mislead.

**Audits and law**

- Christian Sandvig, Kevin Hamilton, Karrie Karahalios, Cedric Langbort, "Auditing Algorithms: Research Methods for Detecting Discrimination on Internet Platforms" (ICA 2014). The audit-method catalog.
- European Union, Digital Services Act, Articles 27, 28, 38. Read the articles, not only the commentary.
- Saleema Amershi et al., "Guidelines for Human-AI Interaction" (CHI 2019). Eighteen guidelines, several of them about control and correction.
- F. Maxwell Harper, Joseph Konstan, "The MovieLens Datasets: History and Context" (*ACM TiiS*, 2015). How a controlled study gets its data.
- Guy Shani, Asela Gunawardana, "Evaluating Recommendation Systems", in the *Recommender Systems Handbook* (1st ed., 2011). The evaluation-design reference.

## Unit 5 · Metrics and Meaning

**Core**

- Cathy O'Neil, *Weapons of Math Destruction* (2016), ch. 1–2. The mass-impact critique, with its strengths and its overreach.
- Safiya Noble, *Algorithms of Oppression* (NYU Press, 2018), ch. 1. Search ranking as a commercial and cultural act.
- Ron Kohavi, Diane Tang, Ya Xu, *Trustworthy Online Controlled Experiments* (2020), ch. 1–3. The experiment discipline that every dashboard should meet.

**Technical**

- Tobias Schnabel, Adith Swaminathan, Ashudeep Singh, Navin Chandak, Thorsten Joachims, "Recommendations as Treatments: Debiasing Learning and Evaluation" (ICML 2016). OPE for recommenders.
- Alexandra Chouldechova, "Fair Prediction with Disparate Impact" (*Big Data*, 2017). The impossibility with real numbers.
- Jon Kleinberg, Sendhil Mullainathan, Manish Raghavan, "Inherent Trade-Offs in the Fair Determination of Risk Scores" (ITCS 2017). The same impossibility, from the theory side.
- Diane Tang, Ashish Agarwal, Deirdre O'Brien, Mike Meyer, "Overlapping Experiment Infrastructure" (KDD 2010). How large companies actually run experiments.
- Alex Deng, Ya Xu, Ron Kohavi, Toby Walker, "Improving the Sensitivity of Online Controlled Experiments by Utilizing Pre-Experiment Data" (WSDM 2013). CUPED.
- Martin Saveski, Jean Pouget-Abadie, Guillaume Saint-Jacques, Weitao Duan, Souvik Ghosh, Ya Xu, Edoardo Airoldi, "Detecting Network Effects: Randomizing Over Randomized Experiments" (KDD 2017). Interference, handled.
- Cynthia Dwork, Moritz Hardt, Toniann Pitassi, Omer Reingold, Richard Zemel, "Fairness Through Awareness" (ITCS 2012). The individual-fairness alternative.
- Joshua Angrist, Jörn-Steffen Pischke, *Mostly Harmless Econometrics* (2009). The applied causal-inference bible; makes your A/B section defendable to an economist.

**Critique**

- Solon Barocas, Moritz Hardt, Arvind Narayanan, *Fairness and Machine Learning* (2019–, free). Ch. 1–2 for the framing.
- Charles Goodhart, "Problems of Monetary Management: The U.K. Experience" (1975). The original observation.
- Marilyn Strathern, "'Improving Ratings': Audit in the British University System" (1997). The formulation everyone quotes.
- David Beer, *Metric Power* (2016). How measurement becomes authority, beyond one organization.
- Angèle Christin, *Metrics at Work* (2020). An ethnography of newsroom analytics: the same dashboard, two newsrooms, two different effects.

## Unit 6 · Dynamic Feed Programming

**Core**

- Richard Bellman, *Dynamic Programming* (1957), ch. 1. The principle of optimality, from the source.
- Stuart Russell, Peter Norvig, *Artificial Intelligence: A Modern Approach* (4th ed. 2020), ch. 17. MDPs, value iteration, policy iteration.
- Jaime Carbonell, Jade Goldstein, "The Use of MMR, Diversity-Based Reranking for Reordering Documents and Producing Summaries" (SIGIR 1998). The diversity baseline that refuses to die.

**Technical**

- Lihong Li, Wei Chu, John Langford, Robert Schapire, "A Contextual-Bandit Approach to Personalized News Article Recommendation" (WWW 2010). The production bandit paper.
- Rómer Rosales, Haibin Cheng, Eren Manavoglu, "Post-Click Conversion Modeling and Analysis for Non-Guaranteed Delivery Display Advertising" (WSDM 2012). A production view of the same auction from the advertising side.
- Peter Auer, Nicolò Cesa-Bianchi, Paul Fischer, "Finite-Time Analysis of the Multiarmed Bandit Problem" (*Machine Learning*, 2002). UCB1 and its regret.
- Olivier Chapelle, Lihong Li, "An Empirical Evaluation of Thompson Sampling" (NeurIPS 2011). Why sampling works better than it should.
- Shipra Agrawal, Navin Goyal, "Analysis of Thompson Sampling for the Multi-armed Bandit Problem" (COLT 2012). The regret bound.
- Shipra Agrawal, Navin Goyal, "Near-Optimal Regret Bounds for Thompson Sampling" (JACM 2017) for the full version.
- Richard Sutton, Andrew Barto, *Reinforcement Learning: An Introduction* (2nd ed. 2018, free), ch. 2–3. Bandits before MDPs.
- Rishabh Agarwal, Max Schwarzer, Pablo Samuel Castro, Aaron Courville, Marc Bellemare, "Deep Reinforcement Learning at the Edge of the Statistical Precipice" (NeurIPS 2021). How to report RL results honestly.
- Martin Mladenov et al., "Demonstrating Principled Uncertainty Modeling for Recommender Ecosystems with RecSim NG" (RecSys 2020). Simulation as a design tool.
- Tor Lattimore, Csaba Szepesvári, *Bandit Algorithms* (2020, free). The rigorous regret theory behind UCB and Thompson sampling.
- Martin Puterman, *Markov Decision Processes* (1994). The formal MDP reference; Bellman is the source, Puterman is the shelf.

**Social science**

- Kate Starbird, "Examining the Alternative Media Ecosystem Through the Production of Alternative Narratives of Mass Shooting Events on Twitter" (ICWSM 2017). A method for reading an information ecosystem.
- Eytan Bakshy, Solomon Messing, Lada Adamic, "Exposure to Ideologically Diverse News and Opinion on Facebook" (*Science*, 2015). Decompose exposure into supply, algorithm, and choice.
- Seth Flaxman, Sharad Goel, Justin Rao, "Filter Bubbles, Echo Chambers, and Online News Consumption" (*Public Opinion Quarterly*, 2016). Choice dominates, and search can widen exposure.

## Unit 7 · Synthetic Content and Consequence

**Core**

- Zeynep Tufekci, *Twitter and Tear Gas* (2017), ch. 2. A protest scholar's view of networked attention.
- Shoshana Zuboff, *The Age of Surveillance Capitalism* (2019), ch. 8 or the conclusion. The strongest interpretive case; ask which parts are testable.
- Harold Innis, *The Bias of Communication* (1951). Media as infrastructure that shapes what can be thought; the ancestor of the feed critique.

**Empirical**

- Ferenc Huszár, Sofia Ira Ktena, Conor O'Brien, Luca Belli, Andrew Schlaikjer, Moritz Hardt, "Algorithmic Amplification of Politics on Twitter" (*PNAS*, 2022). A controlled comparison of algorithmic and chronological exposure.
- Manoel Ribeiro, Raphael Ottoni, Robert West, Virgílio Almeida, Wagner Meira, "Auditing Radicalization Pathways on YouTube" (FAT* 2020). Migration measures, and their limits.
- Marc Ledwich, Anna Zaitsev, "Algorithmic Extremism: Examining YouTube's Rabbit Hole of Radicalization" (*First Monday*, 2020). The counter-measure, and what changes when the measure changes.
- Andrew Guess, Neil Malhotra, Jennifer Pan, Pablo Barberá, and others, "How Do Social Media Feed Algorithms Affect Attitudes and Behavior in an Election Campaign?" (*Science*, 2023). Randomization at the effect layer.
- Sandra González-Bailón, and others, "Asymmetric Ideological Segregation in Exposure to Political News on Facebook" (*Science*, 2023). Exposure decomposition with platform data.
- C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (*Episteme*, 2020). A precise distinction the public debate lacks.

**Generative content, moderation, and policy**

- Arvind Narayanan, Sayash Kapoor, *AI Snake Oil* (2024), the generative-AI chapters. What the technology can and cannot do.
- C2PA, *Content Credentials* specification (v1.x–2.x), the overview. Provenance as a signed manifest; tamper-evident, not tamper-proof.
- European Union, AI Act, Article 50. Transparency duties for AI-generated content and deepfakes (recommender disclosures are DSA Article 27).
- Robyn Caplan, "Content or Context Moderation? Artisanal, Community-Reliant, and Industrial Approaches" (Data & Society, 2018). The moderation labor model.
- Renée DiResta, *Invisible Rulers* (2024). The synthetic-influence ecosystem.
- Tarleton Gillespie, *Custodians of the Internet* (2018). Moderation as the work that makes a platform's "content" exist at all.

## Unit 8 · Agency, Ethics, and Attention

**Core**

- Sasha Costanza-Chock, *Design Justice* (2020), ch. 2. Who is at the design table, and with what power.
- Virginia Eubanks, *Automating Inequality* (2018), ch. 1. What an automated decision does to a person who has no exit.
- Simone Browne, *Dark Matters* (2015). Surveillance through blackness; the strongest account of who pays for attention.
- Michel Foucault, *Discipline and Punish* (1975). The panopticon argument every feed critique borrows from.

**Philosophy and design**

- Langdon Winner, "Do Artifacts Have Politics?" (*Daedalus*, 1980). The bridge-building case, and its critics.
- Batya Friedman, David Hendry, *Value Sensitive Design* (2019), ch. 2. Conceptual, empirical, technical investigations.
- Daniel Susser, Beate Roessler, Helen Nissenbaum, "Online Manipulation: Hidden Influences in a Digital World" (*Georgetown Law Technology Review*, 2019). A definition that does work.
- Julie Cohen, *Between Truth and Power* (2019), ch. 1–2. Information capitalism as a legal order.
- Shoshana Zuboff, *The Age of Surveillance Capitalism* (2019), introduction and ch. 1 (also in Unit 7). Instrumentarian power, in the author's own terms.
- Elinor Ostrom, *Governing the Commons* (1990), ch. 3. The design principles, which transfer surprisingly well to attention.
- Martha Nussbaum, *Creating Capabilities* (2011). The capability list, if you want the source for "capability".
- Amartya Sen, *Development as Freedom* (1999). The capability approach in its own terms.
- Matthew Crawford, *The World Beyond Your Head* (2015), ch. 1–2. Distraction as a philosophical problem.

**Law and governance**

- EU General Data Protection Regulation, Articles 5, 13–15, 22.
- EU Digital Services Act, Articles 25, 27, 28, 34, 35, 38, 40.
- EU AI Act, Article 5 (prohibited practices) and Article 50.
- U.S. Children's Online Privacy Protection Act (COPPA) and the Federal Trade Commission's enforcement actions.
- *Moody v. NetChoice* (2024) and *Murthy v. Missouri* (2024). Read the holdings, not the spin.

**Labor and profession**

- Mary Gray, Siddharth Suri, *Ghost Work* (2019), ch. 1.
- Sarah T. Roberts, *Behind the Screen* (2019), ch. 1.
- ACM Code of Ethics (2018), read §1 and §2 closely.
- Elettra Bietti, "From Ethics Washing to Ethics Bashing: A View on Tech Ethics from Within Moral Philosophy" (FAT* 2020). A useful check on your own position paper.
- Frank Pasquale, *The Black Box Society* (2015), ch. 1.

## Platform algorithms · what each major product publishes

Modern feed systems, by product: the engineering papers companies publish, and the studies that measure them from outside. The literature is uneven. Pinterest, Netflix and YouTube document their systems; TikTok is mostly audited from outside; Spotify and Instagram attract more cultural analysis than engineering detail. Where a platform publishes little, the row says so.

| Work | What it gives | Limit |
|---|---|---|
| **Pinterest** · Chantat Eksombatchai et al., "Pixie: A System for Recommending 3+ Billion Items to 200+ Million Users in Real-Time" (WWW 2018) | Random-walk retrieval over the pin graph at production scale | Retrieval only; no ranking or measurement |
| **Pinterest** · Rex Ying et al., "Graph Convolutional Neural Networks for Web-Scale Recommender Systems" (KDD 2018) | PinSage: GNN embeddings over a billion-node graph, and the engineering that made them servable | The graph is the model's whole worldview |
| **Pinterest** · David C. Liu et al., "Related Pins at Pinterest: The Evolution of a Real-World Recommender System" (WWW 2017) | What changed across years of a live system, and why | Pre-deep-learning |
| **Spotify** · Ann Werner, "Organizing Music, Organizing Gender: Algorithmic Culture and Spotify Recommendations" (*Popular Communication*, 2020) | What playlist categories do to listeners, read critically | One platform, qualitative |
| **Music recs** · Markus Schedl, Hamed Zamani, Ching-Wei Chen, Yashar Deldjoo, Mehdi Elahi, "Current Challenges and Visions in Music Recommender Systems Research" (*IJMIR*, 2018) | The music-specific problems: sequential listening, cold start, playlists | Pre-generative music |
| **Instagram** · Ann-Marie Wohlfarth, Christoph Bareither, "The Curation of Beauty Ideals Through Instagram's Recommender System" (*Big Data & Society*, 2026) | How a visual recommender shapes norms | One platform; engineering detail is not public |
| **TikTok** · Maximilian Boeker, Aleksandra Urman, "An Empirical Investigation of Personalization Factors on TikTok" (WWW 2022) | A sock-puppet audit: what actually moves the For You feed | Measures inputs, not outcomes |
| **TikTok** · Nadia Karizat et al., "Algorithmic Folk Theories and Identity" (CSCW 2021) | How users model the algorithm, and resist it | Qualitative |
| **TikTok** · Donghee Shin, Kulsawasd Jitkajornwanich, "How Algorithms Promote Self-Radicalization: Audit of TikTok's Algorithm" (*Social Science Computer Review*, 2024) | An external audit of amplification | Single-platform measurement |
| **TikTok** · Zhuoran Liu et al., "Monolith: Real Time Recommendation System with Collisionless Embedding Table" (2022) | ByteDance's real-time serving design: embedding collisions, freshness | Engineering only, no policy |
| **YouTube** · Zhe Zhao et al., "Recommending What Video to Watch Next: A Multitask Ranking System" (RecSys 2019) | The ranking stage after retrieval; multi-task learning | No retrieval detail |
| **Netflix** · Carlos Gomez-Uribe, Neil Hunt, "The Netflix Recommender System: Algorithms, Business Value, and Innovation" (*ACM TMIS*, 2015) | How a recommender pays for itself: engagement and churn | Company-authored |
| **Airbnb** · Malay Haldar et al., "Applying Deep Learning to Airbnb Search" (KDD 2019) | Search ranking in a marketplace where supply is brief | Search, not a feed |

Reading the table: compare what each company chooses to publish with what the outside audits can see. The gap between the two is the platform's actual black box, and the case-study units ask you to name it.

## Big data society · from fundamentals to themes

The books below follow one arc: how data becomes knowledge, how categories make people, who carries the costs, and what the whole arrangement does to the modern self. Read the fundamentals first; each later theme assumes them. The arc is historical too: the modern state's confidence in numbers, then the post-modern suspicion that there is no innocent ground from which to count.

### Fundamentals · how data becomes knowledge

- James C. Scott, *Seeing Like a State* (1998). Legibility as the state's project: a forest, a city or a person becomes governable only after it is simplified into a table. The strongest case for why "raw" data is already a political form.
- Theodore M. Porter, *Trust in Numbers* (1995). Quantification spreads not because numbers are truer but because they settle disputes without requiring trust between strangers. Read it to understand the objectivity claim underneath every dashboard.
- Lorraine Daston, Peter Galison, *Objectivity* (2007). The epistemic virtues (truth-to-nature, mechanical objectivity, trained judgment) are historical inventions; every visualization you make chooses one of them.
- Lisa Gitelman (ed.), *"Raw Data" Is an Oxymoron* (2013). Data always arrives cooked, with a purpose and a format already baked in. The shortest bridge from media history to data ethics.

### Classification · the categories that make people

- Geoffrey C. Bowker, Susan Leigh Star, *Sorting Things Out* (1999). The classic study of classification and its consequences: categories do not describe people so much as give them a slot to inhabit. Read the tuberculosis chapter.
- Marion Fourcade, Kieran Healy, *The Ordinal Society* (2024). When everything is scored and ranked, the market works through ordinal position, not price. The best recent synthesis of big data as a social order.
- John Cheney-Lippold, *We Are Data* (2017). Algorithmic identity: you are the category the system infers, and the category has consequences even when it is wrong.

### Race, gender, and voice

- Ruha Benjamin, *Race After Technology* (2019). The "New Jim Code" argument: technology can hide old discrimination inside new defaults. Read it as a review protocol, not only a critique.
- Joy Buolamwini, *Unmasking AI* (2023). The "coded gaze" from inside the field: face recognition's error disparities, and what it took to make them visible.
- Catherine D'Ignazio, Lauren F. Klein, *Data Feminism* (2020, free). Seven principles for data work, grounded in cases. The most usable bridge from critique to practice.
- Charlton D. McIlwain, *Black Software* (2019). A history of Black engagement with computing from the 1960s onward. It counters the assumption that marginalized people are only later subjects of the technology.
- Mar Hicks, *Programmed Inequality* (2017). Britain's early computer industry employed women programmers, then shed them as the field gained status. A precise case of how a field's demography is made, not given.

### Labor, surveillance, and the self

- Natasha Dow Schüll, *Addiction by Design* (2012). Slot-machine design and the "machine zone": the most concrete account of how an interface trains compulsion. The ancestor of every infinite-feed critique.
- Sarah Brayne, *Predict and Surveil* (2020). An ethnography of the LAPD's data-driven policing: how "big data" changes who is stopped, and how the audit gap widens. The applied counterpart to the fairness papers.
- Héctor Beltrán, *Code Work* (2023). Mexican programmers building and hacking systems; technology as a practice of citizenship, not only a site of extraction.

### The ethics and politics of algorithmic reason

- Louise Amoore, *Cloud Ethics* (2020). Algorithms as a form of ethics in themselves: they distribute responsibility and make judgments about what a person is. A philosopher's account, dense but rewarding.
- Nick Couldry, Ulises A. Mejias, *The Costs of Connection* (2019). "Data colonialism": data extraction as a new phase of the colonial relation, not a metaphor. The strongest structural frame for the whole course.
- Nanna Bonde Thylstrup, *The Politics of Mass Digitization* (2019). What mass digitization does to cultural memory: the archive as a political economy, with Google Books as a case.
- Massimo Airoldi, *Machine Habitus* (2021). Bourdieu meets the algorithm: the platform's model also has a habitus, and it is trained on ours. The best short sociological theory of recommendation.

### Modernity and post-modernity

- Jean-François Lyotard, *The Postmodern Condition* (1979; English trans. 1984). Knowledge as information, legitimacy as a database question. Written before the feed, it describes it: the computerization of society is the postmodern condition.
- Zygmunt Bauman, *Liquid Modernity* (2000). Identity, work and community loosened into flows; read it for the self that a feed is built to hold.
- Michel Foucault, *Discipline and Punish* (1975) (Unit 8). The modern discipline that big data perfects: the gaze that individualizes by record.

A note on how to hold this shelf: it is polythematic on purpose. The modern state's confidence in numbers and the post-modern suspicion that there is no innocent ground are both true, and both stay. Nobody holds it all; the discipline is to hold incompatible frames at once, answer each inside its own commitments, and still say which one applies here. Weber's warring gods, Berlin's fox, Haraway's situated knowledges and Lyotard's little narratives are four names for the same posture: truths are local, not optional.

## Studio references (all units)

| Work | Use |
|---|---|
| Christopher Alexander, *A Pattern Language* (1977), selected patterns | The form of a reusable design decision |
| Janet Murray, *Inventing the Medium* (2011), ch. 1 | Design principles for digital artifacts |
| Alan Cooper, *About Face* (4th ed. 2014), ch. 1–2 | Interaction design goals, from the practitioner's side |
| Edward Tufte, *The Visual Display of Quantitative Information* (2nd ed. 2001) | Charts that carry their evidence |
| Joseph Williams, Joseph Bizup, *Style: Lessons in Clarity and Grace* (12th ed.) | Writing that a reader can follow |

## Maintenance note

A reading list ages in three ways: a work is superseded, a link rots, or an edition changes. Keep a dated change line for each replacement at the bottom of this file, and never silently swap a citation. The course's own page for each unit is the current source; this file is the shelf.

- 2026-12-07: added the grail shelf (18 monographs) and the platform-algorithms section (13 works). Every entry was checked against Open Library or OpenAlex before inclusion.
- 2026-12-07: added the Big data society shelf (21 monographs, organized from fundamentals to themes). Every entry was checked against Open Library by exact title and author.
