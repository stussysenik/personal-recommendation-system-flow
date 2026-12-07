# Flow

An open-source, node-based personal recommendation system builder, plus a full course on the engineering, HCI, and ethics of personal recommendation systems.

**Live:** https://personal-recommendation-system-flow.vercel.app

## What is in here

| Path | Role |
|---|---|
| `site/` | The product website: landing, course, lab, builder |
| `site/index.html` | Idea and entry points |
| `site/course/` | *Algorithms of Attention* — the course site: eight units, readings, cases, exams, glossary |
| `site/lab/` | Attention Lab — an editorial feed you can rewire |
| `site/flow/` | Builder — draggable nodes, inspector, sample run |
| `docs/course/` | Source markdown for the course, plus its eval record |
| `scripts/` | Zero-dependency Node tools: build the course pages, verify the curriculum |
| `docs/mocks/` | Design mocks kept as the record of the working method |
| `JOURNAL.md` | Decision log |

## Run locally

```sh
cd site
python3 -m http.server 4173
# open http://localhost:4173
```

The site is static. No runtime dependencies. Images load from Unsplash and need network access; the logic runs in the page.

Course pages are generated from `docs/course/`:

```sh
node scripts/build-course.mjs      # render course markdown into site/course/
node scripts/verify-curriculum.mjs # structure, links, glossary, drafting artifacts
```

## Deploy

```sh
cd site
vercel deploy --prod
```

`vercel.json` is not required: `site/` is served as static output.

## The idea

A feed is an interface before it is an algorithm. Flow treats recommendation as a design surface: six node primitives (Source, Signal, Score, Filter, Rank, Output), an inspector with honest values, and a run trace that states what happened. The course extends the same premise into an eight-unit studio-seminar; the lab makes the trade-offs felt.

## License

MIT. See `LICENSE`.
