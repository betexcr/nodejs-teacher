# Solution: API Test with Supertest

## Approach

supertest binds to app directly.

## Key concepts

- **supertest**: HTTP assertions without real network.
- **Vitest**: Fast Vite-native test runner.

## Code highlights

- `return { status: res.status, body: res.body };` — **return** — Returns the computed result to the caller. supertest wraps app; return status/body for assertions.

## Solution code

```python
// vitest: import { describe, it, expect } from 'vitest';
import type { Express } from 'express';
import request from 'supertest';

export async function testAppHealth(app: Express): Promise<{ status: number; body: { ok: boolean } }> {
  const res = await request(app).get('/health');
  return { status: res.status, body: res.body };
}
```

## Walkthrough

supertest wraps app; return status/body for assertions.

## Common mistakes

- Binding random port
- Not closing server

## Stretch goals

- Playwright hits real URL
- MSW for fetch
