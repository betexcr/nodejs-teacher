# Solution: JSON Config Loader

## Approach

Read file, parse JSON, validate shape.

## Key concepts

- **JSON.parse**: Throws SyntaxError on invalid JSON.
- **Runtime validation**: TypeScript types erase at runtime — validate yourself.

## Code highlights

- `return { host: data.host, port: data.port };` — **return** — Returns the computed result to the caller. Parse then validate each field with typeof.

## Solution code

```python
import { readFile } from 'node:fs/promises';

export type AppConfig = { port: number; host: string };

export async function loadConfig(filePath: string): Promise<AppConfig> {
  const raw = await readFile(filePath, 'utf8');
  const data = JSON.parse(raw) as Record<string, unknown>;
  if (typeof data.host !== 'string' || !data.host) throw new Error('host required');
  if (typeof data.port !== 'number' || !Number.isFinite(data.port)) throw new Error('port required');
  return { host: data.host, port: data.port };
}
```

## Walkthrough

Parse then validate each field with typeof.

## Common mistakes

- Trusting JSON shape without checks
- Using eval

## Stretch goals


