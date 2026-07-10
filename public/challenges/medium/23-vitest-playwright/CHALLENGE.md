# API Test with Supertest

**Difficulty:** medium  
**Topics:** vitest, testing

## Learning goals

- Test Express app without listening
- Assert status and JSON

## Challenge

Export `testAppHealth(app)` async function using supertest pattern: `GET /health` expects 200 and `{ ok: true }`. Document vitest import in comment.

## Requirements

1. Uses inject/supertest style
2. Asserts status 200
3. Asserts body.ok

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/23-vitest-playwright/`. Reference write-ups in this repo live under `challenges/medium/23-vitest-playwright/` (not loaded by the app).

```python
import type { Express } from 'express';

export async function testAppHealth(app: Express): Promise<{ status: number; body: { ok: boolean } }> {
  throw new Error('Not implemented');
}
```

## Hints

1. import request from supertest
2. await request(app).get("/health")

## Acceptance criteria

- [ ] **Returns status and body**
  Check that: Returns status and body

- [ ] **Works with Express app**
  Check that: Works with Express app

- [ ] **No open port needed**
  Check that: No open port needed

## Resources

- [vitest – docs](https://vitest.dev/guide/)
