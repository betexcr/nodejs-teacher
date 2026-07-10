# Safe Path Join

**Difficulty:** easy  
**Topics:** path, security

## Learning goals

- Join paths safely
- Prevent path traversal

## Challenge

Implement `safeJoin(root, userPath)` using path that resolves under root or throws if the result escapes root.

## Requirements

1. Use node:path
2. Reject .. escape
3. Return absolute path under root

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/18-path-safe/`. Reference write-ups in this repo live under `challenges/easy/18-path-safe/` (not loaded by the app).

```python
import path from 'node:path';

export function safeJoin(root: string, userPath: string): string {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. path.resolve(root, userPath)
2. check resolved.startsWith(rootResolved)

## Acceptance criteria

- [ ] **Joins normal paths**
  Check that: Joins normal paths

- [ ] **Rejects ../escape**
  Check that: Rejects ../escape

- [ ] **Absolute result**
  Check that: Absolute result

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
