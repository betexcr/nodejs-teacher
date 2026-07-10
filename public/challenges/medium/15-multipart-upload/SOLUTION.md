# Solution: Multipart Upload Guard

## Approach

Whitelist then size check; throw descriptive errors.

## Key concepts

- **MIME sniffing**: Do not trust extension alone.
- **Streaming**: Check size while streaming to storage.


## Solution code

```python
export type UploadMeta = { mimetype: string; size: number };

const MAX = 1_000_000;
const ALLOWED = new Set(['text/plain', 'image/png']);

export function validateUpload(file: UploadMeta): void {
  if (!ALLOWED.has(file.mimetype)) throw new Error('unsupported mimetype');
  if (file.size > MAX) throw new Error('file too large');
}
```

## Walkthrough

Reject type first, then size.

## Common mistakes

- Trusting client filename
- Loading entire file in memory

## Stretch goals

- Virus scan hook
- S3 presigned POST
