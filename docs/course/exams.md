# Exams

> Two exams, both open-note, both built around the same demand: show the computation, name the construct, state the limit. No exam in this course rewards a memorized definition alone.

## Midterm (after Unit 4) · 90 minutes · 100 points

Open notes, closed internet. Calculator allowed. Answer in your own words; a copied definition earns half credit.

### Part A · Short answers (10 × 4 = 40 points)

Answer in 2–4 sentences or with a labeled sketch.

1. **(U1)** Define affordance, signifier, and feedback, and give one feed element that has all three and one that has the first without the second.
2. **(U2)** Why is a click not a relevance label? Name the two factors that separate them.
3. **(U2)** State the position-based model. What does it assume, and what does it ignore?
4. **(U3)** Give one reason item-item collaborative filtering scales better than user-user at Amazon's catalog size.
5. **(U3)** What is the difference between a rating-prediction objective and a ranking objective? Give one metric for each.
6. **(U4)** Define the gulf of execution and the gulf of evaluation for a "show fewer posts like this" control.
7. **(U4)** Distinguish transparency, scrutability, and explainability with one example each from class.
8. **(U4)** What is a flip point? Write the equation for the pair `(i, j)` under a linear score.
9. **(U1, U4)** Why is a control that changes no visible ranking an ethical problem and not only a usability problem?
10. **(U2, U4)** Name one way a personalized feed can infer a protected attribute without being given it, and one reason that matters for an audit.

### Part B · Computation (4 × 10 = 40 points)

Show your work; partial credit for method.

**B1 (position bias, U1–U2).** Five slots with `e_p = 0.8^(p−1)`. Items have relevance `[0.9, 0.6, 0.4, 0.2, 0.1]`.
- (a) Compute expected clicks for the given order.
- (b) Compute expected clicks for the reverse order.
- (c) Which order is better and by how many clicks?
- (d) Explain in one sentence why the 0.9 item at slot 5 is not evidence that it is bad.

**B2 (IPS, U2).** Slot propensities `[0.5, 0.3, 0.15, 0.05]` over 400 impressions. Clicks: slot 1: 40, slot 2: 18, slot 3: 6, slot 4: 2.
- (a) Compute the naive click rate per slot.
- (b) Compute the IPS relevance estimate per slot.
- (c) Which slot's naive rate is most misleading, and in which direction?
- (d) Compute the effective sample size using weights `1/π` and explain what it says about slot 4.

**B3 (matrix factorization, U3).** Observed rating `r = 4`, current prediction `r̂ = 2.5`, `x = [0.6, 0.8]`, `y = [2.0, 1.5]`, `b_u = 0.3`, `b_i = −0.2`, `η = 0.05`, `λ = 0`.
- (a) Compute the error `e = r − r̂`.
- (b) Do one SGD update for `x`, `y`, `b_u`, `b_i`.
- (c) Recompute the prediction. Did it move toward the target?
- (d) With `λ = 0.1`, which parameter changes most in relative terms, and why?

**B4 (sensitivity, U4).** Items `i1 = [1, 0]`, `i2 = [0, 1]`, `i3 = [0.7, 0.7]`, and `w = [t, 1 − t]`.
- (a) Find all pairwise flip points.
- (b) Give the order in each region.
- (c) At `t = 0.4`, compute Jaccard@2 between the ranking at `t = 0.4` and at `t = 0.9`.
- (d) One sentence: does this slider control anything?

### Part C · Essay (20 points, 400–500 words)

**C1.** "A recommendation explanation should tell the person what they can do, not why the model did it."

Take a position. Use at least one concept from Units 1–2 and one from Units 3–4, and answer the strongest counter-case. Your essay is graded on: a precise claim (4), use of course concepts with their definitions (6), evidence or example (5), engagement with the counter-case (3), and the limit of your own argument (2).

### Midterm grading notes

- A correct computation with no interpretation is worth 70%. The interpretation is the point.
- In B2(d), accept any ESS computation that shows the collapse and explains the variance consequence.
- In Part C, a strong essay names *which* explanation type it is defending (counterfactual, feature, example, conversational) and why.

