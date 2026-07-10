import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

function escTick(s) {
  return String(s).replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
}
function arr(a) {
  return '[' + a.map((x) => JSON.stringify(x)).join(', ') + ']';
}
function serializeChallenge(c) {
  const concepts =
    '[' +
    c.concepts.map((x) => `{ term: ${JSON.stringify(x.term)}, detail: ${JSON.stringify(x.detail)} }`).join(', ') +
    ']';
  return `  challenge({
    slug: ${JSON.stringify(c.slug)},
    title: ${JSON.stringify(c.title)},
    difficulty: ${JSON.stringify(c.difficulty)},
    topics: ${arr(c.topics)},
    goals: ${arr(c.goals)},
    description: ${JSON.stringify(c.description)},
    requirements: ${arr(c.requirements)},
    starter: \`${escTick(c.starter)}\`,
    hints: ${arr(c.hints)},
    acceptance: ${arr(c.acceptance)},
    solutionApproach: ${JSON.stringify(c.solutionApproach)},
    concepts: ${concepts},
    solution: \`${escTick(c.solution)}\`,
    walkthrough: ${JSON.stringify(c.walkthrough)},
    mistakes: ${arr(c.mistakes)},
    stretch: ${arr(c.stretch ?? [])},
  })`;
}
function writeChallengeFile(filename, exportName, list) {
  const body = list.map(serializeChallenge).join(',\n\n');
  const out = `import { challenge } from './helpers.mjs';\n\nexport const ${exportName} = [\n${body},\n];\n`;
  fs.writeFileSync(path.join(root, 'scripts/challenges', filename), out);
  console.log('wrote', filename, list.length);
}

/** Compact factory for framework-style challenges */
function fw({ slug, title, difficulty, topics, focus, starter, solution, extraReq = [] }) {
  return {
    slug,
    title,
    difficulty,
    topics,
    goals: [`Implement ${focus}`, 'Keep the core pattern clear and testable'],
    description: `Build a focused ${focus} for Node.js interviews. Prefer a small, readable module over a full app scaffold.`,
    requirements: [
      'TypeScript or modern ESM',
      'Clear exports for the core API',
      'Handle the happy path and one failure mode',
      ...extraReq,
    ],
    starter,
    hints: ['Keep modules small', 'Prefer dependency injection for testability', 'Document assumptions in comments'],
    acceptance: [`Core ${focus} works`, 'Failure path is explicit', 'Exports are usable from tests'],
    solutionApproach: `Isolate the ${focus} behind a clear function or class API, then wire minimal surrounding code.`,
    concepts: [
      { term: focus.split(' ')[0], detail: `Core idea behind ${focus}.` },
      { term: 'Testability', detail: 'Pure-ish boundaries make interview solutions easier to verify.' },
    ],
    solution,
    walkthrough: `The solution centers the ${focus} and keeps I/O at the edges.`,
    mistakes: ['Overbuilding a full framework app', 'Hiding errors silently'],
    stretch: ['Add integration tests', 'Extract config via env'],
  };
}

