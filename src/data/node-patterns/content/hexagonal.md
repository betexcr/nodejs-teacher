# Hexagonal Architecture

## Idea

Application core exposes **ports** (interfaces). **Adapters** plug in HTTP, CLI, Prisma, Redis, or tests.

```typescript
export interface PaymentPort {
  charge(amount: number, token: string): Promise<Receipt>;
}

export class CheckoutService {
  constructor(private readonly payments: PaymentPort) {}
  checkout(cart: Cart, token: string) {
    return this.payments.charge(cart.total, token);
  }
}
```

## Testing

In-memory adapter implements PaymentPort — no Stripe network in unit tests.

## vs Clean Architecture

Hexagonal emphasizes symmetric ports for inbound/outbound; clean architecture names layers explicitly. Both achieve testable cores.
