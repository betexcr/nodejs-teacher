# Solution: Child Process Runner

## Approach

spawn with args array; buffer stdout.

## Key concepts

- **spawn**: Runs command without shell when args array used.
- **exec vs spawn**: spawn streams; exec buffers.

## Code highlights

- `return new Promise((resolve, reject) => {` — **return** — Returns the computed result to the caller. Buffer stdout; reject on non-zero exit.

## Solution code

```python
import { spawn } from 'node:child_process';

export function runCommand(cmd: string, args: string[]): Promise<string> {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args);
    let out = '';
    child.stdout.on('data', (chunk) => {
      out += String(chunk);
    });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve(out.trim());
      else reject(new Error(`exit ${code}`));
    });
  });
}
```

## Walkthrough

Buffer stdout; reject on non-zero exit.

## Common mistakes

- shell: true with user input
- Ignoring stderr

## Stretch goals

- Timeout kill
- stdio inherit for CLI tools
