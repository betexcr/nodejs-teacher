# Solution: OpenAPI Route Meta

## Approach

Wrap handlers with meta; reduce routes into openapi.paths.

## Key concepts

- **OpenAPI**: Machine-readable API contract for docs and clients.
- **operationId**: Stable identifier for codegen and tests.

## Code highlights

- `return { openapi: '3.0.3', info: { title: 'API', version: '1.0.0' }, paths };` — **return** — Returns the computed result to the caller. defineRoute pairs meta with handler; buildOpenApiSpec folds into paths.
- `return { meta, handler };` — **return** — Returns the computed result to the caller. defineRoute pairs meta with handler; buildOpenApiSpec folds into paths.

## Solution code

```python
export type RouteMeta = { method: 'get' | 'post'; path: string; operationId: string; summary: string };
export type Route = { meta?: RouteMeta; handler: () => void };

export function defineRoute(meta: RouteMeta, handler: () => void): Route {
  return { meta, handler };
}

export function buildOpenApiSpec(routes: Route[]): Record<string, unknown> {
  const paths: Record<string, Record<string, unknown>> = {};
  for (const route of routes) {
    if (!route.meta) continue;
    const { method, path, operationId, summary } = route.meta;
    paths[path] ??= {};
    paths[path][method] = { operationId, summary, responses: { 200: { description: 'OK' } } };
  }
  return { openapi: '3.0.3', info: { title: 'API', version: '1.0.0' }, paths };
}
```

## Walkthrough

defineRoute pairs meta with handler; buildOpenApiSpec folds into paths.

## Common mistakes

- Uppercase HTTP methods in spec
- Forgetting default responses

## Stretch goals

- Add requestBody schemas
- Export JSON file
