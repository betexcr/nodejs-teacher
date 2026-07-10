# Solution: Clean Architecture Use Case

## Approach

Use case orchestrates domain rules and port.

## Key concepts

- **Use case**: Application-specific business rule.
- **Port**: Interface owned by inner layer.

## Code highlights

- `await this.users.save(user);` — **await** — Suspends until the coroutine or future completes. Check port; create entity; save via port.
- `return user;` — **return** — Returns the computed result to the caller. Check port; create entity; save via port.

## Solution code

```python
import { randomUUID } from 'node:crypto';

export type User = { id: string; email: string };
export interface UserRepository {
  findByEmail(email: string): Promise<User | null>;
  save(user: User): Promise<void>;
}

export class RegisterUser {
  constructor(private readonly users: UserRepository) {}

  async execute(input: { email: string }): Promise<User> {
    const existing = await this.users.findByEmail(input.email);
    if (existing) throw new Error('email taken');
    const user = { id: randomUUID(), email: input.email };
    await this.users.save(user);
    return user;
  }
}
```

## Walkthrough

Check port; create entity; save via port.

## Common mistakes

- Prisma in use case
- HTTP types in domain

## Stretch goals

- DTO mapping layer
- Domain events on register