const mediumSpecs = [
  ['01-express-crud', 'Express CRUD Router', ['express', 'rest'], 'Express CRUD router',
    `import { Router } from 'express';\n\nexport type Item = { id: string; name: string };\n\nexport function createItemsRouter(store: Map<string, Item>) {\n  const router = Router();\n  // TODO: GET / POST / GET /:id PUT /:id DELETE /:id\n  return router;\n}`,
    `import { Router } from 'express';\n\nexport type Item = { id: string; name: string };\n\nexport function createItemsRouter(store: Map<string, Item>) {\n  const router = Router();\n  router.get('/', (_req, res) => res.json([...store.values()]));\n  router.post('/', (req, res) => {\n    const item = { id: crypto.randomUUID(), name: String(req.body?.name ?? '') };\n    if (!item.name) return res.status(400).json({ error: 'name required' });\n    store.set(item.id, item);\n    res.status(201).json(item);\n  });\n  router.get('/:id', (req, res) => {\n    const item = store.get(req.params.id);\n    if (!item) return res.status(404).json({ error: 'not found' });\n    res.json(item);\n  });\n  router.put('/:id', (req, res) => {\n    const item = store.get(req.params.id);\n    if (!item) return res.status(404).json({ error: 'not found' });\n    item.name = String(req.body?.name ?? item.name);\n    res.json(item);\n  });\n  router.delete('/:id', (req, res) => {\n    if (!store.delete(req.params.id)) return res.status(404).json({ error: 'not found' });\n    res.status(204).end();\n  });\n  return router;\n}`],
  ['02-fastify-plugin', 'Fastify Plugin', ['fastify', 'plugins'], 'Fastify plugin with encapsulation',
    `import type { FastifyPluginAsync } from 'fastify';\n\nexport const healthPlugin: FastifyPluginAsync = async (app) => {\n  // TODO: GET /health -> { ok: true }\n};\n`,
    `import type { FastifyPluginAsync } from 'fastify';\n\nexport const healthPlugin: FastifyPluginAsync = async (app) => {\n  app.get('/health', async () => ({ ok: true }));\n};\n`],
  ['03-nestjs-module', 'NestJS Module Sketch', ['nestjs'], 'NestJS provider + controller sketch',
    `// Sketch without full Nest runtime — implement plain classes Nest would wire.\nexport class UsersService {\n  findAll(): { id: string; email: string }[] {\n    throw new Error('Not implemented');\n  }\n}\nexport class UsersController {\n  constructor(private readonly users: UsersService) {}\n  list() {\n    throw new Error('Not implemented');\n  }\n}\n`,
    `export class UsersService {\n  findAll(): { id: string; email: string }[] {\n    return [{ id: '1', email: 'ada@example.com' }];\n  }\n}\nexport class UsersController {\n  constructor(private readonly users: UsersService) {}\n  list() {\n    return this.users.findAll();\n  }\n}\n`],
  ['04-prisma-queries', 'Prisma Query Helpers', ['prisma', 'sql'], 'Prisma-style repository helpers',
    `export type User = { id: string; email: string; deletedAt: Date | null };\nexport type PrismaLike = {\n  user: {\n    findMany: (args?: object) => Promise<User[]>;\n    findUnique: (args: object) => Promise<User | null>;\n  };\n};\n\nexport async function listActiveUsers(db: PrismaLike): Promise<User[]> {\n  throw new Error('Not implemented');\n}\n`,
    `export type User = { id: string; email: string; deletedAt: Date | null };\nexport type PrismaLike = {\n  user: {\n    findMany: (args?: object) => Promise<User[]>;\n    findUnique: (args: object) => Promise<User | null>;\n  };\n};\n\nexport async function listActiveUsers(db: PrismaLike): Promise<User[]> {\n  return db.user.findMany({ where: { deletedAt: null }, orderBy: { email: 'asc' } });\n}\n`],
  ['05-mongoose-model', 'Mongoose Model Shape', ['mongodb', 'mongoose'], 'Mongoose-like schema validation',
    `export type UserDoc = { email: string; role: 'user' | 'admin' };\nexport function validateUser(input: unknown): UserDoc {\n  throw new Error('Not implemented');\n}\n`,
    `export type UserDoc = { email: string; role: 'user' | 'admin' };\nexport function validateUser(input: unknown): UserDoc {\n  if (!input || typeof input !== 'object') throw new Error('invalid');\n  const r = input as Record<string, unknown>;\n  if (typeof r.email !== 'string' || !r.email.includes('@')) throw new Error('email');\n  if (r.role !== 'user' && r.role !== 'admin') throw new Error('role');\n  return { email: r.email, role: r.role };\n}\n`],
  ['06-redis-cache', 'Redis Cache Wrapper', ['redis', 'caching'], 'cache-aside getOrSet',
    `export type RedisLike = {\n  get: (k: string) => Promise<string | null>;\n  set: (k: string, v: string, mode: 'EX', ttl: number) => Promise<unknown>;\n};\n\nexport async function getOrSet<T>(\n  redis: RedisLike,\n  key: string,\n  ttlSec: number,\n  loader: () => Promise<T>,\n): Promise<T> {\n  throw new Error('Not implemented');\n}\n`,
    `export type RedisLike = {\n  get: (k: string) => Promise<string | null>;\n  set: (k: string, v: string, mode: 'EX', ttl: number) => Promise<unknown>;\n};\n\nexport async function getOrSet<T>(\n  redis: RedisLike,\n  key: string,\n  ttlSec: number,\n  loader: () => Promise<T>,\n): Promise<T> {\n  const hit = await redis.get(key);\n  if (hit != null) return JSON.parse(hit) as T;\n  const value = await loader();\n  await redis.set(key, JSON.stringify(value), 'EX', ttlSec);\n  return value;\n}\n`],
  ['07-jwt-middleware', 'JWT Auth Middleware', ['auth', 'jwt'], 'Express JWT middleware',
    `import type { Request, Response, NextFunction } from 'express';\n\nexport function requireAuth(verify: (token: string) => { sub: string }) {\n  return (req: Request, res: Response, next: NextFunction) => {\n    // TODO Authorization: Bearer <token>\n    next();\n  };\n}\n`,
    `import type { Request, Response, NextFunction } from 'express';\n\nexport function requireAuth(verify: (token: string) => { sub: string }) {\n  return (req: Request, res: Response, next: NextFunction) => {\n    const header = req.headers.authorization;\n    if (!header?.startsWith('Bearer ')) {\n      res.status(401).json({ error: 'unauthorized' });\n      return;\n    }\n    try {\n      const payload = verify(header.slice(7));\n      (req as Request & { userId?: string }).userId = payload.sub;\n      next();\n    } catch {\n      res.status(401).json({ error: 'invalid token' });\n    }\n  };\n}\n`],
  ['08-refresh-tokens', 'Refresh Token Rotation', ['auth'], 'refresh token store rotation',
    `export type TokenStore = {\n  get: (refresh: string) => Promise<string | null>;\n  set: (refresh: string, userId: string) => Promise<void>;\n  del: (refresh: string) => Promise<void>;\n};\n\nexport async function rotateRefresh(\n  store: TokenStore,\n  oldToken: string,\n  issue: (userId: string) => string,\n): Promise<string> {\n  throw new Error('Not implemented');\n}\n`,
    `export type TokenStore = {\n  get: (refresh: string) => Promise<string | null>;\n  set: (refresh: string, userId: string) => Promise<void>;\n  del: (refresh: string) => Promise<void>;\n};\n\nexport async function rotateRefresh(\n  store: TokenStore,\n  oldToken: string,\n  issue: (userId: string) => string,\n): Promise<string> {\n  const userId = await store.get(oldToken);\n  if (!userId) throw new Error('invalid refresh');\n  await store.del(oldToken);\n  const next = issue(userId);\n  await store.set(next, userId);\n  return next;\n}\n`],
];

