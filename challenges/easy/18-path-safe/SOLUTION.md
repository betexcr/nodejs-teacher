# Solution: Safe Path Join

## Approach

Resolve then verify prefix with path.sep boundary.

## Key concepts

- **Path traversal**: Attackers use ../ to escape upload roots.
- **path.resolve**: Normalizes to an absolute path.

## Code highlights

- `return resolved;` — **return** — Returns the computed result to the caller. Resolve both; ensure resolved stays under root prefix.

## Solution code

```python
import path from 'node:path';

export function safeJoin(root: string, userPath: string): string {
  const rootResolved = path.resolve(root);
  const resolved = path.resolve(root, userPath);
  const prefix = rootResolved.endsWith(path.sep) ? rootResolved : rootResolved + path.sep;
  if (resolved !== rootResolved && !resolved.startsWith(prefix)) {
    throw new Error('path escapes root');
  }
  return resolved;
}
```

## Walkthrough

Resolve both; ensure resolved stays under root prefix.

## Common mistakes

- Only checking includes("..")
- String prefix without path.sep

## Stretch goals


