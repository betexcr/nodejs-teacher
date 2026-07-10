# URL Search Params

**Difficulty:** easy  
**Topics:** url, http

## Learning goals

- Build and parse URLs
- Use URLSearchParams

## Challenge

Implement `buildUrl(base, query)` and `getParam(url, key)` using the URL API.

## Requirements

1. Merge query object
2. Encode values
3. getParam returns null if missing

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/14-url-search-params/`. Reference write-ups in this repo live under `challenges/easy/14-url-search-params/` (not loaded by the app).

```python
export function buildUrl(base: string, query: Record<string, string>): string {
  // TODO
  throw new Error('Not implemented');
}
export function getParam(url: string, key: string): string | null {
  throw new Error('Not implemented');
}
```

## Hints

1. new URL(base)
2. url.searchParams.set
3. searchParams.get

## Acceptance criteria

- [ ] **Builds query string**
  Check that: Builds query string

- [ ] **Reads param**
  Check that: Reads param

- [ ] **Missing → null**
  Check that: Missing → null

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