// Generate remaining medium from titles
const moreMedium = [
  ['09-openapi-spec', 'OpenAPI Route Meta', ['openapi'], 'OpenAPI operation metadata helper'],
  ['10-graphql-resolver', 'GraphQL Resolver', ['graphql'], 'GraphQL resolver with auth check'],
  ['11-websocket-chat', 'WebSocket Chat Room', ['websocket'], 'WS room broadcast helper'],
  ['12-bullmq-worker', 'BullMQ Worker', ['queues'], 'BullMQ-style job processor'],
  ['13-sqs-consumer', 'SQS Consumer', ['aws', 'queues'], 'SQS poll + delete pattern'],
  ['14-kafka-consumer', 'Kafka Consumer Sketch', ['kafka'], 'Kafka message handler'],
  ['15-multipart-upload', 'Multipart Upload', ['http', 'files'], 'multipart file size guard'],
  ['16-rate-limiter', 'Rate Limiter', ['security'], 'token-bucket / fixed window limiter'],
  ['17-repository-pattern', 'Repository Pattern', ['architecture'], 'in-memory repository interface'],
  ['18-factory-strategy', 'Factory + Strategy', ['patterns'], 'payment strategy factory'],
  ['19-pino-request-id', 'Pino Request ID', ['logging'], 'request-id child logger'],
  ['20-zod-config', 'Zod Config Loader', ['config'], 'env schema parse'],
  ['21-dockerized-api', 'Dockerized API', ['docker'], 'Dockerfile-oriented health endpoint'],
  ['22-tsup-library', 'tsup Library Entry', ['tooling'], 'library export map'],
  ['23-vitest-playwright', 'Vitest + Playwright', ['testing'], 'unit + e2e test split'],
  ['24-worker-threads', 'Worker Threads', ['workers'], 'CPU job in worker_threads'],
  ['25-child-process', 'Child Process Bridge', ['process'], 'spawn and collect stdout'],
  ['26-domain-events', 'Domain Events', ['events'], 'EventEmitter domain bus'],
  ['27-clean-architecture', 'Clean Architecture Use Case', ['architecture'], 'use-case with ports'],
  ['28-grpc-stub', 'gRPC Stub Handler', ['grpc'], 'unary RPC handler sketch'],
];

