# Solution: Redis Cache Wrapper

## Approach

Isolate the cache-aside getOrSet behind a clear function or class API, then wire minimal surrounding code.

## Key concepts

- **cache-aside**: Core idea behind cache-aside getOrSet.
- **Testability**: Pure-ish boundaries make interview solutions easier to verify.

## Code highlights

- `await redis.set(key, JSON.stringify(value), 'EX', ttlSec);` — **await** — Suspends until the coroutine or future completes. The solution centers the cache-aside getOrSet and keeps I/O at the edges.
- `return JSON.parse(hit) as T;` — **return** — Returns the computed result to the caller. The solution centers the cache-aside getOrSet and keeps I/O at the edges.
- `return value;` — **return** — Returns the computed result to the caller. The solution centers the cache-aside getOrSet and keeps I/O at the edges.

## Solution code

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
  const hit = await redis.get(key);
  if (hit != null) return JSON.parse(hit) as T;
  const value = await loader();
  await redis.set(key, JSON.stringify(value), 'EX', ttlSec);
  return value;
}
```

## Walkthrough

The solution centers the cache-aside getOrSet and keeps I/O at the edges.

## Common mistakes

- Overbuilding a full framework app
- Hiding errors silently

## Stretch goals

- Add integration tests
- Extract config via env
