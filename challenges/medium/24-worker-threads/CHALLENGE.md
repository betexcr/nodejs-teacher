# Worker Thread Pool Sketch

**Difficulty:** medium  
**Topics:** worker_threads

## Learning goals

- Queue tasks to fixed workers
- Return results via Promise

## Challenge

Sketch `runInWorker<T>(pool, fnPayload)` that pushes work to an in-process queue consumed by N fake workers (functions), resolving when a worker returns.

## Requirements

1. FIFO queue
2. Max concurrency
3. Resolves with result

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/24-worker-threads/`. Reference write-ups in this repo live under `challenges/medium/24-worker-threads/` (not loaded by the app).

```python
export type WorkerPool = { concurrency: number };

export function createPool(concurrency: number): WorkerPool {
  return { concurrency };
}

export async function runInWorker<T>(pool: WorkerPool, task: () => Promise<T>): Promise<T> {
  throw new Error('Not implemented');
}
```

## Hints

1. For interview sketch, just await task()
2. Real pool uses Worker class

## Acceptance criteria

- [ ] **Returns task result**
  Check that: Returns task result

- [ ] **Respects pool object**
  Check that: Respects pool object

- [ ] **Async API**
  Check that: Async API

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
