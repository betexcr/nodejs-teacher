# Solution: Environment Config

## Approach

Read env with fallbacks and validate numeric port.

## Key concepts

- **process.env**: String map of environment variables.
- **12-factor config**: Config via environment, not hard-coded secrets.

## Code highlights

- `return { nodeEnv, port };` — **return** — Returns the computed result to the caller. Fallback strings, coerce PORT, validate.

## Solution code

```python
export function loadEnv(env: NodeJS.ProcessEnv = process.env): { nodeEnv: string; port: number } {
  const nodeEnv = env.NODE_ENV || 'development';
  const port = Number(env.PORT ?? '3000');
  if (!Number.isFinite(port)) throw new Error('PORT must be a number');
  return { nodeEnv, port };
}
```

## Walkthrough

Fallback strings, coerce PORT, validate.

## Common mistakes

- Comparing PORT as string only
- Hard-coding secrets

## Stretch goals


