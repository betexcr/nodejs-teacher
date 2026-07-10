# Solution: Token Bucket Limiter

## Approach

Update tokens on each tryTake based on elapsed time.

## Key concepts

- **Token bucket**: Allows bursts while limiting average rate.
- **Redis**: Shared limiter state across instances.

## Code highlights

- `return false;` — **return** — Returns the computed result to the caller. Refill then decrement if token available.
- `return true;` — **return** — Returns the computed result to the caller. Refill then decrement if token available.

## Solution code

```python
export class TokenBucket {
  private tokens: number;
  private last = Date.now();

  constructor(private capacity: number, private refillPerSec: number) {
    this.tokens = capacity;
  }

  tryTake(now = Date.now()): boolean {
    const elapsed = (now - this.last) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.refillPerSec);
    this.last = now;
    if (this.tokens < 1) return false;
    this.tokens -= 1;
    return true;
  }
}
```

## Walkthrough

Refill then decrement if token available.

## Common mistakes

- Fixed window only
- No clock injection in tests

## Stretch goals

- express-rate-limit middleware
- Redis sliding window
