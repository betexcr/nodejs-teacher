# Factory & Strategy

## Strategy

Select algorithm at runtime — payment providers, notifiers, pricing rules.

```typescript
type Notifier = (to: string, body: string) => Promise<void>;

export function notify(channel: 'email' | 'sms', strategies: Record<string, Notifier>, to: string, body: string) {
  const send = strategies[channel];
  if (!send) throw new Error('unsupported channel');
  return send(to, body);
}
```

## Factory

Centralize object creation when constructors get noisy or environment-dependent.

## Node context

Used heavily for multi-channel webhooks, cloud storage adapters, and LLM provider selection.
