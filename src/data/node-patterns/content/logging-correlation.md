# Logging & Correlation

## Structured logging

Use **Pino** or **Winston** JSON logs in production — searchable fields, not printf debugging.

```typescript
import pino from 'pino';
import { randomUUID } from 'node:crypto';

export function withRequestId(req, _res, next) {
  req.id = req.headers['x-request-id'] ?? randomUUID();
  req.log = logger.child({ requestId: req.id });
  next();
}
```

## AsyncLocalStorage

Propagate request id through async calls without passing `req` everywhere.

## Practices

- Log levels: error/warn/info/debug
- Redact passwords and tokens
- Ship logs to centralized stack (CloudWatch, Datadog)
