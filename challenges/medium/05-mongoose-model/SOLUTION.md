# Solution: Mongoose Model Shape

## Approach

Isolate the Mongoose-like schema validation behind a clear function or class API, then wire minimal surrounding code.

## Key concepts

- **Mongoose-like**: Core idea behind Mongoose-like schema validation.
- **Testability**: Pure-ish boundaries make interview solutions easier to verify.

## Code highlights

- `return { email: r.email, role: r.role };` — **return** — Returns the computed result to the caller. The solution centers the Mongoose-like schema validation and keeps I/O at the edges.

## Solution code

```python
export type UserDoc = { email: string; role: 'user' | 'admin' };
export function validateUser(input: unknown): UserDoc {
  if (!input || typeof input !== 'object') throw new Error('invalid');
  const r = input as Record<string, unknown>;
  if (typeof r.email !== 'string' || !r.email.includes('@')) throw new Error('email');
  if (r.role !== 'user' && r.role !== 'admin') throw new Error('role');
  return { email: r.email, role: r.role };
}
```

## Walkthrough

The solution centers the Mongoose-like schema validation and keeps I/O at the edges.

## Common mistakes

- Overbuilding a full framework app
- Hiding errors silently

## Stretch goals

- Add integration tests
- Extract config via env
