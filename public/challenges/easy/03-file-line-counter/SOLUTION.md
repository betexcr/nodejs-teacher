# Solution: File Line Counter

## Approach

Read UTF-8 text and count lines with content after trim.

## Key concepts

- **fs/promises**: Promise-based filesystem API for async/await.
- **UTF-8**: Always specify encoding for text files.

## Code highlights

- `return text.split(/\r?\n/).filter((line) => line.trim().length > 0).length;` — **return** — Returns the computed result to the caller. Await readFile, split on newlines, filter blank lines.

## Solution code

```python
import { readFile } from 'node:fs/promises';

export async function countLines(filePath: string): Promise<number> {
  const text = await readFile(filePath, 'utf8');
  return text.split(/\r?\n/).filter((line) => line.trim().length > 0).length;
}
```

## Walkthrough

Await readFile, split on newlines, filter blank lines.

## Common mistakes

- Using sync fs in async APIs
- Forgetting encoding

## Stretch goals


