# Child Process Runner

**Difficulty:** medium  
**Topics:** child_process

## Learning goals

- Spawn CLI and capture stdout
- Reject on non-zero exit

## Challenge

Implement `runCommand(cmd, args)` using `node:child_process` spawn that resolves stdout string on code 0 and rejects otherwise.

## Requirements

1. Use spawn
2. Aggregate stdout
3. Reject with Error on failure

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/25-child-process/`. Reference write-ups in this repo live under `challenges/medium/25-child-process/` (not loaded by the app).

```python
import { spawn } from 'node:child_process';

export function runCommand(cmd: string, args: string[]): Promise<string> {
  throw new Error('Not implemented');
}
```

## Hints

1. spawn(cmd, args)
2. data events on stdout
3. close event code

## Acceptance criteria

- [ ] **Resolves stdout**
  Check that: Resolves stdout

- [ ] **Non-zero rejects**
  Check that: Non-zero rejects

- [ ] **No shell injection (array args)**
  Check that: No shell injection (array args)

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
