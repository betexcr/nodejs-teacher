# Solution: SQS Message Handler

## Approach

Parse body; route errors to delete vs retry.

## Key concepts

- **Visibility timeout**: Failed messages reappear after timeout.
- **Poison messages**: Delete after max receives or DLQ.

## Code highlights

- `return { action: 'delete' };` — **return** — Returns the computed result to the caller. JSON errors are permanent; unknown process errors retry.
- `return { action: 'retry' };` — **return** — Returns the computed result to the caller. JSON errors are permanent; unknown process errors retry.
- `await process(payload);` — **await** — Suspends until the coroutine or future completes. JSON errors are permanent; unknown process errors retry.

## Solution code

```python
export type SqsRecord = { body: string; messageId: string };
export type HandlerResult = { action: 'delete' | 'retry' };

export class ValidationError extends Error {}

export async function handleSqsRecord(
  record: SqsRecord,
  process: (payload: unknown) => Promise<void>,
): Promise<HandlerResult> {
  let payload: unknown;
  try {
    payload = JSON.parse(record.body);
  } catch {
    return { action: 'delete' };
  }
  try {
    await process(payload);
    return { action: 'delete' };
  } catch (err) {
    if (err instanceof ValidationError) return { action: 'delete' };
    return { action: 'retry' };
  }
}
```

## Walkthrough

JSON errors are permanent; unknown process errors retry.

## Common mistakes

- Retrying forever on bad JSON
- No DLQ strategy

## Stretch goals

- Partial batch failure reporting
- Idempotency keys
