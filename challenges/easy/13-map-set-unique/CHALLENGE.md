# Unique by Key

**Difficulty:** easy  
**Topics:** collections, map

## Learning goals

- Dedupe with Map
- Preserve last-write wins

## Challenge

Implement `uniqueBy<T>(items: T[], keyFn: (t: T) => string): T[]` keeping the last item per key.

## Requirements

1. Last duplicate wins
2. Stable among unique keys
3. Empty → []

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/13-map-set-unique/`. Reference write-ups in this repo live under `challenges/easy/13-map-set-unique/` (not loaded by the app).

```python
export function uniqueBy<T>(items: T[], keyFn: (t: T) => string): T[] {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. new Map
2. map.set(key, item)
3. Array.from(map.values())

## Acceptance criteria

- [ ] **Dedupes by key**
  Check that: Dedupes by key

- [ ] **Last wins**
  Check that: Last wins

- [ ] **Empty ok**
  Check that: Empty ok

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
