# Domain Event Bus

**Difficulty:** medium  
**Topics:** events

## Learning goals

- Publish domain events
- Subscribe typed handlers

## Challenge

Implement `EventBus` with `on(event, handler)` and `emit(event, payload)` using Node EventEmitter or a Map of handler arrays.

## Requirements

1. Multiple handlers per event
2. emit awaits async handlers sequentially
3. off not required

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/26-domain-events/`. Reference write-ups in this repo live under `challenges/medium/26-domain-events/` (not loaded by the app).

```python
export class EventBus {
  // TODO
}
```

## Hints

1. Map<string, Array<fn>>
2. for await handlers

## Acceptance criteria

- [ ] **Handler invoked**
  Check that: Handler invoked

- [ ] **Multiple handlers run**
  Check that: Multiple handlers run

- [ ] **Unknown event no-op**
  Check that: Unknown event no-op

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
