# JWT Auth Middleware

**Difficulty:** medium  
**Topics:** auth, jwt

## Learning goals

- Implement Express JWT middleware
- Keep the core pattern clear and testable

## Challenge

Build a focused Express JWT middleware for Node.js interviews. Prefer a small, readable module over a full app scaffold.

## Requirements

1. TypeScript or modern ESM
2. Clear exports for the core API
3. Handle the happy path and one failure mode

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/07-jwt-middleware/`. Reference write-ups in this repo live under `challenges/medium/07-jwt-middleware/` (not loaded by the app).

```python
import type { Request, Response, NextFunction } from 'express';

export function requireAuth(verify: (token: string) => { sub: string }) {
  return (req: Request, res: Response, next: NextFunction) => {
    // TODO Authorization: Bearer <token>
    next();
  };
}
```

## Hints

1. Keep modules small
2. Prefer dependency injection for testability
3. Document assumptions in comments

## Acceptance criteria

- [ ] **Core Express JWT middleware works**
  Check that: Core Express JWT middleware works

- [ ] **Failure path is explicit**
  Check that: Failure path is explicit

- [ ] **Exports are usable from tests**
  Check that: Exports are usable from tests

## Resources

- [jwt – docs](https://jwt.io/introduction)
