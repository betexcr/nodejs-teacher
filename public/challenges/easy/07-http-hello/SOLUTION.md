# Solution: HTTP Hello Server

## Approach

Route on url path and write JSON responses.

## Key concepts

- **node:http**: Low-level HTTP server without a framework.
- **Status codes**: 200 success, 404 not found.

## Code highlights

- `return createServer((req, res) => {` — **return** — Returns the computed result to the caller. Match GET /, else 404 JSON.

## Solution code

```python
import { createServer, type Server } from 'node:http';

export function createHelloServer(): Server {
  return createServer((req, res) => {
    if (req.method === 'GET' && (req.url === '/' || req.url?.startsWith('/?'))) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'hello' }));
      return;
    }
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'not found' }));
  });
}
```

## Walkthrough

Match GET /, else 404 JSON.

## Common mistakes

- Forgetting Content-Type
- Not ending the response

## Stretch goals


