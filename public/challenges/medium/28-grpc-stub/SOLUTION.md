# Solution: gRPC Unary Handler

## Approach

Classic gRPC callback pattern.

## Key concepts

- **Unary RPC**: Single request, single response.
- **@grpc/grpc-js**: Official Node gRPC implementation.

## Code highlights

- `return callback(new Error('not found'));` — **return** — Returns the computed result to the caller. Await lookup; error or success callback.

## Solution code

```python
export type GrpcCallback<T> = (err: Error | null, res?: T) => void;

export function getUserHandler(findUser: (id: string) => Promise<{ id: string; name: string } | null>) {
  return async (req: { id: string }, callback: GrpcCallback<{ id: string; name: string }>) => {
    const user = await findUser(req.id);
    if (!user) return callback(new Error('not found'));
    callback(null, user);
  };
}
```

## Walkthrough

Await lookup; error or success callback.

## Common mistakes

- Throwing instead of callback error
- Blocking sync IO

## Stretch goals

- Server reflection
- Proto codegen
