# Redis Cache Wrapper

**Difficulty:** medium  
**Topics:** redis, caching

## Learning goals

- Implement cache-aside getOrSet
- Keep the core pattern clear and testable

## Challenge

Build a focused cache-aside getOrSet for Node.js interviews. Prefer a small, readable module over a full app scaffold.

## Requirements

1. TypeScript or modern ESM
2. Clear exports for the core API
3. Handle the happy path and one failure mode

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/06-redis-cache/`. Reference write-ups in this repo live under `challenges/medium/06-redis-cache/` (not loaded by the app).

```python
export type RedisLike = {
  get: (k: string) => Promise<string | null>;
  set: (k: string, v: string, mode: 'EX', ttl: number) => Promise<unknown>;
};

export async function getOrSet<T>(
  redis: RedisLike,
  key: string,
  ttlSec: number,
  loader: () => Promise<T>,
): Promise<T> {
  throw new Error('Not implemented');
}
```

## Hints

1. Keep modules small
2. Prefer dependency injection for testability
3. Document assumptions in comments

## Acceptance criteria

- [ ] **Core cache-aside getOrSet works**
  Check that: Core cache-aside getOrSet works

- [ ] **Failure path is explicit**
  Check that: Failure path is explicit

- [ ] **Exports are usable from tests**
  Check that: Exports are usable from tests

## Resources

- [redis – docs](https://redis.io/docs/)
