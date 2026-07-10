# Circuit Breaker

## What it is

After repeated failures calling a dependency, stop calling for a cooldown period — fail fast instead of piling up timeouts.

## States

Closed (normal) → Open (reject) → Half-open (trial request)

## Sketch

```typescript
export class CircuitBreaker {
  private failures = 0;
  private openUntil = 0;

  async exec<T>(fn: () => Promise<T>): Promise<T> {
    if (Date.now() < this.openUntil) throw new Error('circuit open');
    try {
      const result = await fn();
      this.failures = 0;
      return result;
    } catch (err) {
      if (++this.failures >= 5) this.openUntil = Date.now() + 30_000;
      throw err;
    }
  }
}
```

Libraries: opossum. Pair with retries only for idempotent operations.
