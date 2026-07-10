# Solution: Prisma Interactive Transaction

## Approach

Interactive transaction with read-check-write.

## Key concepts

- **Interactive transaction**: Business logic inside DB transaction.
- **Isolation**: Serializable prevents race on balance.

## Code highlights

- `await tx.account.update({ where: { id: fromId }, data: { balance: from.balance - amount } });` — **await** — Suspends until the coroutine or future completes. Transaction wraps debit/credit with balance guard.
- `return prisma.$transaction(async (tx) => {` — **return** — Returns the computed result to the caller. Transaction wraps debit/credit with balance guard.

## Solution code

```python
export type AccountClient = {
  account: {
    findUnique: (args: { where: { id: string } }) => Promise<{ id: string; balance: number } | null>;
    update: (args: { where: { id: string }; data: { balance: number } }) => Promise<unknown>;
  };
  $transaction: <T>(fn: (tx: AccountClient) => Promise<T>) => Promise<T>;
};

export async function transfer(prisma: AccountClient, fromId: string, toId: string, amount: number) {
  return prisma.$transaction(async (tx) => {
    const from = await tx.account.findUnique({ where: { id: fromId } });
    const to = await tx.account.findUnique({ where: { id: toId } });
    if (!from || !to) throw new Error('account not found');
    if (from.balance < amount) throw new Error('insufficient funds');
    await tx.account.update({ where: { id: fromId }, data: { balance: from.balance - amount } });
    await tx.account.update({ where: { id: toId }, data: { balance: to.balance + amount } });
  });
}
```

## Walkthrough

Transaction wraps debit/credit with balance guard.

## Common mistakes

- Two separate updates without transaction
- Lost update races

## Stretch goals

- Optimistic locking version field
- Ledger entries table
