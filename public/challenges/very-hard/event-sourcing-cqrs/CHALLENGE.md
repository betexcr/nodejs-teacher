# Event Sourcing + CQRS

**Difficulty:** very-hard  
**Topics:** cqrs

## Learning goals

- Append events
- Rebuild read model

## Challenge

Implement `EventStore` with `append(streamId, event)` and `fold(streamId, initial, reducer)` replaying events for account balance (Deposit/Withdraw).

## Requirements

1. Events immutable
2. Withdraw prevents overdraft
3. fold returns state

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/very-hard/event-sourcing-cqrs/`. Reference write-ups in this repo live under `challenges/very-hard/event-sourcing-cqrs/` (not loaded by the app).

```python
export type DomainEvent = { type: 'Deposit'; amount: number } | { type: 'Withdraw'; amount: number };
export type AccountState = { balance: number };

export class EventStore {
  // TODO
}
```

## Hints

1. Map streamId → events[]
2. reducer checks balance on Withdraw

## Acceptance criteria

- [ ] **Replay balance correct**
  Check that: Replay balance correct

- [ ] **Overdraft blocked**
  Check that: Overdraft blocked

- [ ] **Append only**
  Check that: Append only

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
