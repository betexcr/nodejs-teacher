# NestJS Module Sketch

**Difficulty:** medium  
**Topics:** nestjs

## Learning goals

- Implement NestJS provider + controller sketch
- Keep the core pattern clear and testable

## Challenge

Build a focused NestJS provider + controller sketch for Node.js interviews. Prefer a small, readable module over a full app scaffold.

## Requirements

1. TypeScript or modern ESM
2. Clear exports for the core API
3. Handle the happy path and one failure mode

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/03-nestjs-module/`. Reference write-ups in this repo live under `challenges/medium/03-nestjs-module/` (not loaded by the app).

```python
// Sketch without full Nest runtime — implement plain classes Nest would wire.
export class UsersService {
  findAll(): { id: string; email: string }[] {
    throw new Error('Not implemented');
  }
}
export class UsersController {
  constructor(private readonly users: UsersService) {}
  list() {
    throw new Error('Not implemented');
  }
}
```

## Hints

1. Keep modules small
2. Prefer dependency injection for testability
3. Document assumptions in comments

## Acceptance criteria

- [ ] **Core NestJS provider + controller sketch works**
  Check that: Core NestJS provider + controller sketch works

- [ ] **Failure path is explicit**
  Check that: Failure path is explicit

- [ ] **Exports are usable from tests**
  Check that: Exports are usable from tests

## Resources

- [nestjs – docs](https://docs.nestjs.com/)
