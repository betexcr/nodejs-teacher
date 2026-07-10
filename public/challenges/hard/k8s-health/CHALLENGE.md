# K8s Health Probes

**Difficulty:** hard  
**Topics:** kubernetes

## Learning goals

- Separate liveness and readiness
- Readiness checks dependencies

## Challenge

Implement `createHealthHandlers(deps)` returning `{ livez, readyz }` Express handlers: livez always 200; readyz 503 if any dep unhealthy.

## Requirements

1. livez lightweight
2. readyz checks deps
3. JSON body

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/hard/k8s-health/`. Reference write-ups in this repo live under `challenges/hard/k8s-health/` (not loaded by the app).

```python
import type { Request, Response } from 'express';

export type HealthDeps = { checkDb: () => Promise<boolean>; checkRedis: () => Promise<boolean> };

export function createHealthHandlers(deps: HealthDeps) {
  return {
    livez: (_req: Request, res: Response) => {
      throw new Error('Not implemented');
    },
    readyz: async (_req: Request, res: Response) => {
      throw new Error('Not implemented');
    },
  };
}
```

## Hints

1. livez: res.json({ status: "ok" })
2. await both checks

## Acceptance criteria

- [ ] **livez 200**
  Check that: livez 200

- [ ] **readyz 503 when db down**
  Check that: readyz 503 when db down

- [ ] **readyz 200 when healthy**
  Check that: readyz 200 when healthy

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
