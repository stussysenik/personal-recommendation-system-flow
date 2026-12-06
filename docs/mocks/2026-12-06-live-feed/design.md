# Live feed mock

## 1. Idea
- The algorithm is a visible rule chain that shapes a real feed.
- Feed is not a fixed list: it refreshes and loads more from rules.
- "Dynamic programming" in user terms: change rules, see the feed reshape.

## 2. User sees
- Rule chain: Source -> Signal -> Category mix -> Filter -> Feed.
- Refreshable content grid with images, type, category, score, "Why for you".
- Presets for applied scenarios: For you, Learn, Build, Calm.
- Refresh / Load more generate the next batch by current rules.

## 3. UI/UX and accessibility
- Live impact line explains current rules and hidden count.
- Controls are labeled; cards are articles with labels.
- Focus visible, keyboard reachable controls.
- Monochrome UI, green only for live/positive state.
