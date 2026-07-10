# Solution: FizzBuzz

## Approach

Loop 1..n and build strings with ordered divisibility checks.

## Key concepts

- **Modulo**: % returns the remainder and cleanly detects multiples.
- **Pure function**: No I/O; same input always yields the same output.

## Code highlights

- `return out;` — **return** — Returns the computed result to the caller. Iterate inclusively. Testing 15 first avoids falling through to Fizz or Buzz alone.

## Solution code

```python
export function fizzbuzz(n: number): string[] {
  const out: string[] = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) out.push('FizzBuzz');
    else if (i % 3 === 0) out.push('Fizz');
    else if (i % 5 === 0) out.push('Buzz');
    else out.push(String(i));
  }
  return out;
}
```

## Walkthrough

Iterate inclusively. Testing 15 first avoids falling through to Fizz or Buzz alone.

## Common mistakes

- Checking 3 and 5 without else-if
- Using console.log instead of return

## Stretch goals

- Generator version
- Accept custom words for 3 and 5
