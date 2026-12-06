# Flow mock

## 1. Idea
- Flow is a node editor for personal recommendation algorithms.
- Users build a feed by connecting blocks instead of accepting a black-box algorithm.
- Each block has a clear job: bring items in, score them, filter them, rank them, show them.
- The same graph is both the explanation and the executable logic.

## 2. User sees
- Top bar: workspace name, data status, view mode (`Your flow` / `No algorithm`), Reset, Run.
- Left panel: node palette and "Your signals" (likes, saves, seen).
- Center canvas: draggable nodes connected by edges.
- Right panel: inspector for the selected node values.
- Bottom panel: feed results (real items with type/source/topic/score) and "Why this order" trace.
- Impact line: how many items moved up, what was hidden.

## 3. UI/UX and accessibility
- Neutral tool voice: nouns, values, short commands.
- Dense layout: 11/12px UI text, 24px controls, 1px borders, small radii.
- Monochrome surface; green only marks live/run state.
- Every node has a visible label, type, and key values.
- Keyboard: nodes and controls are focusable; visible focus outline.
- Semantics: labels, table headers, tab roles, live status text.
- Feedback: Run/view change updates order, score, impact line, and trace.
- Pick-up-and-play: sample graph preloaded; compare shows algorithm influence directly.
