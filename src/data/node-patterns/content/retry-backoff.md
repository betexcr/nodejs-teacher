# Retry & Backoff

## When to retry

Network blips, 429/503 responses, lock contention — not validation errors.

## Example

```typescript
export async function withRetry<T>(fn: () => Promise<T>, attempts = 3) {
  let delay = 200;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === attempts - 1) throw err;
      await new Promise((r) => setTimeout(r, delay + Math.random() * 100));
      delay *= 2;
    }
  }
  throw new Error('unreachable');
}
```

## BullMQ / AWS SDK

Use built-in retry policies; ensure handlers are idempotent with dedupe keys.
