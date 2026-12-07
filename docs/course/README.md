# Algorithms of Attention · course source

> The written course, one file per role. Markdown here is the source of truth; the site under `site/course/` is generated from it.

## What this course is

A 16-week studio-seminar on personal recommendation systems: the engineering, HCI, and ethics of feeds that decide what a person sees. It starts from fundamentals, derives the core models, and keeps every claim attached to its evidence and its limit.

## The files

| File | Role | Read it when |
|---|---|---|
| `syllabus.md` | The contract: schedule, outcomes, assessment, policies | Before anything else |
| `voice.md` | How the course writes and teaches | Before writing or revising a page |
| `foundations.md` | Math and methods reference with worked examples | When a unit uses a tool you have not seen |
| `units/01–08` | The eight units: lecture, formal core, cases, studio, problem set, rubric | Week by week |
| `readings.md` | Annotated, verified reading list | When assigning or buying books |
| `case-studies.md` | Ten real systems, read with one method | When preparing a case discussion |
| `projects.md` | The eight studios and the final project | At the start of a studio |
| `exams.md` | Midterm and final, with grading notes | Before the midterm |
| `instructors.md` | Teaching notes, pacing, misconceptions, variants | If you are teaching it |
| `materials.md` | Studio worksheet prompts, one per studio | At the start of a studio |
| `data/` | The sample catalog (20 items) and interaction log (50 events) | When a studio or project needs data |
| `glossary.md` | Every term, defined once | Anytime |
| `solutions.md` | Worked solutions for all eight problem sets | After attempting a set |
| `eval/scorecard.md` | The quality record: criteria, scores, revisions | When revising the course |

## The three layers

Every page keeps these separate, and so should you:

1. **Durable principles** (no date): position bias exists, attention is bounded, a metric is a proxy.
2. **Dated claims** (as of 2026): a product's current feature, a regulation's current text, a study's finding.
3. **Open questions** (no answer yet): the causal size of long-run harms, the best welfare metric, what a feed should optimize.

A claim without a layer is a claim without an owner. Mark it.

## Building the site

From the repo root:

```sh
node scripts/build-course.mjs     # render docs/course/*.md into site/course/
node scripts/verify-curriculum.mjs # check links, structure, and required sections
```

The builder has no dependencies and never touches the hand-written home, lab, or flow pages. Generated pages carry a comment saying so; do not edit them by hand.

## Adding or changing content

1. Edit the markdown in `docs/course/`.
2. Run the verifier; fix what it names.
3. Rebuild the site.
4. Append a dated entry to `JOURNAL.md` for any change that ships.
5. Commit with a three-word conventional message, e.g. `docs(course): deepen unit four`.

## A note on the benchmark

The course aims at the standard of the best university courses. It makes no affiliation claim with any institution, and the names in the syllabus appear only as a description of ambition.
