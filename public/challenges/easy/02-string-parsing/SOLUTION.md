# Solution: Log Line Parser

## Approach

Split on the first closing bracket, validate, and return an object.

## Key concepts

- **String slicing**: slice/indexOf keep parsing simple without regex.
- **Validation**: Throw early for malformed input.

## Code highlights

- `return { level, message };` — **return** — Returns the computed result to the caller. Require bracket structure, extract level, normalize, return trimmed message.

## Solution code

```python
export function parseLogLine(line: string): { level: string; message: string } {
  const trimmed = line.trim();
  if (!trimmed.startsWith('[') || !trimmed.includes(']')) {
    throw new Error('invalid log line');
  }
  const idx = trimmed.indexOf(']');
  const level = trimmed.slice(1, idx).trim().toUpperCase();
  const message = trimmed.slice(idx + 1).trim();
  if (!level) throw new Error('missing level');
  return { level, message };
}
```

## Walkthrough

Require bracket structure, extract level, normalize, return trimmed message.

## Common mistakes

- Using regex when split suffices
- Swallowing errors and returning null

## Stretch goals


