# FizzBuzz

**Difficulty:** easy  
**Topics:** control-flow, loops

## Learning goals

- Practice modulo and branching
- Return an array from a pure function

## Challenge

Implement `fizzbuzz(n: number): string[]` that returns values from 1 through `n` inclusive. Multiples of 3 become "Fizz", multiples of 5 become "Buzz", multiples of both become "FizzBuzz", otherwise the number as a string.

## Requirements

1. Return exactly n items
2. 15 maps to FizzBuzz
3. 1 maps to "1"
4. Do not print; return the array

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/01-fizzbuzz/`. Reference write-ups in this repo live under `challenges/easy/01-fizzbuzz/` (not loaded by the app).

```python
export function fizzbuzz(n: number): string[] {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. Use % for divisibility
2. Check 15 before 3 or 5 alone
3. String(i) for plain numbers

## Acceptance criteria

- [ ] **Correct FizzBuzz at 15**
  Check that: Correct FizzBuzz at 15

- [ ] **Plain numbers as strings**
  Check that: Plain numbers as strings

- [ ] **Length equals n**
  Check that: Length equals n

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
