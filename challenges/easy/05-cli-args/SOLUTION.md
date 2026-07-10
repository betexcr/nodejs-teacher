# Solution: CLI Args with parseArgs

## Approach

Configure parseArgs options and map values.

## Key concepts

- **parseArgs**: Built-in argv parser in Node 18.3+ / 20+.
- **Positionals**: Non-flag arguments after options.

## Code highlights

- `return { name: values.name, command };` — **return** — Returns the computed result to the caller. Pass argv without node/script; validate name and first positional.

## Solution code

```python
import { parseArgs } from 'node:util';

export function parseCli(argv: string[]): { name: string; command: string } {
  const { values, positionals } = parseArgs({
    args: argv,
    options: { name: { type: 'string' } },
    allowPositionals: true,
  });
  if (!values.name) throw new Error('--name is required');
  const command = positionals[0];
  if (!command) throw new Error('command required');
  return { name: values.name, command };
}
```

## Walkthrough

Pass argv without node/script; validate name and first positional.

## Common mistakes

- Parsing process.argv manually
- Forgetting allowPositionals

## Stretch goals


