# Solution: ESM Utilities

## Approach

Simple named ESM exports.

## Key concepts

- **ESM**: import/export is the Node standard with "type": "module".
- **Named exports**: Prefer named exports for tree-shaking and clarity.

## Code highlights

- `return add(a, mul(a, b));` — **return** — Returns the computed result to the caller. Export small functions; compose compute.
- `return a + b;` — **return** — Returns the computed result to the caller. Export small functions; compose compute.
- `return a * b;` — **return** — Returns the computed result to the caller. Export small functions; compose compute.

## Solution code

```python
export function add(a: number, b: number): number {
  return a + b;
}
export function mul(a: number, b: number): number {
  return a * b;
}
export function compute(a: number, b: number): number {
  return add(a, mul(a, b));
}
```

## Walkthrough

Export small functions; compose compute.

## Common mistakes

- Mixing require and import without createRequire

## Stretch goals


