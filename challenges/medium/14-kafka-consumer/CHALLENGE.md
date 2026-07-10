# Kafka Consumer Offset

**Difficulty:** medium  
**Topics:** kafka

## Learning goals

- Track processed offsets in memory
- Commit after batch

## Challenge

Implement `OffsetTracker` with `mark(partition, offset)` and `latest()` returning the highest offset per partition seen.

## Requirements

1. mark updates high water mark
2. latest returns copy of map
3. Partitions independent

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/14-kafka-consumer/`. Reference write-ups in this repo live under `challenges/medium/14-kafka-consumer/` (not loaded by the app).

```python
export class OffsetTracker {
  // TODO
}
```

## Hints

1. Map<number, number> per partition
2. Math.max on mark

## Acceptance criteria

- [ ] **Tracks max offset**
  Check that: Tracks max offset

- [ ] **Partitions isolated**
  Check that: Partitions isolated

- [ ] **latest is snapshot**
  Check that: latest is snapshot

## Resources

- [kafka – docs](https://kafka.apache.org/documentation/)
