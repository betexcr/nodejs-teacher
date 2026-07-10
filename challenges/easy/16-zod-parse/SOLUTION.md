# Solution: Schema Parse (Zod-style)

## Approach

Narrow unknown with typeof checks.

## Key concepts

- **Runtime validation**: Zod/Valibot automate this; learn the pattern first.
- **unknown**: Safer than any for untrusted input.

## Code highlights

- `return { id: rec.id, age: rec.age };` — **return** — Returns the computed result to the caller. Guard object, then each field.

## Solution code

```python
export function parseUser(input: unknown): { id: string; age: number } {
  if (!input || typeof input !== 'object') throw new Error('object required');
  const rec = input as Record<string, unknown>;
  if (typeof rec.id !== 'string' || !rec.id) throw new Error('id required');
  if (typeof rec.age !== 'number' || !Number.isFinite(rec.age) || rec.age < 0) {
    throw new Error('age invalid');
  }
  return { id: rec.id, age: rec.age };
}
```

## Walkthrough

Guard object, then each field.

## Common mistakes

- Casting without checks

## Stretch goals


