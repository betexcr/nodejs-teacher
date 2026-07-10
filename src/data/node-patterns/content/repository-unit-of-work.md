# Repository & Unit of Work

## What it is

Repository hides persistence behind a domain-friendly API. Unit of Work coordinates multiple writes in one transaction (Prisma `$transaction`, TypeORM transaction).

## Example

```typescript
export interface OrderRepository {
  save(order: Order): Promise<void>;
  findById(id: string): Promise<Order | null>;
}

export async function placeOrder(repo: OrderRepository, uow: UnitOfWork, cmd: PlaceOrder) {
  await uow.run(async () => {
    const order = Order.create(cmd);
    await repo.save(order);
    await uow.outbox.publish(order.domainEvents);
  });
}
```

## Benefits

- Swap in-memory fakes in unit tests
- Keep ORM imports out of domain layer
