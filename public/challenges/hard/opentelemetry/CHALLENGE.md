# OpenTelemetry Span Wrapper

**Difficulty:** hard  
**Topics:** observability

## Learning goals

- Wrap async work in a span
- Record errors on span

## Challenge

Implement `withSpan(tracer, name, fn)` starting a span, running async fn, setting OK status, or recording exception and rethrowing.

## Requirements

1. span.end in finally
2. Exception recorded
3. Returns fn result

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/hard/opentelemetry/`. Reference write-ups in this repo live under `challenges/hard/opentelemetry/` (not loaded by the app).

```python
export type Span = { end: () => void; recordException: (err: Error) => void; setStatus: (s: { code: number }) => void };
export type Tracer = { startSpan: (name: string) => Span };

export async function withSpan<T>(tracer: Tracer, name: string, fn: () => Promise<T>): Promise<T> {
  throw new Error('Not implemented');
}
```

## Hints

1. const span = tracer.startSpan(name)
2. try/finally span.end()

## Acceptance criteria

- [ ] **Returns value**
  Check that: Returns value

- [ ] **Ends span**
  Check that: Ends span

- [ ] **Records error**
  Check that: Records error

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
