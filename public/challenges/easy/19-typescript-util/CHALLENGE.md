# Typed Pick Utility

**Difficulty:** easy  
**Topics:** typescript, generics

## Learning goals

- Write a generic pick
- Preserve key types

## Challenge

Implement `pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>`.

## Requirements

1. Only copies listed keys
2. Type-safe return
3. Ignores missing safely

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/19-typescript-util/`. Reference write-ups in this repo live under `challenges/easy/19-typescript-util/` (not loaded by the app).

```python
export function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. Partial build then cast
2. for...of keys

## Acceptance criteria

- [ ] **Picks keys**
  Check that: Picks keys

- [ ] **Types compile**
  Check that: Types compile

- [ ] **Empty keys → {}**
  Check that: Empty keys → {}

## Resources

- [typescript – docs](https://www.typescriptlang.org/docs/)
