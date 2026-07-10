# Pino Request ID Middleware

**Difficulty:** medium  
**Topics:** logging, express

## Learning goals

- Assign correlation id per request
- Child logger on req

## Challenge

Implement Express middleware `requestId(logger)` that reads `x-request-id` or generates UUID, sets `req.requestId`, and attaches `req.log` child logger.

## Requirements

1. Header respected when present
2. req.log is child with requestId
3. Calls next()

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/19-pino-request-id/`. Reference write-ups in this repo live under `challenges/medium/19-pino-request-id/` (not loaded by the app).

```python
import type { Request, Response, NextFunction } from 'express';

export type Logger = { child: (bindings: Record<string, string>) => Logger; info: (msg: string) => void };

export function requestId(logger: Logger) {
  return (req: Request & { requestId?: string; log?: Logger }, _res: Response, next: NextFunction) => {
    throw new Error('Not implemented');
  };
}
```

## Hints

1. req.headers["x-request-id"]
2. crypto.randomUUID()
3. logger.child({ requestId })

## Acceptance criteria

- [ ] **Sets requestId**
  Check that: Sets requestId

- [ ] **Child logger attached**
  Check that: Child logger attached

- [ ] **next called**
  Check that: next called

## Resources

- [express – docs](https://expressjs.com/)
