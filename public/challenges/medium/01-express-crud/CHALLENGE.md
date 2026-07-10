# Express CRUD Router

**Difficulty:** medium  
**Topics:** express, rest

## Learning goals

- Implement Express CRUD router
- Keep the core pattern clear and testable

## Challenge

Build a focused Express CRUD router for Node.js interviews. Prefer a small, readable module over a full app scaffold.

## Requirements

1. TypeScript or modern ESM
2. Clear exports for the core API
3. Handle the happy path and one failure mode

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/01-express-crud/`. Reference write-ups in this repo live under `challenges/medium/01-express-crud/` (not loaded by the app).

```python
import { Router } from 'express';

export type Item = { id: string; name: string };

export function createItemsRouter(store: Map<string, Item>) {
  const router = Router();
  // TODO: GET / POST / GET /:id PUT /:id DELETE /:id
  return router;
}
```

## Hints

1. Keep modules small
2. Prefer dependency injection for testability
3. Document assumptions in comments

## Acceptance criteria

- [ ] **Core Express CRUD router works**
  Check that: Core Express CRUD router works

- [ ] **Failure path is explicit**
  Check that: Failure path is explicit

- [ ] **Exports are usable from tests**
  Check that: Exports are usable from tests

## Resources

- [express – docs](https://expressjs.com/)
