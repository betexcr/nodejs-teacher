# Multipart Upload Guard

**Difficulty:** medium  
**Topics:** express, files

## Learning goals

- Validate MIME and size
- Reject bad uploads early

## Challenge

Implement `validateUpload(file)` for `{ mimetype, size }` allowing only `text/plain` and `image/png` under 1_000_000 bytes.

## Requirements

1. Allowed MIME whitelist
2. Max size 1MB
3. Throw Error with reason

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/15-multipart-upload/`. Reference write-ups in this repo live under `challenges/medium/15-multipart-upload/` (not loaded by the app).

```python
export type UploadMeta = { mimetype: string; size: number };

const MAX = 1_000_000;
const ALLOWED = new Set(['text/plain', 'image/png']);

export function validateUpload(file: UploadMeta): void {
  throw new Error('Not implemented');
}
```

## Hints

1. ALLOWED.has(mimetype)
2. Compare size to MAX

## Acceptance criteria

- [ ] **Valid png passes**
  Check that: Valid png passes

- [ ] **Oversize throws**
  Check that: Oversize throws

- [ ] **Bad MIME throws**
  Check that: Bad MIME throws

## Resources

- [express – docs](https://expressjs.com/)
