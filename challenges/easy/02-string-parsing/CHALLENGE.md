# Log Line Parser

**Difficulty:** easy  
**Topics:** strings, parsing

## Learning goals

- Split and validate text
- Return structured objects

## Challenge

Parse log lines like `[ERROR] disk full` into `{ level: "ERROR", message: "disk full" }`. Lines without a bracketed level should throw.

## Requirements

1. Level is uppercase inside brackets
2. Message is trimmed
3. Invalid format throws Error

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/02-string-parsing/`. Reference write-ups in this repo live under `challenges/easy/02-string-parsing/` (not loaded by the app).

```python
export function parseLogLine(line: string): { level: string; message: string } {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. line.startsWith("[")
2. indexOf("]")
3. trim the message

## Acceptance criteria

- [ ] **Valid line parses**
  Check that: Valid line parses

- [ ] **Whitespace trimmed**
  Check that: Whitespace trimmed

- [ ] **Bad line throws**
  Check that: Bad line throws

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
