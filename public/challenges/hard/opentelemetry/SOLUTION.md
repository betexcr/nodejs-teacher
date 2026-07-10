# Solution: OpenTelemetry Span Wrapper

## Approach

try/catch/finally around async fn.

## Key concepts

- **Span**: Unit of work in a distributed trace.
- **Context propagation**: Pass trace ids across services.

## Code highlights

- `return result;` — **return** — Returns the computed result to the caller. Start span; success status; on error record and rethrow; always end.

## Solution code

```python
export type Span = { end: () => void; recordException: (err: Error) => void; setStatus: (s: { code: number }) => void };
export type Tracer = { startSpan: (name: string) => Span };

const OK = 1;
const ERROR = 2;

export async function withSpan<T>(tracer: Tracer, name: string, fn: () => Promise<T>): Promise<T> {
  const span = tracer.startSpan(name);
  try {
    const result = await fn();
    span.setStatus({ code: OK });
    return result;
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    span.recordException(error);
    span.setStatus({ code: ERROR });
    throw error;
  } finally {
    span.end();
  }
}
```

## Walkthrough

Start span; success status; on error record and rethrow; always end.

## Common mistakes

- Forgetting span.end()
- Not propagating context

## Stretch goals

- @opentelemetry/api auto-instrumentation
- Exporter to OTLP
