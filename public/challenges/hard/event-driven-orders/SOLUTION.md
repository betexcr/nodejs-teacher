# Solution: Event-Driven Order Pipeline

## Approach

Sequential orchestration with error aggregation.

## Key concepts

- **Saga**: Multi-step workflow with compensations.
- **Outbox**: Reliable event publish after commit.

## Code highlights

- `await handler(order);` — **await** — Suspends until the coroutine or future completes. Run handlers; AggregateError if any failed.

## Solution code

```python
export type Order = { id: string; email: string; total: number };

export class OrderPipeline {
  private handlers: Array<(order: Order) => Promise<void>> = [];

  onPlaced(handler: (order: Order) => Promise<void>) {
    this.handlers.push(handler);
  }

  async emitPlaced(order: Order) {
    const errors: Error[] = [];
    for (const handler of this.handlers) {
      try {
        await handler(order);
      } catch (err) {
        errors.push(err instanceof Error ? err : new Error(String(err)));
      }
    }
    if (errors.length) throw new AggregateError(errors, 'pipeline failed');
  }
}
```

## Walkthrough

Run handlers; AggregateError if any failed.

## Common mistakes

- Fire-and-forget promises
- No idempotency keys

## Stretch goals

- BullMQ per stage
- Dead letter queue
