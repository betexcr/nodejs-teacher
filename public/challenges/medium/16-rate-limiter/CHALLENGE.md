# Token Bucket Limiter

**Difficulty:** medium  
**Topics:** rate-limit

## Learning goals

- Implement in-memory token bucket
- Refill tokens over time

## Challenge

Implement `TokenBucket` with `constructor(capacity, refillPerSec)` and `tryTake()` returning true if a token was consumed.

## Requirements

1. Starts full
2. Refills continuously
3. Never exceeds capacity

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/16-rate-limiter/`. Reference write-ups in this repo live under `challenges/medium/16-rate-limiter/` (not loaded by the app).

```python
export class TokenBucket {
  constructor(private capacity: number, private refillPerSec: number) {}

  tryTake(now = Date.now()): boolean {
    throw new Error('Not implemented');
  }
}
```

## Hints

1. Track tokens and lastRefill
2. Add (now-last)*rate/cap

## Acceptance criteria

- [ ] **Burst up to capacity**
  Check that: Burst up to capacity

- [ ] **Refill over time**
  Check that: Refill over time

- [ ] **Returns false when empty**
  Check that: Returns false when empty

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
