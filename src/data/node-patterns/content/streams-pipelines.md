# Streams & Pipelines

## What they are

Streams process data in chunks — essential for large files and HTTP bodies. Use `pipeline` from `node:stream/promises` to forward errors and destroy streams cleanly.

## When to use

- Log tailing, CSV transforms, file uploads
- Proxying download/upload without loading entire payload in RAM

## Example

```typescript
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { createGzip } from 'node:zlib';

await pipeline(
  createReadStream('access.log'),
  createGzip(),
  createWriteStream('access.log.gz'),
);
```

## Pitfalls

- Forgetting error listeners on raw `pipe`
- Object-mode vs binary-mode mismatch
- Not handling partial UTF-8 chunks in custom parsers
