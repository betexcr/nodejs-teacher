# Environment Config

**Difficulty:** easy  
**Topics:** env, config

## Learning goals

- Read process.env
- Apply defaults and required keys

## Challenge

Implement `loadEnv(env = process.env)` returning `{ nodeEnv, port }` where port defaults to 3000 and NODE_ENV defaults to development. PORT must be a number if set.

## Requirements

1. Default port 3000
2. Default NODE_ENV development
3. Invalid PORT throws

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/easy/08-env-config/`. Reference write-ups in this repo live under `challenges/easy/08-env-config/` (not loaded by the app).

```python
export function loadEnv(env: NodeJS.ProcessEnv = process.env): { nodeEnv: string; port: number } {
  // TODO
  throw new Error('Not implemented');
}
```

## Hints

1. env.PORT ?? "3000"
2. Number(...)
3. Number.isFinite

## Acceptance criteria

- [ ] **Defaults work**
  Check that: Defaults work

- [ ] **Custom PORT used**
  Check that: Custom PORT used

- [ ] **Bad PORT throws**
  Check that: Bad PORT throws

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
