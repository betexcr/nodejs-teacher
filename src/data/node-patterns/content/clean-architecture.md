# Clean Architecture

## Layers

1. **Entities** — business rules
2. **Use cases** — application orchestration
3. **Interface adapters** — controllers, presenters, repositories
4. **Frameworks** — Express, Prisma, AWS SDK

Dependencies point inward — domain never imports Express.

## Use case example

```typescript
export class RegisterUser {
  constructor(private readonly users: UserRepository) {}
  async execute(input: { email: string }) {
    if (await this.users.findByEmail(input.email)) throw new Error('taken');
    const user = User.create(input.email);
    await this.users.save(user);
    return user;
  }
}
```

Controllers parse HTTP; use cases stay framework-agnostic.
