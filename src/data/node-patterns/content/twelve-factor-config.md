# Twelve-Factor Config

## Principles

- Store config in environment, not code
- Strict separation of dev/stage/prod
- Treat backing services as attached resources

## Node example

```typescript
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().url(),
});

export const env = envSchema.parse(process.env);
```

## Tips

- Never commit `.env` — use `.env.example`
- Validate on boot — fail fast if misconfigured
- @nestjs/config and dotenv only in local dev
