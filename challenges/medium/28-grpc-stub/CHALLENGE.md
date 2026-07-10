# gRPC Unary Handler

**Difficulty:** medium  
**Topics:** grpc

## Learning goals

- Map request to response
- Validate required fields

## Challenge

Implement `getUserHandler` for `{ id: string }` request returning `{ id, name }` using an injected `findUser(id)` async lookup. Missing user calls `callback` with error.

## Requirements

1. gRPC-style (req, callback)
2. Not found is error
3. Found returns message

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/28-grpc-stub/`. Reference write-ups in this repo live under `challenges/medium/28-grpc-stub/` (not loaded by the app).

```python
export type GrpcCallback<T> = (err: Error | null, res?: T) => void;

export function getUserHandler(findUser: (id: string) => Promise<{ id: string; name: string } | null>) {
  return async (req: { id: string }, callback: GrpcCallback<{ id: string; name: string }>) => {
    throw new Error('Not implemented');
  };
}
```

## Hints

1. if (!user) callback(new Error("not found"))
2. else callback(null, user)

## Acceptance criteria

- [ ] **Found user returned**
  Check that: Found user returned

- [ ] **Missing error**
  Check that: Missing error

- [ ] **Async lookup awaited**
  Check that: Async lookup awaited

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
