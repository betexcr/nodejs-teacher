# Solution: Unique by Key

## Approach

Map keyed by keyFn; values() at end.

## Key concepts

- **Map**: Ordered key-value store; keys can be any value.
- **Set**: Unique values only — use Map when you need the object.

## Code highlights

- `return Array.from(map.values());` — **return** — Returns the computed result to the caller. Overwrite map entries; insertion order preserved for keys.

## Solution code

```python
export function uniqueBy<T>(items: T[], keyFn: (t: T) => string): T[] {
  const map = new Map<string, T>();
  for (const item of items) map.set(keyFn(item), item);
  return Array.from(map.values());
}
```

## Walkthrough

Overwrite map entries; insertion order preserved for keys.

## Common mistakes

- Using object keys that coerce to strings unexpectedly

## Stretch goals


