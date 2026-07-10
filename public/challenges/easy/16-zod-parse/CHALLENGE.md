# Schema Parse (Zod-style)

**Difficulty:** easy  
**Topics:** validation, typescript

## Learning goals

- Validate unknown input
- Return typed result

## Challenge

Implement `parseUser(input: unknown): { id: string; age: number }` that validates shape (manual or zod-like). Throw on invalid.

## Requirements

1. id non-empty string
2. age finite number >= 0
3. Throw Error on invalid

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/16-zod-parse/`. Reference write-ups in this repo live under `challenges/easy/16-zod-parse/` (not loaded by the app).

```python
export function parseUser(input: unknown): { id: string; age: number } {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. typeof object checks
2. Array.isArray guard

## Acceptance criteria

- [ ] **Valid user passes**
  Check that: Valid user passes

- [ ] **Missing id throws**
  Check that: Missing id throws

- [ ] **Negative age throws**
  Check that: Negative age throws

## Resources

- [typescript – docs](https://www.typescriptlang.org/docs/)
