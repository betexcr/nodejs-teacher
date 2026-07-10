# OpenAPI Route Meta

**Difficulty:** medium  
**Topics:** openapi, express

## Learning goals

- Attach OpenAPI metadata to routes
- Generate a minimal spec object

## Challenge

Implement `defineRoute(meta)` returning `{ meta, handler }` and `buildOpenApiSpec(routes)` that outputs OpenAPI 3 paths from route metadata.

## Requirements

1. Paths keyed by meta.method + meta.path
2. Include operationId and summary
3. Skip routes without meta

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/09-openapi-spec/`. Reference write-ups in this repo live under `challenges/medium/09-openapi-spec/` (not loaded by the app).

```python
export type RouteMeta = { method: 'get' | 'post'; path: string; operationId: string; summary: string };

export type Route = { meta?: RouteMeta; handler: () => void };

export function defineRoute(meta: RouteMeta, handler: () => void): Route {
  throw new Error('Not implemented');
}

export function buildOpenApiSpec(routes: Route[]): Record<string, unknown> {
  throw new Error('Not implemented');
}
```

## Hints

1. OpenAPI paths object nests by path then method
2. Lowercase HTTP verbs in spec

## Acceptance criteria

- [ ] **Spec includes defined routes**
  Check that: Spec includes defined routes

- [ ] **operationId present**
  Check that: operationId present

- [ ] **Unknown routes ignored**
  Check that: Unknown routes ignored

## Resources

- [express – docs](https://expressjs.com/)
