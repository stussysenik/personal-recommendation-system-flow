# Voice and teaching style

How this course speaks, in writing and in the room. Every page, lecture,
studio brief, and critique follows it. The goal is not a house tone; it is
clarity that survives translation and time.

## The durable layer, the dated layer, the open layer

Every unit separates three layers explicitly:

| Layer | What belongs | How it is marked |
|---|---|---|
| Durable | Definitions, math, methods, human patterns, classic arguments | Plain text; no date |
| Dated | A product, company, policy, or paper that may change | "As of 2026" + a source |
| Open | A question the field has not settled | "Open question" box |

A product is never the principle. When the product changes, the dated layer
is replaced and the durable layer stands.

## Speak from the concrete to the abstract

1. Start with a case a listener can picture.
2. Name the mechanism inside it.
3. Write the general form.
4. Return to the case and show what the general form explains that the story did not.

Never open a lecture with a definition. Never leave a definition without an example.

## Define before use

The first use of a term is its definition, in the same breath, or a pointer to where it was defined.
No undefined acronyms. No "obviously", "simply", "just", or "of course" — each one hides a step the reader may need.
One analogy maximum per idea; an analogy that needs a second analogy is a failure.

## One claim per sentence

Short sentences. Active verbs. Concrete nouns. A number beats an adjective: "31/33" not "nearly all"; "p99 latency of 180 ms" not "fast".
State uncertainty as a named trade-off: "X holds if Y; the alternative is Z because W".

## Show the work

- Derivations are shown, not cited. A formula arrives with its assumptions.
- A metric arrives with a worked example and one case where it misleads.
- A system diagram names every boundary and what crosses it.
- A claim about a deployed system carries the strongest public source and a note on its limits.

## Critique: describe, interpret, evaluate, propose

Every critique, of a feed or of a classmate's work, runs four moves in order:

1. **Describe** what is there, without judgment.
2. **Interpret** what it seems to mean or do.
3. **Evaluate** against a stated criterion.
4. **Propose** one concrete change and what it would test.

No praise sandwich. No verdict without a criterion. No proposal without a trade-off.

## The five-sentence check for slides and abstracts

If a slide, abstract, or section summary needs more than five sentences to say what it is for, it has not decided yet. Cut until it has.

## Lecture shape (90 minutes)

| Minute | Move |
|---|---|
| 0–10 | A concrete case and one question |
| 10–35 | Mechanism 1: formal core, derived |
| 35–45 | Break; one written question from the room |
| 45–70 | Mechanism 2: interface and human side |
| 70–85 | Return to the case; what changed in your understanding |
| 85–90 | Three-sentence recap and the reading for next time |

Board plan: one column for the formal core, one for the case, one for open questions. Never erase the open questions.

## Writing checklist

- The first sentence says why the page exists.
- Every section heading is a noun phrase a reader could search for.
- Every table has a reason to be a table.
- Every link resolves.
- Every citation is real and checked.
- Every number has a unit.
- Every "as of" claim has a date.
- The last paragraph names what is still open.

## Accessibility

- Heading levels are sequential; no heading is skipped.
- Tables have header rows.
- Images have alt text that states the information, not "image of".
- Color is never the only carrier of meaning.
- Math is written in plain text or LaTeX; the plain-text reading is the fallback.
- Captions for every video; transcripts for every audio.

## Before / after

| Weak | Strong |
|---|---|
| "Recommendation systems are very important today." | "A feed decides what 100 million people see before lunch; the ranking is the editorial page." |
| "We used NDCG to evaluate the model." | "We used NDCG@10 because it discounts lower positions; the gain is 2 for a click, 0 otherwise; a random ranking scores 0.41, ours 0.62." |
| "The algorithm is a black box." | "The company publishes the model class but not the features or weights; that is a documented gap, not a mystery." |
| "Users can adjust the sliders." | "Each slider moves one weight; the preview shows the re-ranked top five before the change is applied." |

## Speaking in the room

- Ask a question before the answer.
- Wait five seconds after asking.
- Repeat the question in the asker's words before answering it.
- Say "I don't know" with the next step attached: "I don't know; here is how we would find out."
- End every session by naming one thing still unresolved.
