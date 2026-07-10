# User Repository Port

**Difficulty:** medium  
**Topics:** architecture, typescript

## Learning goals

- Define repository interface
- Implement in-memory adapter

## Challenge

Declare `UserRepository` with `findByEmail(email)` and implement `InMemoryUserRepository` backed by a Map.

## Requirements

1. Interface or type for port
2. findByEmail returns user or null
3. save inserts by email key

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/17-repository-pattern/`. Reference write-ups in this repo live under `challenges/medium/17-repository-pattern/` (not loaded by the app).

```python
export type User = { id: string; email: string };

export interface UserRepository {
  findByEmail(email: string): Promise<User | null>;
  save(user: User): Promise<void>;
}

export class InMemoryUserRepository implements UserRepository {
  // TODO
}
```

## Hints

1. Normalize email toLowerCase
2. Map email → user

## Acceptance criteria

- [ ] **Save then find works**
  Check that: Save then find works

- [ ] **Missing email null**
  Check that: Missing email null

- [ ] **Case-insensitive lookup**
  Check that: Case-insensitive lookup

## Resources

- [typescript – docs](https://www.typescriptlang.org/docs/)
