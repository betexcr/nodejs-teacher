# Buffer Encoding

**Difficulty:** easy  
**Topics:** buffer, encoding

## Learning goals

- Convert between utf8, base64, hex
- Use Buffer APIs

## Challenge

Implement helpers `toBase64(text)`, `fromBase64(b64)`, `toHex(text)` using Buffer.

## Requirements

1. Round-trip utf8 ↔ base64
2. Hex lowercase
3. Invalid base64 throws

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/10-buffer-encoding/`. Reference write-ups in this repo live under `challenges/easy/10-buffer-encoding/` (not loaded by the app).

```python
export function toBase64(text: string): string {
  // TODO
  throw new Error('Not implemented');
}
export function fromBase64(b64: string): string {
  throw new Error('Not implemented');
}
export function toHex(text: string): string {
  throw new Error('Not implemented');
}
```

## Hints

1. Buffer.from(text, "utf8")
2. buf.toString("base64")

## Acceptance criteria

- [ ] **Round-trip works**
  Check that: Round-trip works

- [ ] **Hex encodes**
  Check that: Hex encodes

- [ ] **Bad input handled**
  Check that: Bad input handled

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
