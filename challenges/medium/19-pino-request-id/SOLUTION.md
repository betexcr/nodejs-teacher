# Solution: Pino Request ID Middleware

## Approach

Read or generate id; bind child logger.

## Key concepts

- **Correlation ID**: Ties logs across services.
- **Structured logging**: JSON fields instead of printf.


## Solution code

```python
import { randomUUID } from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';

export type Logger = { child: (bindings: Record<string, string>) => Logger; info: (msg: string) => void };

export function requestId(logger: Logger) {
  return (req: Request & { requestId?: string; log?: Logger }, _res: Response, next: NextFunction) => {
    const header = req.headers['x-request-id'];
    const id = typeof header === 'string' && header ? header : randomUUID();
    req.requestId = id;
    req.log = logger.child({ requestId: id });
    next();
  };
}
```

## Walkthrough

Prefer header; fallback UUID; child logger.

## Common mistakes

- Logging without request scope
- Reusing ids across requests

## Stretch goals

- Propagate to outgoing fetch
- OpenTelemetry span link
