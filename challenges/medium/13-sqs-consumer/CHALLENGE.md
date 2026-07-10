# SQS Message Handler

**Difficulty:** medium  
**Topics:** aws, messaging

## Learning goals

- Parse SQS body JSON
- Return delete vs retry decision

## Challenge

Implement `handleSqsRecord(record, process)` where `process` is async. Parse `record.body` as JSON; on success return `{ action: "delete" }`, on validation error return `{ action: "delete" }`, on transient error return `{ action: "retry" }`.

## Requirements

1. JSON parse errors → delete
2. process throw → retry
3. success → delete

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/13-sqs-consumer/`. Reference write-ups in this repo live under `challenges/medium/13-sqs-consumer/` (not loaded by the app).

```python
export type SqsRecord = { body: string; messageId: string };
export type HandlerResult = { action: 'delete' | 'retry' };

export async function handleSqsRecord(
  record: SqsRecord,
  process: (payload: unknown) => Promise<void>,
): Promise<HandlerResult> {
  throw new Error('Not implemented');
}
```

## Hints

1. try/catch JSON.parse separately
2. Distinguish ValidationError

## Acceptance criteria

- [ ] **Valid payload deletes**
  Check that: Valid payload deletes

- [ ] **Bad JSON deletes**
  Check that: Bad JSON deletes

- [ ] **Process failure retries**
  Check that: Process failure retries

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