---

## Final (after Unit 8) · 3 hours · 100 points

Open notes. The final is comprehensive, weighted toward Units 5–8.

### Part A · Short answers (8 × 3 = 24 points)

1. **(U5)** Decompose "user satisfaction" into construct, proxy, operationalization, and one measurement error.
2. **(U5)** State Goodhart's law and give a mechanism by which it operates in a feed.
3. **(U5)** Two groups, base rates 15% and 45%. Why can both be calibrated and still have different FPRs at the same threshold policy?
4. **(U6)** Write the Bellman equation and define each symbol.
5. **(U6)** Why is slate-level IPS high-variance? Give the propensity expression.
6. **(U7)** Define amplification ratio. What must be true of the sum over categories?
7. **(U8)** Distinguish persuasion, coercion, and manipulation with one example each.
8. **(U8)** Name two governance instruments for recommender opacity and one gap in each.

### Part B · Computation (4 × 12 = 48 points)

**B5 (power, U5).** Baseline CTR 4%, MDE 0.3 percentage points, `α = 0.05`, power 80%.
- (a) Compute `n` per arm.
- (b) With 120,000 per arm, what is the power for the same MDE?
- (c) Name two ways to raise power without more traffic.

**B6 (OPE, U5–U6).** Logged events: `(a, π0 = 0.5, r = 2)`, `(b, 0.5, 1)`, `(a, 0.25, 1)`, `(a, 0.25, 0)`. Target policy always chooses `a`.
- (a) Compute IPS.
- (b) Compute SNIPS.
- (c) Compute ESS.
- (d) Which would you report, and what would you warn about?

**B7 (bandit, U6).** Three arms with means `[0.4, 0.75, 5/9]`, counts `[40, 4, 9]`, `t = 53`.
- (a) Compute the UCB1 indices.
- (b) Which arm is chosen?
- (c) For Beta–Bernoulli posteriors `Beta(16, 24)`, `Beta(3, 1)`, `Beta(5, 4)`, compute means and variances. Which arm would a Thompson sample most plausibly pick, and how does the sampling step differ from UCB's optimism bonus even when both pick the same arm?
- (d) State one ethical constraint you would put on exploration in a personal feed.

**B8 (amplification, U7).** Pool shares `[0.6, 0.25, 0.1, 0.05]`; exposure shares `[0.3, 0.3, 0.25, 0.15]`.
- (a) Compute `A(c)` for each category.
- (b) Which is amplified most, and which is suppressed most?
- (c) Compute effective items for the exposure distribution.
- (d) One sentence: what does the amplification ratio not tell you?

### Part C · Long essay (28 points, 700–900 words)

Choose one.

**C1.** "A feed cannot be both an attention business and a capability. Pick one."

Argue with a theory of value, one technical mechanism from the course, and one governance mechanism. State red lines, answer the strongest counter-case, and say what evidence would change your mind.

**C2.** Design a welfare metric for a personal feed. Define the construct, the measurement (behavioral and survey), the ethical constraints, the distributional analysis, and the study that would falsify your design. Anticipate the ways the metric will be gamed.

**C3.** Two audits disagree about a platform's amplification. Write the method section that would reconcile them: what each measured, what each could not, and the experiment that would settle it.

### Final grading notes

- B6: accept either convention for SNIPS rounding; the interpretation must mention overlap and variance.
- B7(c): full credit requires distinguishing posterior uncertainty from optimism and naming the sampling step.
- Part C: the strongest essays contain one sentence that a skeptic would have to concede. The weakest contain a preference and an adjective.
- Caps: a factual error in a load-bearing definition (e.g., swapped FPR/FNR) caps that sub-question at half. An essay that never states a limit cannot exceed 80%.

---

## Academic integrity

Exams are open-note and individual. You may bring any course material and your own notes. You may not communicate with another person about the exam during its window, and you may not use a generative model to write your answers. Using course material in your own words, with citation, is expected.

## Accessibility

Extra time, a separate room, or an alternative format is available on request, no documentation needed for in-class accommodations. Ask the instructor before the exam.
