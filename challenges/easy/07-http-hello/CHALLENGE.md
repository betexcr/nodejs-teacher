# HTTP Hello Server

**Difficulty:** easy  
**Topics:** http, server

## Learning goals

- Create a tiny HTTP server
- Return JSON

## Challenge

Create `createHelloServer()` using `node:http` that responds to GET `/` with `{ message: "hello" }` and 404 otherwise.

## Requirements

1. Use createServer
2. Content-Type application/json
3. 404 for other paths

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/07-http-hello/`. Reference write-ups in this repo live under `challenges/easy/07-http-hello/` (not loaded by the app).

```python
import { createServer, type Server } from 'node:http';

export function createHelloServer(): Server {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. req.url
2. res.writeHead
3. res.end(JSON.stringify(...))

## Acceptance criteria

- [ ] **GET / returns hello JSON**
  Check that: GET / returns hello JSON

- [ ] **Other paths 404**
  Check that: Other paths 404

- [ ] **JSON content-type**
  Check that: JSON content-type

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
