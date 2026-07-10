# Solution: URL Search Params

## Approach

URL + searchParams mutations.

## Key concepts

- **URL**: WHATWG URL parser available in Node.
- **URLSearchParams**: Encodes query pairs safely.

## Code highlights

- `return new URL(url).searchParams.get(key);` — **return** — Returns the computed result to the caller. Construct URL, set params, serialize.
- `return url.toString();` — **return** — Returns the computed result to the caller. Construct URL, set params, serialize.

## Solution code

```python
export function buildUrl(base: string, query: Record<string, string>): string {
  const url = new URL(base);
  for (const [k, v] of Object.entries(query)) url.searchParams.set(k, v);
  return url.toString();
}
export function getParam(url: string, key: string): string | null {
  return new URL(url).searchParams.get(key);
}
```

## Walkthrough

Construct URL, set params, serialize.

## Common mistakes

- Manual string concat without encoding

## Stretch goals


