# Event-Driven Order Pipeline

**Difficulty:** hard  
**Topics:** events, queues

## Learning goals

- Chain order placed → payment → email
- Idempotent handlers

## Challenge

Implement `OrderPipeline` with `onPlaced(handler)` and `emitPlaced(order)` that runs registered handlers sequentially, collecting errors.

## Requirements

1. Handlers async
2. Sequential await
3. Throws aggregate if any fail

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/hard/event-driven-orders/`. Reference write-ups in this repo live under `challenges/hard/event-driven-orders/` (not loaded by the app).

```python
export type Order = { id: string; email: string; total: number };

export class OrderPipeline {
  private handlers: Array<(order: Order) => Promise<void>> = [];

  onPlaced(handler: (order: Order) => Promise<void>) {
    this.handlers.push(handler);
  }

  async emitPlaced(order: Order) {
    throw new Error('Not implemented');
  }
}
```

## Hints

1. for (const h of handlers) await h(order)
2. collect errors in array

## Acceptance criteria

- [ ] **All handlers run**
  Check that: All handlers run

- [ ] **Failure reported**
  Check that: Failure reported

- [ ] **Register multiple handlers**
  Check that: Register multiple handlers

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
