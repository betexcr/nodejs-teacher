# Fastify Plugin

**Difficulty:** medium  
**Topics:** fastify, plugins

## Learning goals

- Implement Fastify plugin with encapsulation
- Keep the core pattern clear and testable

## Challenge

Build a focused Fastify plugin with encapsulation for Node.js interviews. Prefer a small, readable module over a full app scaffold.

## Requirements

1. TypeScript or modern ESM
2. Clear exports for the core API
3. Handle the happy path and one failure mode

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/02-fastify-plugin/`. Reference write-ups in this repo live under `challenges/medium/02-fastify-plugin/` (not loaded by the app).

```python
import type { FastifyPluginAsync } from 'fastify';

export const healthPlugin: FastifyPluginAsync = async (app) => {
  // TODO: GET /health -> { ok: true }
};
```

## Hints

1. Keep modules small
2. Prefer dependency injection for testability
3. Document assumptions in comments

## Acceptance criteria

- [ ] **Core Fastify plugin with encapsulation works**
  Check that: Core Fastify plugin with encapsulation works

- [ ] **Failure path is explicit**
  Check that: Failure path is explicit

- [ ] **Exports are usable from tests**
  Check that: Exports are usable from tests

## Resources

- [fastify – docs](https://fastify.dev/docs/latest/)
