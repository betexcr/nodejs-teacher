# Solution: Simple Logger

## Approach

Map levels to ranks; log if rank >= min.

## Key concepts

- **Structured logging**: JSON logs are easier to query than plain text.
- **Log levels**: Control verbosity in prod vs dev.

## Code highlights

- `return {` — **return** — Returns the computed result to the caller. Compare ranks before printing JSON.

## Solution code

```python
export type Level = 'debug' | 'info' | 'warn' | 'error';

const RANK: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 };

export function createLogger(minLevel: Level) {
  const min = RANK[minLevel];
  const log = (level: Level, msg: string) => {
    if (RANK[level] < min) return;
    console.log(JSON.stringify({ level, msg, time: new Date().toISOString() }));
  };
  return {
    debug: (msg: string) => log('debug', msg),
    info: (msg: string) => log('info', msg),
    warn: (msg: string) => log('warn', msg),
    error: (msg: string) => log('error', msg),
  };
}
```

## Walkthrough

Compare ranks before printing JSON.

## Common mistakes

- String-comparing levels alphabetically

## Stretch goals


