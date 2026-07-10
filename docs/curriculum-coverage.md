# NodeTeacher curriculum coverage

Maps required themes → content homes (Basics / Flashcards / Challenges / Patterns / System Design).

| Theme | Basics | Flashcards | Challenges | Patterns | System Design |
|-------|--------|------------|------------|----------|---------------|
| JavaScript Fundamentals | topics 1–7 | `js-fundamentals` | easy 01–05, 13, 17, 19 | — | — |
| Intermediate JavaScript | topics 6–8 | `intermediate-js` | easy 12–14, 18 | error-handling | — |
| Advanced JavaScript | — | `advanced-js` | medium 24–26 | async-concurrency, event-loop | — |
| TypeScript | topic 10 + optional | `typescript` | easy 19; medium 20, 22 | — | — |
| Node.js Runtime Internals | topics 1, 11 | `node-runtime` | medium 24–25 | event-loop | — |
| Software Engineering / project structure | Get Started | `modules-tooling` | medium 27 | clean-architecture, hexagonal | multi-tenant-saas |
| Git & Version Control | — | `js-fundamentals` (cards) | easy 20 | — | — |
| Databases & SQL | — | `databases-sql` | medium 04 | repository-unit-of-work | analytics-pipeline |
| NoSQL (MongoDB, Redis) | — | `mongodb-redis` | medium 05–06 | — | caching-redis |
| ORM/ODM | — | `orm-odm` | medium 04–05; hard 02 | repository-unit-of-work | — |
| Express.js | — | `express` | medium 01, 07 | middleware-composition | rate-limited-api |
| NestJS | — | `nestjs` | medium 03; hard 01 | nest-modules | auth-system |
| Fastify | — | `fastify` | medium 02 | plugin-architecture | rate-limited-api |
| Async & Event Loop | topic 11 | `async-event-loop` | easy 12; medium 24 | event-loop, async-concurrency | — |
| Streams & Buffers | topic 13 | `streams-buffers` | easy 10–11 | streams-pipelines | — |
| Worker Threads & Child Processes | — | `node-runtime` | medium 24–25 | — | — |
| Testing & TDD | topic 15 | `testing` | easy 09; medium 23 | — | — |
| Package Management & Tooling | topic 9 | `modules-tooling` | easy 17; medium 22 | — | — |
| Build Tools (tsup/esbuild/Vite) | — | `modules-tooling` | medium 22 | — | — |
| Logging & Observability | — | `devops-docker` | medium 19; hard 07 | logging-correlation | log-aggregation, observability-stack |
| Docker | — | `devops-docker` | medium 21; hard 04 | — | multi-region-deploy |
| Kubernetes | — | `devops-docker` | hard 08 | — | multi-region-deploy |
| Cloud & AWS | — | `cloud-aws` | medium 13; SD file-upload | — | file-upload-s3 |
| CI/CD Pipelines | — | `devops-docker` | — | — | multi-region-deploy |
| Authentication & Authorization | — | `auth-security` | medium 07–08; hard 01 | — | auth-system |
| API Design (REST/GraphQL/OpenAPI/gRPC) | — | express/nestjs/messaging | medium 09–10, 28 | — | rate-limited-api |
| Message Queues | — | `messaging-microservices` | medium 12–14 | — | task-queue |
| Event-Driven Architecture | — | `messaging-microservices` | medium 26; hard 03; VH 05 | — | analytics-pipeline |
| Microservices | — | `messaging-microservices` | hard 03 | hexagonal | multi-region-deploy |
| Caching (Redis) | — | `mongodb-redis` | medium 06, 16 | — | caching-redis |
| Performance Optimization | — | `advanced-js` | medium 16, 24 | circuit-breaker, retry-backoff | — |
| Security Best Practices | — | `auth-security` | easy 18; medium 07, 16 | — | payment-webhooks |
| AI SDKs & LLM Applications | Get Started AI | `ai-llm-rag-mcp` | hard 06 | — | llm-agent-tools |
| AI Agents | Get Started AI | `ai-llm-rag-mcp` | VH 03 | — | llm-agent-tools |
| MCP | Get Started AI | `ai-llm-rag-mcp` | VH 01 | — | — |
| RAG | Get Started AI | `ai-llm-rag-mcp` | hard 05; VH 02 | — | rag-qa-api |
| Vector Databases | — | `ai-llm-rag-mcp` | VH 02 | — | vector-search |
| Production AI Systems | Get Started AI | `ai-llm-rag-mcp` | VH 02–03 | — | rag-qa-api, observability-stack |
| Distributed Systems | — | `messaging-microservices` | VH 04–05 | circuit-breaker | multi-region-deploy |
| System Design with Node.js | — | — | — | clean-architecture | all 21 guides |

**Rule:** every theme appears in at least two tracks (except pure ops themes which may be Flashcards + System Design + one Hard challenge).
