# Solution: Event Sourcing + CQRS

## Approach

Append-only log per stream; fold with reducer.

## Key concepts

- **Event sourcing**: State is derived from event log.
- **CQRS**: Separate write and read models.

## Code highlights

- `return (this.streams.get(streamId) ?? []).reduce(reducer, initial);` — **return** — Returns the computed result to the caller. Append events; fold with reducer enforcing rules.
- `return { balance: state.balance + event.amount };` — **return** — Returns the computed result to the caller. Append events; fold with reducer enforcing rules.
- `return { balance: state.balance - event.amount };` — **return** — Returns the computed result to the caller. Append events; fold with reducer enforcing rules.
- `Event` — **domain event** — State is derived from event log.

## Solution code

```python
export type DomainEvent = { type: 'Deposit'; amount: number } | { type: 'Withdraw'; amount: number };
export type AccountState = { balance: number };

export class EventStore {
  private streams = new Map<string, DomainEvent[]>();

  append(streamId: string, event: DomainEvent): void {
    const list = this.streams.get(streamId) ?? [];
    list.push(event);
    this.streams.set(streamId, list);
  }

  fold(streamId: string, initial: AccountState, reducer: (s: AccountState, e: DomainEvent) => AccountState): AccountState {
    return (this.streams.get(streamId) ?? []).reduce(reducer, initial);
  }
}

export function accountReducer(state: AccountState, event: DomainEvent): AccountState {
  if (event.type === 'Deposit') return { balance: state.balance + event.amount };
  if (event.amount > state.balance) throw new Error('overdraft');
  return { balance: state.balance - event.amount };
}
```

## Walkthrough

Append events; fold with reducer enforcing rules.

## Common mistakes

- Updating state in place
- No snapshot for long streams

## Stretch goals

- Projections table
- Optimistic concurrency version
