# Solution: Buffer Encoding

## Approach

Buffer.from + toString with encodings.

## Key concepts

- **Buffer**: Fixed-length raw binary in Node.
- **Encodings**: utf8, base64, hex are common text representations of bytes.

## Code highlights

- `return Buffer.from(text, 'utf8').toString('base64');` — **return** — Returns the computed result to the caller. Create Buffer from string, re-encode with toString.
- `return Buffer.from(b64, 'base64').toString('utf8');` — **return** — Returns the computed result to the caller. Create Buffer from string, re-encode with toString.
- `return Buffer.from(text, 'utf8').toString('hex');` — **return** — Returns the computed result to the caller. Create Buffer from string, re-encode with toString.

## Solution code

```python
export function toBase64(text: string): string {
  return Buffer.from(text, 'utf8').toString('base64');
}
export function fromBase64(b64: string): string {
  return Buffer.from(b64, 'base64').toString('utf8');
}
export function toHex(text: string): string {
  return Buffer.from(text, 'utf8').toString('hex');
}
```

## Walkthrough

Create Buffer from string, re-encode with toString.

## Common mistakes

- Treating base64 as utf8
- Using deprecated new Buffer()

## Stretch goals


