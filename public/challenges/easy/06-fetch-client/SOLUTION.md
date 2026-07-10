# Solution: Fetch JSON Client

## Approach

fetch → check ok → json().

## Key concepts

- **fetch**: Global HTTP client in Node 18+.
- **response.ok**: True for status 200–299.

## Code highlights

- `return (await response.json()) as T;` — **return** — Returns the computed result to the caller. Await fetch, guard ok, cast JSON result.

## Solution code

```python
export async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`);
  }
  return (await response.json()) as T;
}
```

## Walkthrough

Await fetch, guard ok, cast JSON result.

## Common mistakes

- Ignoring status codes
- Assuming JSON always parses

## Stretch goals


