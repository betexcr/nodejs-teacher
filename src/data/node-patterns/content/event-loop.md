# Node.js Event Loop

## What it is

The event loop is how Node runs your JavaScript on a single thread while overlapping I/O. libuv drives phases: timers, pending callbacks, poll, check, and close. Promises and `queueMicrotask` run as microtasks between phases.

## When to use this mental model

- Debugging “why did this run first?” ordering issues
- Choosing `setImmediate` vs `process.nextTick`
- Avoiding blocking CPU work on the main thread

## Example

```typescript
import { readFile } from 'node:fs/promises';

setTimeout(() => console.log('timeout'), 0);
Promise.resolve().then(() => console.log('microtask'));
console.log('sync');

await readFile(import.meta.url, 'utf8');
console.log('after io');
```

Microtasks run before the next macrotask. Heavy sync work between awaits stalls all concurrent requests.

## Interview tips

- CPU-bound work → Worker Threads or external service
- `nextTick` runs before other microtasks — can starve I/O if abused
- Cluster forks processes; workers share nothing by default
