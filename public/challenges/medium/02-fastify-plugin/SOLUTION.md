# Solution: Fastify Plugin

## Approach

Isolate the Fastify plugin with encapsulation behind a clear function or class API, then wire minimal surrounding code.

## Key concepts

- **Fastify**: Core idea behind Fastify plugin with encapsulation.
- **Testability**: Pure-ish boundaries make interview solutions easier to verify.


## Solution code

```python
import type { FastifyPluginAsync } from 'fastify';

export const healthPlugin: FastifyPluginAsync = async (app) => {
  app.get('/health', async () => ({ ok: true }));
};
```

## Walkthrough

The solution centers the Fastify plugin with encapsulation and keeps I/O at the edges.

## Common mistakes

- Overbuilding a full framework app
- Hiding errors silently

## Stretch goals

- Add integration tests
- Extract config via env
