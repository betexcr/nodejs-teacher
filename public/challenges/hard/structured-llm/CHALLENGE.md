# Structured LLM Output

**Difficulty:** hard  
**Topics:** ai, zod

## Learning goals

- Parse LLM JSON with Zod
- Retry on schema failure

## Challenge

Implement `parseInvoice(raw)` validating LLM JSON `{ vendor, total, currency? }` with Zod; default currency USD.

## Requirements

1. Zod schema
2. total positive number
3. Invalid throws

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/hard/structured-llm/`. Reference write-ups in this repo live under `challenges/hard/structured-llm/` (not loaded by the app).

```python
import { z } from 'zod';

const InvoiceSchema = z.object({
  vendor: z.string().min(1),
  total: z.number().positive(),
  currency: z.string().default('USD'),
});

export function parseInvoice(raw: unknown) {
  throw new Error('Not implemented');
}
```

## Hints

1. InvoiceSchema.parse(raw)
2. catch ZodError

## Acceptance criteria

- [ ] **Valid parses**
  Check that: Valid parses

- [ ] **Default currency**
  Check that: Default currency

- [ ] **Bad total fails**
  Check that: Bad total fails

## Resources

- [zod – docs](https://zod.dev/)
