# Solution: Zod Env Config

## Approach

Single schema.parse on env object.

## Key concepts

- **Zod**: Runtime schema validation for TypeScript.
- **12-factor**: Config from environment variables.

## Code highlights

- `return schema.parse(env);` — **return** — Returns the computed result to the caller. Zod defaults and coerce handle env quirks.

## Solution code

```python
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.string().default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().min(1),
});

export type AppConfig = z.infer<typeof schema>;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  return schema.parse(env);
}
```

## Walkthrough

Zod defaults and coerce handle env quirks.

## Common mistakes

- Parsing only strings manually
- Secrets in repo

## Stretch goals

- dotenv in dev only
- Config module for Nest
