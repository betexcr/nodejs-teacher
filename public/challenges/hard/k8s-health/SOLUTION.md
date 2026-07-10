# Solution: K8s Health Probes

## Approach

Liveness process-only; readiness dependency checks.

## Key concepts

- **Liveness**: Restart pod if process deadlocked.
- **Readiness**: Remove from service when deps down.

## Code highlights

- `return {` — **return** — Returns the computed result to the caller. livez always ok; readyz ANDs dependency checks.

## Solution code

```python
import type { Request, Response } from 'express';

export type HealthDeps = { checkDb: () => Promise<boolean>; checkRedis: () => Promise<boolean> };

export function createHealthHandlers(deps: HealthDeps) {
  return {
    livez: (_req: Request, res: Response) => {
      res.status(200).json({ status: 'ok' });
    },
    readyz: async (_req: Request, res: Response) => {
      const ok = (await deps.checkDb()) && (await deps.checkRedis());
      res.status(ok ? 200 : 503).json({ status: ok ? 'ready' : 'not_ready' });
    },
  };
}
```

## Walkthrough

livez always ok; readyz ANDs dependency checks.

## Common mistakes

- Heavy work in livez
- Same endpoint for both probes

## Stretch goals

- Startup probe
- Graceful shutdown hook
