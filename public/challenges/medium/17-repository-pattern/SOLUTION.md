# Solution: User Repository Port

## Approach

Map keyed by normalized email.

## Key concepts

- **Port**: Interface the domain depends on.
- **Adapter**: Concrete persistence implementation.

## Code highlights

- `return this.byEmail.get(email.toLowerCase()) ?? null;` — **return** — Returns the computed result to the caller. Lowercase email keys; Map storage.

## Solution code

```python
export type User = { id: string; email: string };

export interface UserRepository {
  findByEmail(email: string): Promise<User | null>;
  save(user: User): Promise<void>;
}

export class InMemoryUserRepository implements UserRepository {
  private byEmail = new Map<string, User>();

  async findByEmail(email: string): Promise<User | null> {
    return this.byEmail.get(email.toLowerCase()) ?? null;
  }

  async save(user: User): Promise<void> {
    this.byEmail.set(user.email.toLowerCase(), user);
  }
}
```

## Walkthrough

Lowercase email keys; Map storage.

## Common mistakes

- Leaking ORM types into domain
- Mutable shared state in prod

## Stretch goals

- Prisma adapter
- Unit tests with fake
