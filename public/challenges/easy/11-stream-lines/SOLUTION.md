# Solution: Stream Lines

## Approach

Wrap stream in readline and for-await.

## Key concepts

- **readline**: Splits a stream into lines without loading all at once.
- **Async iteration**: for await works on readline interfaces.

## Code highlights

- `return lines;` — **return** — Returns the computed result to the caller. createInterface then async-iterate lines.

## Solution code

```python
import readline from 'node:readline';

export async function readLines(stream: NodeJS.ReadableStream): Promise<string[]> {
  const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });
  const lines: string[] = [];
  for await (const line of rl) {
    if (line.trim()) lines.push(line);
  }
  return lines;
}
```

## Walkthrough

createInterface then async-iterate lines.

## Common mistakes

- Buffering entire file as one string for huge inputs

## Stretch goals


