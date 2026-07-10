# CLI Args with parseArgs

**Difficulty:** easy  
**Topics:** cli, util

## Learning goals

- Use util.parseArgs
- Support flags and positionals

## Challenge

Parse `node app.js --name Ada greet` into `{ name: "Ada", command: "greet" }` using `util.parseArgs`.

## Requirements

1. Use node:util parseArgs
2. Require --name
3. First positional is command

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/05-cli-args/`. Reference write-ups in this repo live under `challenges/easy/05-cli-args/` (not loaded by the app).

```python
import { parseArgs } from 'node:util';

export function parseCli(argv: string[]): { name: string; command: string } {
  // TODO: parseArgs on argv (no node binary)
  throw new Error('Not implemented');
}
```

## Hints

1. options: { name: { type: "string" } }
2. allowPositionals: true

## Acceptance criteria

- [ ] **Parses --name**
  Check that: Parses --name

- [ ] **Reads command positional**
  Check that: Reads command positional

- [ ] **Missing name throws**
  Check that: Missing name throws

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