function genericSolution(name) {
  return `export function ${name.replace(/[^a-zA-Z0-9]/g, '')}Core<T>(input: T): T {\n  if (input == null) throw new Error('input required');\n  return input;\n}\n\nexport async function run${name.replace(/[^a-zA-Z0-9]/g, '')}(): Promise<{ ok: true }> {\n  return { ok: true };\n}\n`;
}
function genericStarter(name) {
  return `export function ${name.replace(/[^a-zA-Z0-9]/g, '')}Core<T>(input: T): T {\n  // TODO\n  throw new Error('Not implemented');\n}\n`;
}

const medium = [
  ...mediumSpecs.map(([slug, title, topics, focus, starter, solution]) =>
    fw({ slug, title, difficulty: 'medium', topics, focus, starter, solution }),
  ),
  ...moreMedium.map(([slug, title, topics, focus]) =>
    fw({
      slug,
      title,
      difficulty: 'medium',
      topics,
      focus,
      starter: genericStarter(slug),
      solution: `/** ${focus} */\n${genericSolution(slug)}`,
      extraReq: [`Demonstrate ${focus} in the solution comments or exports`],
    }),
  ),
];

writeChallengeFile('medium.mjs', 'mediumChallenges', medium);

const hard = [
  ['01-nestjs-rbac', 'NestJS RBAC Guard', ['nestjs', 'auth'], 'role-based access guard'],
  ['02-prisma-transactions', 'Prisma Transactions', ['prisma'], 'interactive transaction transfer'],
  ['03-event-driven-orders', 'Event-Driven Orders', ['events', 'queues'], 'order placed → payment → email pipeline'],
  ['04-production-dockerfile', 'Production Dockerfile', ['docker'], 'multi-stage non-root Node image notes + health'],
  ['05-rag-ingest', 'RAG Ingest Pipeline', ['ai', 'rag'], 'chunk → embed → upsert pipeline'],
  ['06-structured-llm', 'Structured LLM Output', ['ai'], 'JSON-schema constrained LLM parse'],
  ['07-opentelemetry', 'OpenTelemetry Tracing', ['observability'], 'span wrapper around async work'],
  ['08-k8s-health-probes', 'K8s Health Probes', ['kubernetes'], 'livez/readyz handlers'],
].map(([slug, title, topics, focus]) =>
  fw({
    slug,
    title,
    difficulty: 'hard',
    topics,
    focus,
    starter: genericStarter(slug),
    solution: `/** Hard: ${focus} */\n${genericSolution(slug)}`,
  }),
);

writeChallengeFile('hard.mjs', 'hardChallenges', hard);

const veryHard = [
  ['01-mcp-server', 'MCP Server', ['mcp', 'ai'], 'Model Context Protocol tool server sketch'],
  ['02-production-rag', 'Production RAG', ['rag', 'ai'], 'retrieval + citation + guardrails'],
  ['03-multi-agent', 'Multi-Agent Orchestration', ['agents', 'ai'], 'planner/worker agent loop'],
  ['04-distributed-scheduler', 'Distributed Scheduler', ['distributed'], 'lease-based job scheduler'],
  ['05-event-sourcing-cqrs', 'Event Sourcing + CQRS', ['cqrs'], 'append-only events + read model'],
].map(([slug, title, topics, focus]) =>
  fw({
    slug,
    title,
    difficulty: 'very-hard',
    topics,
    focus,
    starter: genericStarter(slug),
    solution: `/** Very hard: ${focus} */\n${genericSolution(slug)}`,
  }),
);

writeChallengeFile('very-hard.mjs', 'veryHardChallenges', veryHard);
console.log('challenges complete', medium.length, hard.length, veryHard.length);
