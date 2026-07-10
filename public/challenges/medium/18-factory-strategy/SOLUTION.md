# Solution: Notifier Factory

## Approach

Lookup strategy; invoke with to/body.

## Key concepts

- **Strategy**: Pluggable algorithm selected at runtime.
- **Factory**: Creates configured notifier.

## Code highlights

- `return async (channel: Channel, to: string, body: string) => {` — **return** — Returns the computed result to the caller. Resolve strategy from map; await send.
- `await fn(to, body);` — **await** — Suspends until the coroutine or future completes. Resolve strategy from map; await send.

## Solution code

```python
export type Channel = 'email' | 'sms';

export function createNotifier(
  strategies: Record<Channel, (to: string, body: string) => Promise<void>>,
) {
  return async (channel: Channel, to: string, body: string) => {
    const fn = strategies[channel];
    if (!fn) throw new Error(`unknown channel: ${channel}`);
    await fn(to, body);
  };
}
```

## Walkthrough

Resolve strategy from map; await send.

## Common mistakes

- Giant switch in callers
- No typing on channels

## Stretch goals

- Register push channel
- Metrics per channel
