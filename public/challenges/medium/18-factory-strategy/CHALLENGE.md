# Notifier Factory

**Difficulty:** medium  
**Topics:** patterns

## Learning goals

- Select strategy by channel
- Keep open for extension

## Challenge

Implement `createNotifier(channel, strategies)` where strategies maps `email` | `sms` to async send functions. Unknown channel throws.

## Requirements

1. email and sms channels
2. Delegates to strategy
3. Throws on unknown

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/18-factory-strategy/`. Reference write-ups in this repo live under `challenges/medium/18-factory-strategy/` (not loaded by the app).

```python
export type Channel = 'email' | 'sms';

export function createNotifier(
  strategies: Record<Channel, (to: string, body: string) => Promise<void>>,
) {
  return async (channel: Channel, to: string, body: string) => {
    throw new Error('Not implemented');
  };
}
```

## Hints

1. strategies[channel]
2. Guard undefined channel

## Acceptance criteria

- [ ] **Email strategy called**
  Check that: Email strategy called

- [ ] **SMS strategy called**
  Check that: SMS strategy called

- [ ] **Unknown throws**
  Check that: Unknown throws

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
