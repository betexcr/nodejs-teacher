---
name: solution-code-tooltips
description: Maintains per-challenge hover tooltips for solution code highlights.
---

# Solution code tooltips

1. Highlights are generated into `SOLUTION.md` under `## Code highlights` via `scripts/challenges/solution-highlights.mjs`.
2. Runtime parsing: `src/lib/solutionHighlights.ts` → `MarkdownView` + `SolutionCodeTerm`.
3. After changing highlight heuristics or challenge solutions, run `npm run generate`.
4. Ensure `CODE_LANGS_WITH_TOOLTIPS` in `MarkdownView.tsx` includes `js` / `ts` / `mjs`.
