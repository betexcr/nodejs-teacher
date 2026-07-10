# ESM Utilities

**Difficulty:** easy  
**Topics:** modules, esm

## Learning goals

- Export named functions
- Compose imports

## Challenge

Implement `math.ts` exports `add` and `mul`, and `compute(a,b) = add(a, mul(a,b))` in the same module style.

## Requirements

1. Named exports
2. compute uses add and mul
3. No default export required

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/17-esm-module/`. Reference write-ups in this repo live under `challenges/easy/17-esm-module/` (not loaded by the app).

```python
export function add(a: number, b: number): number {
  throw new Error('Not implemented');
}
export function mul(a: number, b: number): number {
  throw new Error('Not implemented');
}
export function compute(a: number, b: number): number {
  throw new Error('Not implemented');
}
```

## Hints

1. return a + b
2. compute = add(a, mul(a,b))

## Acceptance criteria

- [ ] **add works**
  Check that: add works

- [ ] **mul works**
  Check that: mul works

- [ ] **compute(2,3) === 8**
  Check that: compute(2,3) === 8

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
