# Solution: Kafka Consumer Offset

## Approach

Per-partition max offset map.

## Key concepts

- **Offset**: Monotonic position in a partition log.
- **At-least-once**: Commit after processing may duplicate.

## Code highlights

- `return new Map(this.offsets);` — **return** — Returns the computed result to the caller. Keep max offset per partition; copy map on read.

## Solution code

```python
export class OffsetTracker {
  private offsets = new Map<number, number>();

  mark(partition: number, offset: number): void {
    const prev = this.offsets.get(partition) ?? -1;
    this.offsets.set(partition, Math.max(prev, offset));
  }

  latest(): Map<number, number> {
    return new Map(this.offsets);
  }
}
```

## Walkthrough

Keep max offset per partition; copy map on read.

## Common mistakes

- Committing before process
- Single global offset

## Stretch goals

- Manual commit callback
- Rebalance handling
