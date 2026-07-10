# Zod Env Config

**Difficulty:** medium  
**Topics:** zod, config

## Learning goals

- Parse env with Zod
- Coerce PORT to number

## Challenge

Use Zod to parse `process.env` into `{ NODE_ENV, PORT, DATABASE_URL }` with PORT default 3000.

## Requirements

1. DATABASE_URL required
2. PORT coerced number
3. NODE_ENV default development

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/20-zod-config/`. Reference write-ups in this repo live under `challenges/medium/20-zod-config/` (not loaded by the app).

```python
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.string().default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().min(1),
});

export function loadConfig(env: NodeJS.ProcessEnv = process.env) {
  throw new Error('Not implemented');
}
```

## Hints

1. schema.parse(env)
2. z.coerce.number()

## Acceptance criteria

- [ ] **Defaults apply**
  Check that: Defaults apply

- [ ] **Missing DB URL fails**
  Check that: Missing DB URL fails

- [ ] **PORT is number**
  Check that: PORT is number

## Resources

- [zod – docs](https://zod.dev/)
