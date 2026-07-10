# File Line Counter

**Difficulty:** easy  
**Topics:** files, fs

## Learning goals

- Read text files with fs/promises
- Count non-empty lines

## Challenge

Write `countLines(filePath: string): Promise<number>` that returns how many non-empty lines a UTF-8 text file contains.

## Requirements

1. Use fs/promises
2. Ignore blank lines
3. Reject if file missing

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/03-file-line-counter/`. Reference write-ups in this repo live under `challenges/easy/03-file-line-counter/` (not loaded by the app).

```python
import { readFile } from 'node:fs/promises';

export async function countLines(filePath: string): Promise<number> {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. readFile(path, "utf8")
2. split lines
3. line.trim()

## Acceptance criteria

- [ ] **Counts non-empty lines**
  Check that: Counts non-empty lines

- [ ] **Empty file returns 0**
  Check that: Empty file returns 0

- [ ] **Missing file rejects**
  Check that: Missing file rejects

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
