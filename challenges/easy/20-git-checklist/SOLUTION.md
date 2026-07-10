# Solution: PR Checklist Validator

## Approach

Accumulate validation errors then return.

## Key concepts

- **Branch naming**: Conventions keep history searchable.
- **PR hygiene**: Tests + clear description speed reviews.

## Code highlights

- `return errors.length ? { ok: false, errors } : { ok: true };` — **return** — Returns the computed result to the caller. Push each failed rule; return aggregate.

## Solution code

```python
export type PrInput = {
  branch: string;
  testsPassed: boolean;
  description: string;
};

export function validatePr(input: PrInput): { ok: true } | { ok: false; errors: string[] } {
  const errors: string[] = [];
  if (!/^(feature|fix|chore)\//.test(input.branch)) {
    errors.push('branch must start with feature/, fix/, or chore/');
  }
  if (!input.testsPassed) errors.push('tests must pass');
  if (input.description.trim().length < 20) errors.push('description too short');
  return errors.length ? { ok: false, errors } : { ok: true };
}
```

## Walkthrough

Push each failed rule; return aggregate.

## Common mistakes

- Returning on first error only when you need all

## Stretch goals


