# Solution: BullMQ Job Processor

## Approach

Factory returns async handler with validation.

## Key concepts

- **BullMQ**: Redis-backed queue for Node workers.
- **Idempotency**: Retries require safe handlers.

## Code highlights

- `return async (job: { data: Partial<EmailJob> }) => {` — **return** — Returns the computed result to the caller. Validate payload; delegate to injected send.
- `await send(to, body);` — **await** — Suspends until the coroutine or future completes. Validate payload; delegate to injected send.

## Solution code

```python
export type EmailJob = { to: string; body: string };

export function createEmailProcessor(send: (to: string, body: string) => Promise<void>) {
  return async (job: { data: Partial<EmailJob> }) => {
    const to = job.data.to;
    const body = job.data.body ?? '';
    if (!to) throw new Error('to required');
    await send(to, body);
  };
}
```

## Walkthrough

Validate payload; delegate to injected send.

## Common mistakes

- Swallowing errors (no retry)
- Not validating partial data

## Stretch goals

- Exponential backoff config
- Dead-letter queue
