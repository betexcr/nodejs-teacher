# Refresh Token Rotation

**Difficulty:** medium  
**Topics:** auth

## Learning goals

- Implement refresh token store rotation
- Keep the core pattern clear and testable

## Challenge

Build a focused refresh token store rotation for Node.js interviews. Prefer a small, readable module over a full app scaffold.

## Requirements

1. TypeScript or modern ESM
2. Clear exports for the core API
3. Handle the happy path and one failure mode

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/08-refresh-tokens/`. Reference write-ups in this repo live under `challenges/medium/08-refresh-tokens/` (not loaded by the app).

```python
export type TokenStore = {
  get: (refresh: string) => Promise<string | null>;
  set: (refresh: string, userId: string) => Promise<void>;
  del: (refresh: string) => Promise<void>;
};

export async function rotateRefresh(
  store: TokenStore,
  oldToken: string,
  issue: (userId: string) => string,
): Promise<string> {
  throw new Error('Not implemented');
}
```

## Hints

1. Keep modules small
2. Prefer dependency injection for testability
3. Document assumptions in comments

## Acceptance criteria

- [ ] **Core refresh token store rotation works**
  Check that: Core refresh token store rotation works

- [ ] **Failure path is explicit**
  Check that: Failure path is explicit

- [ ] **Exports are usable from tests**
  Check that: Exports are usable from tests

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
