# Solution: Sum with Vitest

## Approach

Reduce with initial value 0.

## Key concepts

- **Vitest**: Vite-native test runner; expect API like Jest.
- **Pure function**: Easy to unit test without mocks.

## Code highlights

- `return nums.reduce((acc, n) => acc + n, 0);` — **return** — Returns the computed result to the caller. reduce accumulates; empty list keeps 0.

## Solution code

```python
export function sum(nums: number[]): number {
  return nums.reduce((acc, n) => acc + n, 0);
}

// Example Vitest test:
// import { expect, test } from 'vitest';
// import { sum } from './sum';
// test('sums numbers', () => {
//   expect(sum([1, 2, 3])).toBe(6);
// });
```

## Walkthrough

reduce accumulates; empty list keeps 0.

## Common mistakes

- Starting reduce without initial value on empty arrays

## Stretch goals


