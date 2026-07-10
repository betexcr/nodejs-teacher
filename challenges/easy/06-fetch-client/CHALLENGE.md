# Fetch JSON Client

**Difficulty:** easy  
**Topics:** http, fetch

## Learning goals

- Use global fetch
- Handle non-OK responses

## Challenge

Implement `getJson<T>(url: string): Promise<T>` that fetches JSON and throws if `!response.ok`.

## Requirements

1. Use fetch
2. Parse JSON body
3. Throw with status on errors

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/06-fetch-client/`. Reference write-ups in this repo live under `challenges/easy/06-fetch-client/` (not loaded by the app).

```python
export async function getJson<T>(url: string): Promise<T> {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. await fetch(url)
2. response.ok
3. response.json()

## Acceptance criteria

- [ ] **Returns parsed JSON**
  Check that: Returns parsed JSON

- [ ] **Throws on 404**
  Check that: Throws on 404

- [ ] **Sets Accept header optional**
  Check that: Sets Accept header optional

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
