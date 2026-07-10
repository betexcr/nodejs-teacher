# Repository & Unit of Work

## What they are

Repository & Unit of Work is a practical Node.js pattern you will see in production APIs and CLIs. Understanding it helps you design systems that stay testable under load.

## When to use

- You need a clear boundary around Repository & Unit of Work concerns
- Multiple modules must collaborate without tight coupling
- Failure modes should be explicit and observable

```ts
// Illustrative sketch — adapt to Express, Fastify, or NestJS
export async function example() {
  // Keep I/O at the edges; keep core logic pure where possible
  return { ok: true as const };
}
```

## Tradeoffs

| Approach | Pros | Cons |
|----------|------|------|
| Ad-hoc code | Fast to write | Hard to test and reuse |
| Repository & Unit of Work pattern | Clear structure | Slightly more boilerplate |

## Guidelines

1. Name the boundary explicitly in modules and folders.
2. Prefer dependency injection for side effects.
3. Log correlation IDs across async hops.
4. Add tests for the failure path, not only the happy path.
