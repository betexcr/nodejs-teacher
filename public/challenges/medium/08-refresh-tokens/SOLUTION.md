# Solution: Refresh Token Rotation

## Approach

Isolate the refresh token store rotation behind a clear function or class API, then wire minimal surrounding code.

## Key concepts

- **refresh**: Core idea behind refresh token store rotation.
- **Testability**: Pure-ish boundaries make interview solutions easier to verify.

## Code highlights

- `await store.del(oldToken);` — **await** — Suspends until the coroutine or future completes. The solution centers the refresh token store rotation and keeps I/O at the edges.
- `return next;` — **return** — Returns the computed result to the caller. The solution centers the refresh token store rotation and keeps I/O at the edges.

## Solution code

```python
export type TokenStore = {
  get: (refresh: string) => Promise<string | null>;
  set: (refresh: string, userId: string) => Promise<void>;
  del: (refresh: string) => Promise<void>;
};

export async function rotateRefresh(
  store: TokenStore,
  oldToken: string,
  issue: (userId: string) => string,
): Promise<string> {
  const userId = await store.get(oldToken);
  if (!userId) throw new Error('invalid refresh');
  await store.del(oldToken);
  const next = issue(userId);
  await store.set(next, userId);
  return next;
}
```

## Walkthrough

The solution centers the refresh token store rotation and keeps I/O at the edges.

## Common mistakes

- Overbuilding a full framework app
- Hiding errors silently

## Stretch goals

- Add integration tests
- Extract config via env
