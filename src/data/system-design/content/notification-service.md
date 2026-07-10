# Notification Service

## Requirements

Design a production-ready **Notification Service** service for a Node.js backend interview. Cover functional needs, non-functionals (latency, availability), and failure modes.

## API Design

- Prefer REST or RPC boundaries with clear status codes
- Version the public API (/v1/...)
- Validate inputs (Zod) at the edge

## Data Model

- Identify primary entities and indexes
- Plan for idempotency keys where retries happen
- Separate hot-path reads from analytical writes when needed

## Scaling

- Horizontal scale behind a load balancer
- Cache hot reads in Redis
- Use queues (BullMQ / SQS / Kafka) for fan-out and spikes

## Node Stack

Typical choices for this design:

- **HTTP:** Express, Fastify, or NestJS
- **Data:** PostgreSQL via Prisma or Drizzle; Redis for cache/locks
- **Async:** BullMQ workers or cloud queues
- **Obs:** Pino logs + OpenTelemetry traces

```ts
// Sketch — wire real clients in production
export async function handleRequest() {
  // validate ? authorize ? use-case ? persist/queue ? respond
  return { ok: true as const };
}
```

## Tradeoffs

| Choice | Benefit | Cost |
|--------|---------|------|
| Managed queue | Less ops | Vendor lock-in / cost |
| Self-hosted | Control | On-call burden |
| Cache aggressively | Latency | Invalidation complexity |
