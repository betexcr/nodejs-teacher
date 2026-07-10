# Prisma Interactive Transaction

**Difficulty:** hard  
**Topics:** prisma

## Learning goals

- Transfer balance atomically
- Rollback on insufficient funds

## Challenge

Sketch `transfer(prisma, fromId, toId, amount)` using interactive transaction callbacks decrementing and incrementing balances with balance check.

## Requirements

1. Uses $transaction
2. Insufficient funds throws
3. Both accounts updated

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/hard/prisma-transactions/`. Reference write-ups in this repo live under `challenges/hard/prisma-transactions/` (not loaded by the app).

```python
export type AccountClient = {
  account: {
    findUnique: (args: { where: { id: string } }) => Promise<{ id: string; balance: number } | null>;
    update: (args: { where: { id: string }; data: { balance: number } }) => Promise<unknown>;
  };
  $transaction: <T>(fn: (tx: AccountClient) => Promise<T>) => Promise<T>;
};

export async function transfer(prisma: AccountClient, fromId: string, toId: string, amount: number) {
  throw new Error('Not implemented');
}
```

## Hints

1. Inside tx check from.balance >= amount
2. update both rows

## Acceptance criteria

- [ ] **Successful transfer**
  Check that: Successful transfer

- [ ] **Rollback on low balance**
  Check that: Rollback on low balance

- [ ] **Atomic updates**
  Check that: Atomic updates

## Resources

- [prisma – docs](https://www.prisma.io/docs)
