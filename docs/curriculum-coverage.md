# Curriculum coverage (Section 9 themes → content IDs)

Maps interview-prep themes to NodeTeacher content identifiers (challenge slugs, flashcard deck IDs, pattern slugs, system-design slugs, node-basics topics).

## 1. JavaScript & TypeScript fundamentals

| Content type | IDs |
|--------------|-----|
| Easy challenges | `01-fizzbuzz`, `02-string-parsing`, `13-map-set-unique`, `19-typescript-util` |
| Flashcard decks | `js-fundamentals`, `intermediate-js`, `advanced-js`, `typescript` |
| Node Basics topics | 0–6 (Running Node → Objects & arrays), 9 (TypeScript intro) |
| Patterns | — |

## 2. Node runtime, modules & tooling

| Content type | IDs |
|--------------|-----|
| Easy challenges | `03-file-line-counter`, `10-buffer-encoding`, `11-stream-lines`, `17-esm-module`, `18-path-safe`, `20-git-checklist` |
| Flashcard decks | `node-runtime`, `modules-tooling`, `streams-buffers` |
| Node Basics topics | 7–8 (Modules, npm/pnpm/Bun) |
| Patterns | `event-loop`, `streams-pipelines`, `twelve-factor-config`, `cli-design` |

## 3. Async, HTTP & environment

| Content type | IDs |
|--------------|-----|
| Easy challenges | `06-fetch-client`, `07-http-hello`, `08-env-config`, `12-retry-helper` |
| Flashcard decks | `async-event-loop` |
| Node Basics topics | 10–14 (Async, Errors, Files, HTTP & env, Testing) |
| Patterns | `async-concurrency`, `retry-backoff`, `error-handling` |

## 4. Validation, config & logging

| Content type | IDs |
|--------------|-----|
| Easy challenges | `04-json-config`, `14-url-search-params`, `15-simple-logger`, `16-zod-parse` |
| Medium challenges | `19-pino-request-id`, `20-zod-config` |
| Flashcard decks | `testing` (Zod/env sections) |
| Patterns | `logging-correlation`, `twelve-factor-config` |

## 5. Web frameworks (Express, Fastify, NestJS)

| Content type | IDs |
|--------------|-----|
| Medium challenges | `01-express-crud`, `02-fastify-plugin`, `03-nestjs-module`, `15-multipart-upload`, `16-rate-limiter` |
| Flashcard decks | `express`, `fastify`, `nestjs` |
| Patterns | `middleware-composition`, `plugin-architecture`, `nest-modules` |
| System design | `rate-limited-api`, `url-shortener`, `auth-system` |

## 6. Data & persistence

| Content type | IDs |
|--------------|-----|
| Medium challenges | `04-prisma-queries`, `05-mongoose-model`, `06-redis-cache`, `17-repository-pattern` |
| Hard challenges | `prisma-transactions` |
| Flashcard decks | `databases-sql`, `mongodb-redis`, `orm-odm` |
| Patterns | `repository-unit-of-work` |
| System design | `caching-redis`, `multi-tenant-saas`, `search-autocomplete` |

## 7. Auth & security

| Content type | IDs |
|--------------|-----|
| Medium challenges | `07-jwt-middleware`, `08-refresh-tokens` |
| Hard challenges | `nestjs-rbac` |
| Flashcard decks | `auth-security` |
| System design | `auth-system`, `payment-webhooks` |

## 8. APIs: OpenAPI, GraphQL, gRPC, WebSockets

| Content type | IDs |
|--------------|-----|
| Medium challenges | `09-openapi-spec`, `10-graphql-resolver`, `11-websocket-chat`, `28-grpc-stub` |
| Flashcard decks | `messaging-microservices` (gRPC/GraphQL cards) |
| System design | `realtime-chat`, `search-autocomplete` |

## 9. Messaging, queues & event-driven architecture

| Content type | IDs |
|--------------|-----|
| Medium challenges | `12-bullmq-worker`, `13-sqs-consumer`, `14-kafka-consumer`, `26-domain-events` |
| Hard challenges | `event-driven-orders` |
| Very hard challenges | `distributed-scheduler`, `event-sourcing-cqrs` |
| Flashcard decks | `messaging-microservices`, `cloud-aws` |
| Patterns | `circuit-breaker`, `factory-strategy` |
| System design | `task-queue`, `notification-service`, `analytics-pipeline`, `scheduled-jobs` |

## 10. Testing & quality

| Content type | IDs |
|--------------|-----|
| Easy challenges | `09-vitest-sum` |
| Medium challenges | `23-vitest-playwright` |
| Flashcard decks | `testing` |
| Node Basics topics | 14 (Testing intro) |

## 11. DevOps, Docker & Kubernetes

| Content type | IDs |
|--------------|-----|
| Medium challenges | `21-dockerized-api`, `22-tsup-library`, `24-worker-threads`, `25-child-process` |
| Hard challenges | `production-dockerfile`, `k8s-health` |
| Flashcard decks | `devops-docker`, `cloud-aws` |
| System design | `multi-region-deploy`, `observability-stack`, `log-aggregation` |

## 12. Observability

| Content type | IDs |
|--------------|-----|
| Hard challenges | `opentelemetry` |
| Flashcard decks | `devops-docker`, `messaging-microservices` |
| Patterns | `logging-correlation` |
| System design | `observability-stack`, `log-aggregation` |

## 13. Architecture & design patterns

| Content type | IDs |
|--------------|-----|
| Medium challenges | `18-factory-strategy`, `27-clean-architecture` |
| Flashcard decks | `intermediate-js`, `messaging-microservices` |
| Patterns | `clean-architecture`, `hexagonal`, `factory-strategy`, `repository-unit-of-work`, `plugin-architecture` |

## 14. System design (end-to-end)

| Content type | IDs |
|--------------|-----|
| System design (21) | `rate-limited-api`, `url-shortener`, `task-queue`, `realtime-chat`, `auth-system`, `file-upload-s3`, `search-autocomplete`, `analytics-pipeline`, `multi-tenant-saas`, `notification-service`, `payment-webhooks`, `caching-redis`, `scheduled-jobs`, `log-aggregation`, `feature-flags`, `rag-qa-api`, `llm-agent-tools`, `vector-search`, `etl-pipeline`, `observability-stack`, `multi-region-deploy` |

## 15. AI, LLM, RAG & MCP

| Content type | IDs |
|--------------|-----|
| Hard challenges | `rag-ingest`, `structured-llm` |
| Very hard challenges | `mcp-server`, `production-rag`, `multi-agent` |
| Flashcard decks | `ai-llm-rag-mcp` |
| System design | `rag-qa-api`, `llm-agent-tools`, `vector-search` |
| Get Started path | `/get-started` → AI & LLM learning path links |

## Counts summary

| Area | Count |
|------|-------|
| Challenges (easy / medium / hard / very-hard) | 20 / 28 / 8 / 5 = **61** |
| Flashcard decks × cards | 20 × 15 = **300** |
| Node patterns | **16** |
| System design write-ups | **21** |
| Node Basics core topics (+ optional) | **15** (+2) |
| Node Basics tutorial steps | **33** |
| Glossary terms (`GlossaryTermId`) | **40** |
