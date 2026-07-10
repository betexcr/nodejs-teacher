# Error Handling

## What it is

Distinguish operational errors (bad input, 404) from programmer bugs. Use typed errors at domain boundaries; map them to HTTP responses in framework middleware.

## Example

```typescript
export class AppError extends Error {
  constructor(
    message: string,
    readonly code: string,
    readonly status: number,
  ) {
    super(message);
  }
}

export function errorMiddleware(err: unknown, _req, res, _next) {
  if (err instanceof AppError) {
    return res.status(err.status).json({ error: err.code, message: err.message });
  }
  console.error(err);
  res.status(500).json({ error: 'INTERNAL' });
}
```

## Practices

- Never swallow `await` rejections in servers — use `unhandledRejection` logging
- Wrap async route handlers to call `next(err)`
- Include `cause` when rethrowing lower-level errors
