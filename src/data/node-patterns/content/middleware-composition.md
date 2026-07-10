# Middleware Composition

## What it is

Middleware functions run in registration order: logging → security headers → body parser → auth → routes → error handler.

## Express example

```typescript
import express from 'express';
import helmet from 'helmet';
import { requestId } from './request-id.js';

const app = express();
app.use(requestId);
app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use('/api', apiRouter);
app.use(errorMiddleware);
```

## Fastify hooks

Fastify uses hooks (`onRequest`, `preHandler`) with encapsulation per plugin — prefer plugins for reusable stacks.

## Tips

- Keep middleware pure and fast
- Attach per-request logger with correlation id
- Error middleware must have 4 parameters in Express
