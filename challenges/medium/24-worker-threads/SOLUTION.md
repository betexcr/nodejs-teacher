# Solution: Worker Thread Pool Sketch

## Approach

Simplified pool delegating to task for teaching API.

## Key concepts

- **worker_threads**: True parallelism for CPU work in Node.
- **Event loop**: Still single-threaded for JS on main thread.

## Code highlights

- `return { concurrency };` — **return** — Returns the computed result to the caller. Sketch shows API; production uses Worker messages.
- `return task();` — **return** — Returns the computed result to the caller. Sketch shows API; production uses Worker messages.

## Solution code

```python
export type WorkerPool = { concurrency: number };

export function createPool(concurrency: number): WorkerPool {
  return { concurrency };
}

export async function runInWorker<T>(_pool: WorkerPool, task: () => Promise<T>): Promise<T> {
  return task();
}
```

## Walkthrough

Sketch shows API; production uses Worker messages.

## Common mistakes

- CPU work on main thread
- Unbounded workers

## Stretch goals

- Real Worker file
- SharedArrayBuffer
