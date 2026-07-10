---
name: edit-challenge-content
description: Edit Node.js challenge source data in scripts/challenges/*.mjs, then regenerate.
---

# Edit NodeTeacher challenges

1. Edit source in `scripts/challenges/{easy,medium,hard,very-hard}.mjs` using `challenge({...})` from `helpers.mjs`.
2. Optionally update `acceptance.mjs`, `resources.mjs`, `solution-highlights.mjs`.
3. Run `npm run generate` (PowerShell: `cd c:\Code\nodejs-teacher; npm run generate`).
4. Do **not** hand-edit generated `challenges/**` or `public/challenges/**` as the long-term source of truth.

Solutions should be **Node.js 20+ / TypeScript** reference code.
