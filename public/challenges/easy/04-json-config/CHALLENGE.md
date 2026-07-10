# JSON Config Loader

**Difficulty:** easy  
**Topics:** json, fs

## Learning goals

- Parse JSON safely
- Validate required keys

## Challenge

Load a JSON config file and require keys `port` (number) and `host` (string). Throw on missing keys or invalid JSON.

## Requirements

1. Return { port, host }
2. Invalid JSON throws
3. Missing keys throw

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/04-json-config/`. Reference write-ups in this repo live under `challenges/easy/04-json-config/` (not loaded by the app).

```python
import { readFile } from 'node:fs/promises';

export type AppConfig = { port: number; host: string };

export async function loadConfig(filePath: string): Promise<AppConfig> {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. JSON.parse
2. typeof checks
3. Number.isFinite

## Acceptance criteria

- [ ] **Valid config loads**
  Check that: Valid config loads

- [ ] **Bad JSON throws**
  Check that: Bad JSON throws

- [ ] **Missing port throws**
  Check that: Missing port throws

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
