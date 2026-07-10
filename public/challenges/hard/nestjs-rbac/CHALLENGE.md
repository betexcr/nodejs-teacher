# NestJS RBAC Guard

**Difficulty:** hard  
**Topics:** nestjs, auth

## Learning goals

- Authorize by roles metadata
- Integrate with Nest guard interface

## Challenge

Implement `RolesGuard` class with `canActivate(context)` reading required roles from reflector metadata and comparing to `request.user.roles`.

## Requirements

1. canActivate returns boolean
2. Missing user → false
3. Role match any

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/hard/nestjs-rbac/`. Reference write-ups in this repo live under `challenges/hard/nestjs-rbac/` (not loaded by the app).

```python
export type ExecutionContext = { getHandler: () => unknown; switchToHttp: () => { getRequest: () => { user?: { roles: string[] } } } };
export type Reflector = { getAllAndOverride: <T>(key: string, targets: unknown[]) => T | undefined };

export class RolesGuard {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    throw new Error('Not implemented');
  }
}
```

## Hints

1. reflector.getAllAndOverride<string[]>("roles", [handler])
2. user.roles includes

## Acceptance criteria

- [ ] **Allowed role passes**
  Check that: Allowed role passes

- [ ] **Missing role fails**
  Check that: Missing role fails

- [ ] **No user fails**
  Check that: No user fails

## Resources

- [nestjs – docs](https://docs.nestjs.com/)
