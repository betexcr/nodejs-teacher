# Solution: NestJS Module Sketch

## Approach

Isolate the NestJS provider + controller sketch behind a clear function or class API, then wire minimal surrounding code.

## Key concepts

- **NestJS**: Core idea behind NestJS provider + controller sketch.
- **Testability**: Pure-ish boundaries make interview solutions easier to verify.

## Code highlights

- `return [{ id: '1', email: 'ada@example.com' }];` — **return** — Returns the computed result to the caller. The solution centers the NestJS provider + controller sketch and keeps I/O at the edges.
- `return this.users.findAll();` — **return** — Returns the computed result to the caller. The solution centers the NestJS provider + controller sketch and keeps I/O at the edges.

## Solution code

```python
export class UsersService {
  findAll(): { id: string; email: string }[] {
    return [{ id: '1', email: 'ada@example.com' }];
  }
}
export class UsersController {
  constructor(private readonly users: UsersService) {}
  list() {
    return this.users.findAll();
  }
}
```

## Walkthrough

The solution centers the NestJS provider + controller sketch and keeps I/O at the edges.

## Common mistakes

- Overbuilding a full framework app
- Hiding errors silently

## Stretch goals

- Add integration tests
- Extract config via env
