# Async Retry Helper

**Difficulty:** easy  
**Topics:** async, reliability

## Learning goals

- Retry failed async work
- Simple backoff

## Challenge

Implement `retry<T>(fn, { retries, delayMs })` that retries on throw with linear delay.

## Requirements

1. Attempt at least once
2. Wait delayMs between tries
3. Rethrow last error

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/12-retry-helper/`. Reference write-ups in this repo live under `challenges/easy/12-retry-helper/` (not loaded by the app).

```python
export async function retry<T>(
  fn: () => Promise<T>,
  opts: { retries: number; delayMs: number },
): Promise<T> {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. for loop
2. await new Promise(r => setTimeout(r, delayMs))

## Acceptance criteria

- [ ] **Succeeds without retry**
  Check that: Succeeds without retry

- [ ] **Retries then succeeds**
  Check that: Retries then succeeds

- [ ] **Exhausts and throws**
  Check that: Exhausts and throws

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
