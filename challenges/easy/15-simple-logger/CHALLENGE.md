# Simple Logger

**Difficulty:** easy  
**Topics:** logging

## Learning goals

- Structured log lines
- Level filtering

## Challenge

Create `createLogger(level)` with methods info/warn/error that print JSON lines if level allows.

## Requirements

1. Levels: debug < info < warn < error
2. JSON with level,msg,time
3. Respect min level

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/15-simple-logger/`. Reference write-ups in this repo live under `challenges/easy/15-simple-logger/` (not loaded by the app).

```python
export type Level = 'debug' | 'info' | 'warn' | 'error';

export function createLogger(minLevel: Level) {
  // TODO return { info, warn, error, debug }
  throw new Error('Not implemented');
}
```

## Hints

1. Rank levels numerically
2. console.log(JSON.stringify(...))

## Acceptance criteria

- [ ] **Filters debug when min=info**
  Check that: Filters debug when min=info

- [ ] **Includes timestamp**
  Check that: Includes timestamp

- [ ] **JSON shape**
  Check that: JSON shape

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
