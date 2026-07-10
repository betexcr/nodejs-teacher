# Plugin Architecture

## What it is

Plugins bundle routes, decorators, and config. Fastify plugins are encapsulated by default; `fastify-plugin` breaks encapsulation when needed. Nest modules declare imports/providers/controllers.

## Fastify plugin

```typescript
import fp from 'fastify-plugin';

export default fp(async (app) => {
  app.decorate('db', createDb());
  app.register(routes, { prefix: '/users' });
});
```

## When to use

- Feature boundaries (billing, auth, analytics)
- Testable units you can `inject` in isolation

## Tradeoffs

- Deep plugin trees can hide registration order bugs — document boot sequence
