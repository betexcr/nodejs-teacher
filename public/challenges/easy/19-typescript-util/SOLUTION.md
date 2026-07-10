# Solution: Typed Pick Utility

## Approach

Loop keys and assign onto result object.

## Key concepts

- **keyof**: Union of property names of T.
- **Pick**: Built-in utility type selecting keys.

## Code highlights

- `return out;` — **return** — Returns the computed result to the caller. Generic constraints keep keys valid.

## Solution code

```python
export function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const out = {} as Pick<T, K>;
  for (const key of keys) {
    out[key] = obj[key];
  }
  return out;
}
```

## Walkthrough

Generic constraints keep keys valid.

## Common mistakes

- Using string instead of keyof T

## Stretch goals


