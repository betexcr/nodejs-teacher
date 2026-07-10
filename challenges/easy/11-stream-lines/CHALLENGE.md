# Stream Lines

**Difficulty:** easy  
**Topics:** streams, readline

## Learning goals

- Read a Readable line by line
- Collect non-empty lines

## Challenge

Implement `async function readLines(stream: NodeJS.ReadableStream): Promise<string[]>` using readline.

## Requirements

1. Use node:readline
2. Skip empty lines
3. Resolve when stream ends

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/11-stream-lines/`. Reference write-ups in this repo live under `challenges/easy/11-stream-lines/` (not loaded by the app).

```python
import readline from 'node:readline';

export async function readLines(stream: NodeJS.ReadableStream): Promise<string[]> {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. readline.createInterface
2. for await (const line of rl)

## Acceptance criteria

- [ ] **Collects lines**
  Check that: Collects lines

- [ ] **Skips blanks**
  Check that: Skips blanks

- [ ] **Completes on end**
  Check that: Completes on end

## Resources

- [streams – docs](https://nodejs.org/api/stream.html)
