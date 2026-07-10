# BullMQ Job Processor

**Difficulty:** medium  
**Topics:** bullmq

## Learning goals

- Define job handler interface
- Ack or fail jobs explicitly

## Challenge

Implement `createEmailProcessor(send)` returning an async function `(job) => void` that validates `job.data.to` and calls `send(to, job.data.body)`.

## Requirements

1. Missing to throws
2. Calls send once
3. Returns void on success

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/12-bullmq-worker/`. Reference write-ups in this repo live under `challenges/medium/12-bullmq-worker/` (not loaded by the app).

```python
export type EmailJob = { to: string; body: string };

export function createEmailProcessor(send: (to: string, body: string) => Promise<void>) {
  return async (job: { data: Partial<EmailJob> }) => {
    throw new Error('Not implemented');
  };
}
```

## Hints

1. Validate job.data.to string
2. await send(...)

## Acceptance criteria

- [ ] **Valid job sends mail**
  Check that: Valid job sends mail

- [ ] **Invalid job throws**
  Check that: Invalid job throws

- [ ] **Processor is reusable**
  Check that: Processor is reusable

## Resources

- [bullmq – docs](https://docs.bullmq.io/)
