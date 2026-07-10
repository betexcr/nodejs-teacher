# Solution: Domain Event Bus

## Approach

Map event name to handler list.

## Key concepts

- **Domain event**: Something that happened in the business.
- **Outbox**: Reliable publish with DB transaction.

## Code highlights

- `await handler(payload);` — **await** — Suspends until the coroutine or future completes. Store handlers; emit loops and awaits.
- `Event` — **domain event** — Something that happened in the business.

## Solution code

```python
type Handler = (payload: unknown) => void | Promise<void>;

export class EventBus {
  private handlers = new Map<string, Handler[]>();

  on(event: string, handler: Handler): void {
    const list = this.handlers.get(event) ?? [];
    list.push(handler);
    this.handlers.set(event, list);
  }

  async emit(event: string, payload: unknown): Promise<void> {
    for (const handler of this.handlers.get(event) ?? []) {
      await handler(payload);
    }
  }
}
```

## Walkthrough

Store handlers; emit loops and awaits.

## Common mistakes

- Throwing stops other handlers unhandled
- Global bus everywhere

## Stretch goals

- Typed event map
- Integration with BullMQ
