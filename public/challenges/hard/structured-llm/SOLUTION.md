# Solution: Structured LLM Output

## Approach

Zod parse with defaults.

## Key concepts

- **Structured output**: Constrain model to JSON shape.
- **Guardrails**: Validate before downstream use.

## Code highlights

- `return InvoiceSchema.parse(raw);` — **return** — Returns the computed result to the caller. Zod enforces vendor, positive total, default currency.

## Solution code

```python
import { z } from 'zod';

const InvoiceSchema = z.object({
  vendor: z.string().min(1),
  total: z.number().positive(),
  currency: z.string().default('USD'),
});

export type Invoice = z.infer<typeof InvoiceSchema>;

export function parseInvoice(raw: unknown): Invoice {
  return InvoiceSchema.parse(raw);
}
```

## Walkthrough

Zod enforces vendor, positive total, default currency.

## Common mistakes

- Trusting raw JSON
- No retry on parse failure

## Stretch goals

- OpenAI json_schema mode
- Repair prompt
