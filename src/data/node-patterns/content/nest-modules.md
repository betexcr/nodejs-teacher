# NestJS Modules

## What it is

`@Module` groups providers and controllers. Import `ConfigModule`, `PrismaModule`, feature modules. Export providers other modules need.

## Example

```typescript
@Module({
  imports: [PrismaModule],
  controllers: [UsersController],
  providers: [UsersService, UsersRepository],
  exports: [UsersService],
})
export class UsersModule {}
```

## DI rules

- Prefer constructor injection
- Use interfaces + tokens for test doubles
- REQUEST-scoped providers for per-request state — costly, use sparingly

## Interview angle

Explain how Nest builds the provider graph at bootstrap and resolves singletons.
