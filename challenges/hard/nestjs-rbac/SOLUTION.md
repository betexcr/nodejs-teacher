# Solution: NestJS RBAC Guard

## Approach

Read metadata; check user roles intersection.

## Key concepts

- **Guard**: Nest authorization hook before route.
- **RBAC**: Role-based access control.

## Code highlights

- `return required.some((role) => user.roles.includes(role));` — **return** — Returns the computed result to the caller. Empty metadata allows; else check role overlap.
- `return false;` — **return** — Returns the computed result to the caller. Empty metadata allows; else check role overlap.
- `return true;` — **return** — Returns the computed result to the caller. Empty metadata allows; else check role overlap.

## Solution code

```python
export type ExecutionContext = { getHandler: () => unknown; switchToHttp: () => { getRequest: () => { user?: { roles: string[] } } } };
export type Reflector = { getAllAndOverride: <T>(key: string, targets: unknown[]) => T | undefined };

export class RolesGuard {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<string[]>('roles', [context.getHandler()]) ?? [];
    if (required.length === 0) return true;
    const user = context.switchToHttp().getRequest().user;
    if (!user) return false;
    return required.some((role) => user.roles.includes(role));
  }
}
```

## Walkthrough

Empty metadata allows; else check role overlap.

## Common mistakes

- Checking only single role
- Skipping guard on public routes

## Stretch goals

- Policy-based ABAC
- Custom decorator @Roles()
