# tsup Library Build

**Difficulty:** medium  
**Topics:** tooling

## Learning goals

- Export dual ESM/CJS notes
- Declare package exports map

## Challenge

Export `packageExports` object for `package.json` with `"."` importing `./dist/index.mjs` (import) and `./dist/index.cjs` (require), plus `types` pointing to `./dist/index.d.ts`.

## Requirements

1. import and require conditions
2. types field
3. Single entry "."

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/22-tsup-library/`. Reference write-ups in this repo live under `challenges/medium/22-tsup-library/` (not loaded by the app).

```python
export const packageExports = {
  // TODO
};
```

## Hints

1. exports["."].import
2. exports["."].require

## Acceptance criteria

- [ ] **import path set**
  Check that: import path set

- [ ] **require path set**
  Check that: require path set

- [ ] **types defined**
  Check that: types defined

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
