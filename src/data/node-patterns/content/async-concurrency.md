# Async Concurrency

## Parallel I/O

```typescript
const results = await Promise.all(urls.map((u) => fetch(u)));
```

## Concurrency cap

```typescript
import pLimit from 'p-limit';
const limit = pLimit(10);
await Promise.all(tasks.map((t) => limit(() => run(t))));
```

## Guidelines

- Parallelize independent I/O
- Sequential when steps depend on prior results
- Use queues (BullMQ) for work that must survive process restarts
