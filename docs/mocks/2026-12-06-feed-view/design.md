# Feed view mock

## 1. Idea
- Speak from the feed, not the graph.
- The user sees real recommended items and changes the algorithm rules.
- The feed reorders live when rules change.

## 2. User sees
- Feed cards: rank, title, source, type, topic, score, "Why for you".
- Algorithm controls: scenario presets, signal weights, category weights, filters, feed size.
- Impact text: what moved up, what entered, what was hidden.
- Hidden items shown faintly with reason.

## 3. UI/UX and accessibility
- Live updates on input (`aria-live` impact/status).
- Keyboard-focusable cards and controls, visible focus outline.
- Neutral tool voice, dense layout, monochrome with green only for positive movement/live state.
- Scenarios give pick-up-and-play starting points.
