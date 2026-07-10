# Solution: Distributed Scheduler

## Approach

In-memory store with lease set.

## Key concepts

- **Lease**: Prevents double execution.
- **Cron**: Time-based scheduling patterns.

## Code highlights

- `return due;` — **return** — Returns the computed result to the caller. Map tasks; poll marks lease; ack clears.

## Solution code

```python
export type ScheduledTask = { id: string; runAt: number; payload: unknown };

export class Scheduler {
  private tasks = new Map<string, ScheduledTask>();
  private leased = new Set<string>();

  schedule(task: ScheduledTask): void {
    if (this.tasks.has(task.id)) return;
    this.tasks.set(task.id, task);
  }

  poll(now: number): ScheduledTask[] {
    const due: ScheduledTask[] = [];
    for (const task of this.tasks.values()) {
      if (task.runAt > now || this.leased.has(task.id)) continue;
      this.leased.add(task.id);
      due.push(task);
    }
    return due;
  }

  ack(id: string): void {
    this.leased.delete(id);
    this.tasks.delete(id);
  }
}
```

## Walkthrough

Map tasks; poll marks lease; ack clears.

## Common mistakes

- No lease → duplicate work
- Clock skew ignored

## Stretch goals

- Redis ZSET scheduler
- Visibility timeout
