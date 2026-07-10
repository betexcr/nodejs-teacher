# PR Checklist Validator

**Difficulty:** easy  
**Topics:** git, process

## Learning goals

- Encode Git hygiene as validation
- Return actionable errors

## Challenge

Validate a PR checklist object: branch matches feature|fix|chore/*, testsPassed true, description length >= 20.

## Requirements

1. Return { ok: true } or { ok: false, errors: string[] }
2. Collect all errors
3. Branch regex

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/20-git-checklist/`. Reference write-ups in this repo live under `challenges/easy/20-git-checklist/` (not loaded by the app).

```python
export type PrInput = {
  branch: string;
  testsPassed: boolean;
  description: string;
};

export function validatePr(input: PrInput): { ok: true } | { ok: false; errors: string[] } {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. /^(feature|fix|chore)\//
2. errors.push
3. description.trim().length

## Acceptance criteria

- [ ] **Valid PR ok**
  Check that: Valid PR ok

- [ ] **Bad branch errors**
  Check that: Bad branch errors

- [ ] **Multiple errors collected**
  Check that: Multiple errors collected

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
