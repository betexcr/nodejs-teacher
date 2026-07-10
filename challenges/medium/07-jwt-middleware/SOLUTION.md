# Solution: JWT Auth Middleware

## Approach

Isolate the Express JWT middleware behind a clear function or class API, then wire minimal surrounding code.

## Key concepts

- **Express**: Core idea behind Express JWT middleware.
- **Testability**: Pure-ish boundaries make interview solutions easier to verify.

## Code highlights

- `return (req: Request, res: Response, next: NextFunction) => {` — **return** — Returns the computed result to the caller. The solution centers the Express JWT middleware and keeps I/O at the edges.

## Solution code

```python
import type { Request, Response, NextFunction } from 'express';

export function requireAuth(verify: (token: string) => { sub: string }) {
  return (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      res.status(401).json({ error: 'unauthorized' });
      return;
    }
    try {
      const payload = verify(header.slice(7));
      (req as Request & { userId?: string }).userId = payload.sub;
      next();
    } catch {
      res.status(401).json({ error: 'invalid token' });
    }
  };
}
```

## Walkthrough

The solution centers the Express JWT middleware and keeps I/O at the edges.

## Common mistakes

- Overbuilding a full framework app
- Hiding errors silently

## Stretch goals

- Add integration tests
- Extract config via env
