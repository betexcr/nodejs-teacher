# Mongoose Model Shape

**Difficulty:** medium  
**Topics:** mongodb, mongoose

## Learning goals

- Implement Mongoose-like schema validation
- Keep the core pattern clear and testable

## Challenge

Build a focused Mongoose-like schema validation for Node.js interviews. Prefer a small, readable module over a full app scaffold.

## Requirements

1. TypeScript or modern ESM
2. Clear exports for the core API
3. Handle the happy path and one failure mode

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/05-mongoose-model/`. Reference write-ups in this repo live under `challenges/medium/05-mongoose-model/` (not loaded by the app).

```python
export type UserDoc = { email: string; role: 'user' | 'admin' };
export function validateUser(input: unknown): UserDoc {
  throw new Error('Not implemented');
}
```

## Hints

1. Keep modules small
2. Prefer dependency injection for testability
3. Document assumptions in comments

## Acceptance criteria

- [ ] **Core Mongoose-like schema validation works**
  Check that: Core Mongoose-like schema validation works

- [ ] **Failure path is explicit**
  Check that: Failure path is explicit

- [ ] **Exports are usable from tests**
  Check that: Exports are usable from tests

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
