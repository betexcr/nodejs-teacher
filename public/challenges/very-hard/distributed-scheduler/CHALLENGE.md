# Distributed Scheduler

**Difficulty:** very-hard  
**Topics:** distributed

## Learning goals

- Lease tasks to workers
- Skip duplicate task ids

## Challenge

Implement `Scheduler` with `schedule(task)` storing `{ id, runAt }` and `poll(now)` returning due tasks not yet leased, marking leased until `ack(id)`.

## Requirements

1. Future tasks not returned
2. Duplicate schedule ignored
3. ack releases lease

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/very-hard/distributed-scheduler/`. Reference write-ups in this repo live under `challenges/very-hard/distributed-scheduler/` (not loaded by the app).

```python
export type ScheduledTask = { id: string; runAt: number; payload: unknown };

export class Scheduler {
  // TODO
}
```

## Hints

1. Set leased ids
2. filter runAt <= now

## Acceptance criteria

- [ ] **Due tasks returned**
  Check that: Due tasks returned

- [ ] **Future skipped**
  Check that: Future skipped

- [ ] **Duplicate id ignored**
  Check that: Duplicate id ignored

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
