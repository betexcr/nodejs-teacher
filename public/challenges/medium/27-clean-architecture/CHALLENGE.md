# Clean Architecture Use Case

**Difficulty:** medium  
**Topics:** architecture

## Learning goals

- Implement register user use case
- Depend on repository port only

## Challenge

Implement `RegisterUser` use case with `execute({ email })` that rejects duplicate email via `UserRepository` and saves new user with random id.

## Requirements

1. Uses repository port
2. Duplicate email throws
3. Returns saved user

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/27-clean-architecture/`. Reference write-ups in this repo live under `challenges/medium/27-clean-architecture/` (not loaded by the app).

```python
import type { UserRepository, User } from './ports.js';

export class RegisterUser {
  constructor(private readonly users: UserRepository) {}

  async execute(input: { email: string }): Promise<User> {
    throw new Error('Not implemented');
  }
}
```

## Hints

1. findByEmail first
2. crypto.randomUUID()

## Acceptance criteria

- [ ] **New user saved**
  Check that: New user saved

- [ ] **Duplicate rejected**
  Check that: Duplicate rejected

- [ ] **No framework imports**
  Check that: No framework imports

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
