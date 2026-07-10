# Solution: Async Retry Helper

## Approach

Loop attempts; delay between failures.

## Key concepts

- **Backoff**: Waiting between retries reduces thundering herds.
- **Transient errors**: Network blips often succeed on retry.

## Code highlights

- `await new Promise((r) => setTimeout(r, opts.delayMs));` — **await** — Suspends until the coroutine or future completes. Try, on failure wait unless out of retries.
- `return await fn();` — **return** — Returns the computed result to the caller. Try, on failure wait unless out of retries.

## Solution code

```python
export async function retry<T>(
  fn: () => Promise<T>,
  opts: { retries: number; delayMs: number },
): Promise<T> {
  let last: unknown;
  for (let attempt = 0; attempt <= opts.retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      last = err;
      if (attempt === opts.retries) break;
      await new Promise((r) => setTimeout(r, opts.delayMs));
    }
  }
  throw last;
}
```

## Walkthrough

Try, on failure wait unless out of retries.

## Common mistakes

- Retrying non-idempotent POSTs blindly

## Stretch goals


