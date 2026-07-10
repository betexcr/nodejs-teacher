# Prisma Query Helpers

**Difficulty:** medium  
**Topics:** prisma, sql

## Learning goals

- Implement Prisma-style repository helpers
- Keep the core pattern clear and testable

## Challenge

Build a focused Prisma-style repository helpers for Node.js interviews. Prefer a small, readable module over a full app scaffold.

## Requirements

1. TypeScript or modern ESM
2. Clear exports for the core API
3. Handle the happy path and one failure mode

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/04-prisma-queries/`. Reference write-ups in this repo live under `challenges/medium/04-prisma-queries/` (not loaded by the app).

```python
export type User = { id: string; email: string; deletedAt: Date | null };
export type PrismaLike = {
  user: {
    findMany: (args?: object) => Promise<User[]>;
    findUnique: (args: object) => Promise<User | null>;
  };
};

export async function listActiveUsers(db: PrismaLike): Promise<User[]> {
  throw new Error('Not implemented');
}
```

## Hints

1. Keep modules small
2. Prefer dependency injection for testability
3. Document assumptions in comments

## Acceptance criteria

- [ ] **Core Prisma-style repository helpers works**
  Check that: Core Prisma-style repository helpers works

- [ ] **Failure path is explicit**
  Check that: Failure path is explicit

- [ ] **Exports are usable from tests**
  Check that: Exports are usable from tests

## Resources

- [prisma – docs](https://www.prisma.io/docs)
