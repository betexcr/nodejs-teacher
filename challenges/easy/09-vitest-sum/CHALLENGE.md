# Sum with Vitest

**Difficulty:** easy  
**Topics:** testing, vitest

## Learning goals

- Write a pure function
- Show a Vitest assertion pattern

## Challenge

Implement `sum(nums: number[]): number`. Solution should include a sample Vitest test in comments.

## Requirements

1. Empty array returns 0
2. Sums numbers
3. Ignores non-concerns

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/09-vitest-sum/`. Reference write-ups in this repo live under `challenges/easy/09-vitest-sum/` (not loaded by the app).

```python
export function sum(nums: number[]): number {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. reduce
2. initial 0

## Acceptance criteria

- [ ] **sum([]) === 0**
  Check that: sum([]) === 0

- [ ] **sum([1,2,3]) === 6**
  Check that: sum([1,2,3]) === 6

## Resources

- [vitest – docs](https://vitest.dev/guide/)
