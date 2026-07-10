# Solution: Prisma Query Helpers

## Approach

Isolate the Prisma-style repository helpers behind a clear function or class API, then wire minimal surrounding code.

## Key concepts

- **Prisma-style**: Core idea behind Prisma-style repository helpers.
- **Testability**: Pure-ish boundaries make interview solutions easier to verify.


## Solution code

```python
export type User = { id: string; email: string; deletedAt: Date | null };
export type PrismaLike = {
  user: {
    findMany: (args?: object) => Promise<User[]>;
    findUnique: (args: object) => Promise<User | null>;
  };
};

export async function listActiveUsers(db: PrismaLike): Promise<User[]> {
  return db.user.findMany({ where: { deletedAt: null }, orderBy: { email: 'asc' } });
}
```

## Walkthrough

The solution centers the Prisma-style repository helpers and keeps I/O at the edges.

## Common mistakes

- Overbuilding a full framework app
- Hiding errors silently

## Stretch goals

- Add integration tests
- Extract config via env
