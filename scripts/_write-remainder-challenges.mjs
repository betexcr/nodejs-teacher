/**
 * One-off generator for medium 09-28, hard, and very-hard challenge sources.
 * Run: node scripts/_write-remainder-challenges.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(__dirname, 'challenges');

function ch(data) {
  return data;
}

const mediumTail = [
  ch({
    slug: '09-openapi-spec',
    title: 'OpenAPI Route Meta',
    difficulty: 'medium',
    topics: ['openapi', 'express'],
    goals: ['Attach OpenAPI metadata to routes', 'Generate a minimal spec object'],
    description:
      'Implement `defineRoute(meta)` returning `{ meta, handler }` and `buildOpenApiSpec(routes)` that outputs OpenAPI 3 paths from route metadata.',
    requirements: ['Paths keyed by meta.method + meta.path', 'Include operationId and summary', 'Skip routes without meta'],
    starter: `export type RouteMeta = { method: 'get' | 'post'; path: string; operationId: string; summary: string };

export type Route = { meta?: RouteMeta; handler: () => void };

export function defineRoute(meta: RouteMeta, handler: () => void): Route {
  throw new Error('Not implemented');
}

export function buildOpenApiSpec(routes: Route[]): Record<string, unknown> {
  throw new Error('Not implemented');
}`,
    hints: ['OpenAPI paths object nests by path then method', 'Lowercase HTTP verbs in spec'],
    acceptance: ['Spec includes defined routes', 'operationId present', 'Unknown routes ignored'],
    solutionApproach: 'Wrap handlers with meta; reduce routes into openapi.paths.',
    concepts: [
      { term: 'OpenAPI', detail: 'Machine-readable API contract for docs and clients.' },
      { term: 'operationId', detail: 'Stable identifier for codegen and tests.' },
    ],
    solution: `export type RouteMeta = { method: 'get' | 'post'; path: string; operationId: string; summary: string };
export type Route = { meta?: RouteMeta; handler: () => void };

export function defineRoute(meta: RouteMeta, handler: () => void): Route {
  return { meta, handler };
}

export function buildOpenApiSpec(routes: Route[]): Record<string, unknown> {
  const paths: Record<string, Record<string, unknown>> = {};
  for (const route of routes) {
    if (!route.meta) continue;
    const { method, path, operationId, summary } = route.meta;
    paths[path] ??= {};
    paths[path][method] = { operationId, summary, responses: { 200: { description: 'OK' } } };
  }
  return { openapi: '3.0.3', info: { title: 'API', version: '1.0.0' }, paths };
}`,
    walkthrough: 'defineRoute pairs meta with handler; buildOpenApiSpec folds into paths.',
    mistakes: ['Uppercase HTTP methods in spec', 'Forgetting default responses'],
    stretch: ['Add requestBody schemas', 'Export JSON file'],
  }),
  ch({
    slug: '10-graphql-resolver',
    title: 'GraphQL Resolver',
    difficulty: 'medium',
    topics: ['graphql'],
    goals: ['Map parent fields to resolvers', 'Batch related loads'],
    description:
      'Given a `User` type and `postsByUserId(userId)`, implement `createUserResolvers(postsByUserId)` where `User.posts` resolves posts for the parent user.',
    requirements: ['Resolver receives parent with id', 'Returns array of posts', 'Pure resolver factory'],
    starter: `export type User = { id: string; name: string };
export type Post = { id: string; userId: string; title: string };

export function createUserResolvers(
  postsByUserId: (userId: string) => Promise<Post[]>,
) {
  return {
    User: {
      posts: async (parent: User) => {
        throw new Error('Not implemented');
      },
    },
  };
}`,
    hints: ['parent.id is the foreign key', 'Return await postsByUserId(parent.id)'],
    acceptance: ['Posts match user', 'Async resolver works', 'Factory is reusable'],
    solutionApproach: 'Closure over data loader; field resolver on User.posts.',
    concepts: [
      { term: 'Field resolver', detail: 'Resolves a property on a GraphQL type.' },
      { term: 'N+1', detail: 'Batch loaders avoid per-row queries.' },
    ],
    solution: `export type User = { id: string; name: string };
export type Post = { id: string; userId: string; title: string };

export function createUserResolvers(postsByUserId: (userId: string) => Promise<Post[]>) {
  return {
    User: {
      posts: (parent: User) => postsByUserId(parent.id),
    },
  };
}`,
    walkthrough: 'Inject loader; posts resolver delegates to parent.id.',
    mistakes: ['Hard-coding DB in resolver', 'Sync return of Promise'],
    stretch: ['DataLoader batching', 'Error masking'],
  }),
  ch({
    slug: '11-websocket-chat',
    title: 'WebSocket Room Hub',
    difficulty: 'medium',
    topics: ['websocket'],
    goals: ['Track rooms and sockets', 'Broadcast to room members'],
    description:
      'Implement `RoomHub` with `join(room, socket)`, `leave(room, socket)`, and `broadcast(room, message)` using a Map of room → Set of sockets.',
    requirements: ['Join adds socket to room set', 'Leave removes socket', 'Broadcast calls socket.send'],
    starter: `export type SocketLike = { send: (data: string) => void };

export class RoomHub {
  // TODO
}`,
    hints: ['Map<string, Set<SocketLike>>', 'Delete empty room sets'],
    acceptance: ['Join then broadcast reaches socket', 'Leave stops delivery', 'Multiple rooms isolated'],
    solutionApproach: 'Map room names to Sets; iterate on broadcast.',
    concepts: [
      { term: 'Room', detail: 'Named channel for targeted fan-out.' },
      { term: 'Backpressure', detail: 'Slow clients may need queue limits.' },
    ],
    solution: `export type SocketLike = { send: (data: string) => void };

export class RoomHub {
  private rooms = new Map<string, Set<SocketLike>>();

  join(room: string, socket: SocketLike): void {
    if (!this.rooms.has(room)) this.rooms.set(room, new Set());
    this.rooms.get(room)!.add(socket);
  }

  leave(room: string, socket: SocketLike): void {
    const set = this.rooms.get(room);
    if (!set) return;
    set.delete(socket);
    if (set.size === 0) this.rooms.delete(room);
  }

  broadcast(room: string, message: string): void {
    const set = this.rooms.get(room);
    if (!set) return;
    for (const socket of set) socket.send(message);
  }
}`,
    walkthrough: 'Sets per room; broadcast iterates members.',
    mistakes: ['Leaking sockets after disconnect', 'Global broadcast only'],
    stretch: ['JSON envelope with type field', 'Auth per room'],
  }),
  ch({
    slug: '12-bullmq-worker',
    title: 'BullMQ Job Processor',
    difficulty: 'medium',
    topics: ['bullmq'],
    goals: ['Define job handler interface', 'Ack or fail jobs explicitly'],
    description:
      'Implement `createEmailProcessor(send)` returning an async function `(job) => void` that validates `job.data.to` and calls `send(to, job.data.body)`.',
    requirements: ['Missing to throws', 'Calls send once', 'Returns void on success'],
    starter: `export type EmailJob = { to: string; body: string };

export function createEmailProcessor(send: (to: string, body: string) => Promise<void>) {
  return async (job: { data: Partial<EmailJob> }) => {
    throw new Error('Not implemented');
  };
}`,
    hints: ['Validate job.data.to string', 'await send(...)'],
    acceptance: ['Valid job sends mail', 'Invalid job throws', 'Processor is reusable'],
    solutionApproach: 'Factory returns async handler with validation.',
    concepts: [
      { term: 'BullMQ', detail: 'Redis-backed queue for Node workers.' },
      { term: 'Idempotency', detail: 'Retries require safe handlers.' },
    ],
    solution: `export type EmailJob = { to: string; body: string };

export function createEmailProcessor(send: (to: string, body: string) => Promise<void>) {
  return async (job: { data: Partial<EmailJob> }) => {
    const to = job.data.to;
    const body = job.data.body ?? '';
    if (!to) throw new Error('to required');
    await send(to, body);
  };
}`,
    walkthrough: 'Validate payload; delegate to injected send.',
    mistakes: ['Swallowing errors (no retry)', 'Not validating partial data'],
    stretch: ['Exponential backoff config', 'Dead-letter queue'],
  }),
  ch({
    slug: '13-sqs-consumer',
    title: 'SQS Message Handler',
    difficulty: 'medium',
    topics: ['aws', 'messaging'],
    goals: ['Parse SQS body JSON', 'Return delete vs retry decision'],
    description:
      'Implement `handleSqsRecord(record, process)` where `process` is async. Parse `record.body` as JSON; on success return `{ action: "delete" }`, on validation error return `{ action: "delete" }`, on transient error return `{ action: "retry" }`.',
    requirements: ['JSON parse errors → delete', 'process throw → retry', 'success → delete'],
    starter: `export type SqsRecord = { body: string; messageId: string };
export type HandlerResult = { action: 'delete' | 'retry' };

export async function handleSqsRecord(
  record: SqsRecord,
  process: (payload: unknown) => Promise<void>,
): Promise<HandlerResult> {
  throw new Error('Not implemented');
}`,
    hints: ['try/catch JSON.parse separately', 'Distinguish ValidationError'],
    acceptance: ['Valid payload deletes', 'Bad JSON deletes', 'Process failure retries'],
    solutionApproach: 'Parse body; route errors to delete vs retry.',
    concepts: [
      { term: 'Visibility timeout', detail: 'Failed messages reappear after timeout.' },
      { term: 'Poison messages', detail: 'Delete after max receives or DLQ.' },
    ],
    solution: `export type SqsRecord = { body: string; messageId: string };
export type HandlerResult = { action: 'delete' | 'retry' };

export class ValidationError extends Error {}

export async function handleSqsRecord(
  record: SqsRecord,
  process: (payload: unknown) => Promise<void>,
): Promise<HandlerResult> {
  let payload: unknown;
  try {
    payload = JSON.parse(record.body);
  } catch {
    return { action: 'delete' };
  }
  try {
    await process(payload);
    return { action: 'delete' };
  } catch (err) {
    if (err instanceof ValidationError) return { action: 'delete' };
    return { action: 'retry' };
  }
}`,
    walkthrough: 'JSON errors are permanent; unknown process errors retry.',
    mistakes: ['Retrying forever on bad JSON', 'No DLQ strategy'],
    stretch: ['Partial batch failure reporting', 'Idempotency keys'],
  }),
  ch({
    slug: '14-kafka-consumer',
    title: 'Kafka Consumer Offset',
    difficulty: 'medium',
    topics: ['kafka'],
    goals: ['Track processed offsets in memory', 'Commit after batch'],
    description:
      'Implement `OffsetTracker` with `mark(partition, offset)` and `latest()` returning the highest offset per partition seen.',
    requirements: ['mark updates high water mark', 'latest returns copy of map', 'Partitions independent'],
    starter: `export class OffsetTracker {
  // TODO
}`,
    hints: ['Map<number, number> per partition', 'Math.max on mark'],
    acceptance: ['Tracks max offset', 'Partitions isolated', 'latest is snapshot'],
    solutionApproach: 'Per-partition max offset map.',
    concepts: [
      { term: 'Offset', detail: 'Monotonic position in a partition log.' },
      { term: 'At-least-once', detail: 'Commit after processing may duplicate.' },
    ],
    solution: `export class OffsetTracker {
  private offsets = new Map<number, number>();

  mark(partition: number, offset: number): void {
    const prev = this.offsets.get(partition) ?? -1;
    this.offsets.set(partition, Math.max(prev, offset));
  }

  latest(): Map<number, number> {
    return new Map(this.offsets);
  }
}`,
    walkthrough: 'Keep max offset per partition; copy map on read.',
    mistakes: ['Committing before process', 'Single global offset'],
    stretch: ['Manual commit callback', 'Rebalance handling'],
  }),
  ch({
    slug: '15-multipart-upload',
    title: 'Multipart Upload Guard',
    difficulty: 'medium',
    topics: ['express', 'files'],
    goals: ['Validate MIME and size', 'Reject bad uploads early'],
    description:
      'Implement `validateUpload(file)` for `{ mimetype, size }` allowing only `text/plain` and `image/png` under 1_000_000 bytes.',
    requirements: ['Allowed MIME whitelist', 'Max size 1MB', 'Throw Error with reason'],
    starter: `export type UploadMeta = { mimetype: string; size: number };

const MAX = 1_000_000;
const ALLOWED = new Set(['text/plain', 'image/png']);

export function validateUpload(file: UploadMeta): void {
  throw new Error('Not implemented');
}`,
    hints: ['ALLOWED.has(mimetype)', 'Compare size to MAX'],
    acceptance: ['Valid png passes', 'Oversize throws', 'Bad MIME throws'],
    solutionApproach: 'Whitelist then size check; throw descriptive errors.',
    concepts: [
      { term: 'MIME sniffing', detail: 'Do not trust extension alone.' },
      { term: 'Streaming', detail: 'Check size while streaming to storage.' },
    ],
    solution: `export type UploadMeta = { mimetype: string; size: number };

const MAX = 1_000_000;
const ALLOWED = new Set(['text/plain', 'image/png']);

export function validateUpload(file: UploadMeta): void {
  if (!ALLOWED.has(file.mimetype)) throw new Error('unsupported mimetype');
  if (file.size > MAX) throw new Error('file too large');
}`,
    walkthrough: 'Reject type first, then size.',
    mistakes: ['Trusting client filename', 'Loading entire file in memory'],
    stretch: ['Virus scan hook', 'S3 presigned POST'],
  }),
  ch({
    slug: '16-rate-limiter',
    title: 'Token Bucket Limiter',
    difficulty: 'medium',
    topics: ['rate-limit'],
    goals: ['Implement in-memory token bucket', 'Refill tokens over time'],
    description:
      'Implement `TokenBucket` with `constructor(capacity, refillPerSec)` and `tryTake()` returning true if a token was consumed.',
    requirements: ['Starts full', 'Refills continuously', 'Never exceeds capacity'],
    starter: `export class TokenBucket {
  constructor(private capacity: number, private refillPerSec: number) {}

  tryTake(now = Date.now()): boolean {
    throw new Error('Not implemented');
  }
}`,
    hints: ['Track tokens and lastRefill', 'Add (now-last)*rate/cap'],
    acceptance: ['Burst up to capacity', 'Refill over time', 'Returns false when empty'],
    solutionApproach: 'Update tokens on each tryTake based on elapsed time.',
    concepts: [
      { term: 'Token bucket', detail: 'Allows bursts while limiting average rate.' },
      { term: 'Redis', detail: 'Shared limiter state across instances.' },
    ],
    solution: `export class TokenBucket {
  private tokens: number;
  private last = Date.now();

  constructor(private capacity: number, private refillPerSec: number) {
    this.tokens = capacity;
  }

  tryTake(now = Date.now()): boolean {
    const elapsed = (now - this.last) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.refillPerSec);
    this.last = now;
    if (this.tokens < 1) return false;
    this.tokens -= 1;
    return true;
  }
}`,
    walkthrough: 'Refill then decrement if token available.',
    mistakes: ['Fixed window only', 'No clock injection in tests'],
    stretch: ['express-rate-limit middleware', 'Redis sliding window'],
  }),
  ch({
    slug: '17-repository-pattern',
    title: 'User Repository Port',
    difficulty: 'medium',
    topics: ['architecture', 'typescript'],
    goals: ['Define repository interface', 'Implement in-memory adapter'],
    description:
      'Declare `UserRepository` with `findByEmail(email)` and implement `InMemoryUserRepository` backed by a Map.',
    requirements: ['Interface or type for port', 'findByEmail returns user or null', 'save inserts by email key'],
    starter: `export type User = { id: string; email: string };

export interface UserRepository {
  findByEmail(email: string): Promise<User | null>;
  save(user: User): Promise<void>;
}

export class InMemoryUserRepository implements UserRepository {
  // TODO
}`,
    hints: ['Normalize email toLowerCase', 'Map email → user'],
    acceptance: ['Save then find works', 'Missing email null', 'Case-insensitive lookup'],
    solutionApproach: 'Map keyed by normalized email.',
    concepts: [
      { term: 'Port', detail: 'Interface the domain depends on.' },
      { term: 'Adapter', detail: 'Concrete persistence implementation.' },
    ],
    solution: `export type User = { id: string; email: string };

export interface UserRepository {
  findByEmail(email: string): Promise<User | null>;
  save(user: User): Promise<void>;
}

export class InMemoryUserRepository implements UserRepository {
  private byEmail = new Map<string, User>();

  async findByEmail(email: string): Promise<User | null> {
    return this.byEmail.get(email.toLowerCase()) ?? null;
  }

  async save(user: User): Promise<void> {
    this.byEmail.set(user.email.toLowerCase(), user);
  }
}`,
    walkthrough: 'Lowercase email keys; Map storage.',
    mistakes: ['Leaking ORM types into domain', 'Mutable shared state in prod'],
    stretch: ['Prisma adapter', 'Unit tests with fake'],
  }),
  ch({
    slug: '18-factory-strategy',
    title: 'Notifier Factory',
    difficulty: 'medium',
    topics: ['patterns'],
    goals: ['Select strategy by channel', 'Keep open for extension'],
    description:
      'Implement `createNotifier(channel, strategies)` where strategies maps `email` | `sms` to async send functions. Unknown channel throws.',
    requirements: ['email and sms channels', 'Delegates to strategy', 'Throws on unknown'],
    starter: `export type Channel = 'email' | 'sms';

export function createNotifier(
  strategies: Record<Channel, (to: string, body: string) => Promise<void>>,
) {
  return async (channel: Channel, to: string, body: string) => {
    throw new Error('Not implemented');
  };
}`,
    hints: ['strategies[channel]', 'Guard undefined channel'],
    acceptance: ['Email strategy called', 'SMS strategy called', 'Unknown throws'],
    solutionApproach: 'Lookup strategy; invoke with to/body.',
    concepts: [
      { term: 'Strategy', detail: 'Pluggable algorithm selected at runtime.' },
      { term: 'Factory', detail: 'Creates configured notifier.' },
    ],
    solution: `export type Channel = 'email' | 'sms';

export function createNotifier(
  strategies: Record<Channel, (to: string, body: string) => Promise<void>>,
) {
  return async (channel: Channel, to: string, body: string) => {
    const fn = strategies[channel];
    if (!fn) throw new Error(\`unknown channel: \${channel}\`);
    await fn(to, body);
  };
}`,
    walkthrough: 'Resolve strategy from map; await send.',
    mistakes: ['Giant switch in callers', 'No typing on channels'],
    stretch: ['Register push channel', 'Metrics per channel'],
  }),
  ch({
    slug: '19-pino-request-id',
    title: 'Pino Request ID Middleware',
    difficulty: 'medium',
    topics: ['logging', 'express'],
    goals: ['Assign correlation id per request', 'Child logger on req'],
    description:
      'Implement Express middleware `requestId(logger)` that reads `x-request-id` or generates UUID, sets `req.requestId`, and attaches `req.log` child logger.',
    requirements: ['Header respected when present', 'req.log is child with requestId', 'Calls next()'],
    starter: `import type { Request, Response, NextFunction } from 'express';

export type Logger = { child: (bindings: Record<string, string>) => Logger; info: (msg: string) => void };

export function requestId(logger: Logger) {
  return (req: Request & { requestId?: string; log?: Logger }, _res: Response, next: NextFunction) => {
    throw new Error('Not implemented');
  };
}`,
    hints: ['req.headers["x-request-id"]', 'crypto.randomUUID()', 'logger.child({ requestId })'],
    acceptance: ['Sets requestId', 'Child logger attached', 'next called'],
    solutionApproach: 'Read or generate id; bind child logger.',
    concepts: [
      { term: 'Correlation ID', detail: 'Ties logs across services.' },
      { term: 'Structured logging', detail: 'JSON fields instead of printf.' },
    ],
    solution: `import { randomUUID } from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';

export type Logger = { child: (bindings: Record<string, string>) => Logger; info: (msg: string) => void };

export function requestId(logger: Logger) {
  return (req: Request & { requestId?: string; log?: Logger }, _res: Response, next: NextFunction) => {
    const header = req.headers['x-request-id'];
    const id = typeof header === 'string' && header ? header : randomUUID();
    req.requestId = id;
    req.log = logger.child({ requestId: id });
    next();
  };
}`,
    walkthrough: 'Prefer header; fallback UUID; child logger.',
    mistakes: ['Logging without request scope', 'Reusing ids across requests'],
    stretch: ['Propagate to outgoing fetch', 'OpenTelemetry span link'],
  }),
  ch({
    slug: '20-zod-config',
    title: 'Zod Env Config',
    difficulty: 'medium',
    topics: ['zod', 'config'],
    goals: ['Parse env with Zod', 'Coerce PORT to number'],
    description: 'Use Zod to parse `process.env` into `{ NODE_ENV, PORT, DATABASE_URL }` with PORT default 3000.',
    requirements: ['DATABASE_URL required', 'PORT coerced number', 'NODE_ENV default development'],
    starter: `import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.string().default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().min(1),
});

export function loadConfig(env: NodeJS.ProcessEnv = process.env) {
  throw new Error('Not implemented');
}`,
    hints: ['schema.parse(env)', 'z.coerce.number()'],
    acceptance: ['Defaults apply', 'Missing DB URL fails', 'PORT is number'],
    solutionApproach: 'Single schema.parse on env object.',
    concepts: [
      { term: 'Zod', detail: 'Runtime schema validation for TypeScript.' },
      { term: '12-factor', detail: 'Config from environment variables.' },
    ],
    solution: `import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.string().default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().min(1),
});

export type AppConfig = z.infer<typeof schema>;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  return schema.parse(env);
}`,
    walkthrough: 'Zod defaults and coerce handle env quirks.',
    mistakes: ['Parsing only strings manually', 'Secrets in repo'],
    stretch: ['dotenv in dev only', 'Config module for Nest'],
  }),
  ch({
    slug: '21-dockerized-api',
    title: 'Docker Compose API Stack',
    difficulty: 'medium',
    topics: ['docker'],
    goals: ['Document compose services', 'Wire API to Redis host'],
    description:
      'Provide `composeSnippet` string constant for `api` + `redis` services: api builds from `.`, exposes 3000, depends_on redis, sets `REDIS_URL=redis://redis:6379`.',
    requirements: ['Two services', 'depends_on redis', 'REDIS_URL env set'],
    starter: `export const composeSnippet = \`
# TODO: docker-compose fragment for api + redis
\`;`,
    hints: ['services.api.depends_on', 'image redis:7-alpine'],
    acceptance: ['api and redis defined', 'Port 3000 published', 'REDIS_URL present'],
    solutionApproach: 'Minimal compose YAML as export for review.',
    concepts: [
      { term: 'Service DNS', detail: 'Compose service name is hostname.' },
      { term: 'Healthcheck', detail: 'Wait for redis before traffic.' },
    ],
    solution: `export const composeSnippet = \`services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      REDIS_URL: redis://redis:6379
    depends_on:
      - redis
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
\`;`,
    walkthrough: 'API depends on redis; env points to service name.',
    mistakes: ['localhost inside container', 'No volume for redis data'],
    stretch: ['healthcheck condition', 'Multi-stage Dockerfile'],
  }),
  ch({
    slug: '22-tsup-library',
    title: 'tsup Library Build',
    difficulty: 'medium',
    topics: ['tooling'],
    goals: ['Export dual ESM/CJS notes', 'Declare package exports map'],
    description:
      'Export `packageExports` object for `package.json` with `"."` importing `./dist/index.mjs` (import) and `./dist/index.cjs` (require), plus `types` pointing to `./dist/index.d.ts`.',
    requirements: ['import and require conditions', 'types field', 'Single entry "."'],
    starter: `export const packageExports = {
  // TODO
};`,
    hints: ['exports["."].import', 'exports["."].require'],
    acceptance: ['import path set', 'require path set', 'types defined'],
    solutionApproach: 'Conditional exports map for dual package.',
    concepts: [
      { term: 'tsup', detail: 'esbuild-powered bundler for libraries.' },
      { term: 'conditional exports', detail: 'Node resolves import vs require.' },
    ],
    solution: `export const packageExports = {
  '.': {
    import: './dist/index.mjs',
    require: './dist/index.cjs',
    types: './dist/index.d.ts',
  },
};`,
    walkthrough: 'Single entry with import/require/types.',
    mistakes: ['Only ESM without types', 'Publishing src/'],
    stretch: ['subpath exports', 'sideEffects: false'],
  }),
  ch({
    slug: '23-vitest-playwright',
    title: 'API Test with Supertest',
    difficulty: 'medium',
    topics: ['vitest', 'testing'],
    goals: ['Test Express app without listening', 'Assert status and JSON'],
    description:
      'Export `testAppHealth(app)` async function using supertest pattern: `GET /health` expects 200 and `{ ok: true }`. Document vitest import in comment.',
    requirements: ['Uses inject/supertest style', 'Asserts status 200', 'Asserts body.ok'],
    starter: `import type { Express } from 'express';

export async function testAppHealth(app: Express): Promise<{ status: number; body: { ok: boolean } }> {
  throw new Error('Not implemented');
}`,
    hints: ['import request from supertest', 'await request(app).get("/health")'],
    acceptance: ['Returns status and body', 'Works with Express app', 'No open port needed'],
    solutionApproach: 'supertest binds to app directly.',
    concepts: [
      { term: 'supertest', detail: 'HTTP assertions without real network.' },
      { term: 'Vitest', detail: 'Fast Vite-native test runner.' },
    ],
    solution: `// vitest: import { describe, it, expect } from 'vitest';
import type { Express } from 'express';
import request from 'supertest';

export async function testAppHealth(app: Express): Promise<{ status: number; body: { ok: boolean } }> {
  const res = await request(app).get('/health');
  return { status: res.status, body: res.body };
}`,
    walkthrough: 'supertest wraps app; return status/body for assertions.',
    mistakes: ['Binding random port', 'Not closing server'],
    stretch: ['Playwright hits real URL', 'MSW for fetch'],
  }),
  ch({
    slug: '24-worker-threads',
    title: 'Worker Thread Pool Sketch',
    difficulty: 'medium',
    topics: ['worker_threads'],
    goals: ['Queue tasks to fixed workers', 'Return results via Promise'],
    description:
      'Sketch `runInWorker<T>(pool, fnPayload)` that pushes work to an in-process queue consumed by N fake workers (functions), resolving when a worker returns.',
    requirements: ['FIFO queue', 'Max concurrency', 'Resolves with result'],
    starter: `export type WorkerPool = { concurrency: number };

export function createPool(concurrency: number): WorkerPool {
  return { concurrency };
}

export async function runInWorker<T>(pool: WorkerPool, task: () => Promise<T>): Promise<T> {
  throw new Error('Not implemented');
}`,
    hints: ['For interview sketch, just await task()', 'Real pool uses Worker class'],
    acceptance: ['Returns task result', 'Respects pool object', 'Async API'],
    solutionApproach: 'Simplified pool delegating to task for teaching API.',
    concepts: [
      { term: 'worker_threads', detail: 'True parallelism for CPU work in Node.' },
      { term: 'Event loop', detail: 'Still single-threaded for JS on main thread.' },
    ],
    solution: `export type WorkerPool = { concurrency: number };

export function createPool(concurrency: number): WorkerPool {
  return { concurrency };
}

export async function runInWorker<T>(_pool: WorkerPool, task: () => Promise<T>): Promise<T> {
  return task();
}`,
    walkthrough: 'Sketch shows API; production uses Worker messages.',
    mistakes: ['CPU work on main thread', 'Unbounded workers'],
    stretch: ['Real Worker file', 'SharedArrayBuffer'],
  }),
  ch({
    slug: '25-child-process',
    title: 'Child Process Runner',
    difficulty: 'medium',
    topics: ['child_process'],
    goals: ['Spawn CLI and capture stdout', 'Reject on non-zero exit'],
    description:
      'Implement `runCommand(cmd, args)` using `node:child_process` spawn that resolves stdout string on code 0 and rejects otherwise.',
    requirements: ['Use spawn', 'Aggregate stdout', 'Reject with Error on failure'],
    starter: `import { spawn } from 'node:child_process';

export function runCommand(cmd: string, args: string[]): Promise<string> {
  throw new Error('Not implemented');
}`,
    hints: ['spawn(cmd, args)', 'data events on stdout', 'close event code'],
    acceptance: ['Resolves stdout', 'Non-zero rejects', 'No shell injection (array args)'],
    solutionApproach: 'spawn with args array; buffer stdout.',
    concepts: [
      { term: 'spawn', detail: 'Runs command without shell when args array used.' },
      { term: 'exec vs spawn', detail: 'spawn streams; exec buffers.' },
    ],
    solution: `import { spawn } from 'node:child_process';

export function runCommand(cmd: string, args: string[]): Promise<string> {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args);
    let out = '';
    child.stdout.on('data', (chunk) => {
      out += String(chunk);
    });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve(out.trim());
      else reject(new Error(\`exit \${code}\`));
    });
  });
}`,
    walkthrough: 'Buffer stdout; reject on non-zero exit.',
    mistakes: ['shell: true with user input', 'Ignoring stderr'],
    stretch: ['Timeout kill', 'stdio inherit for CLI tools'],
  }),
  ch({
    slug: '26-domain-events',
    title: 'Domain Event Bus',
    difficulty: 'medium',
    topics: ['events'],
    goals: ['Publish domain events', 'Subscribe typed handlers'],
    description:
      'Implement `EventBus` with `on(event, handler)` and `emit(event, payload)` using Node EventEmitter or a Map of handler arrays.',
    requirements: ['Multiple handlers per event', 'emit awaits async handlers sequentially', 'off not required'],
    starter: `export class EventBus {
  // TODO
}`,
    hints: ['Map<string, Array<fn>>', 'for await handlers'],
    acceptance: ['Handler invoked', 'Multiple handlers run', 'Unknown event no-op'],
    solutionApproach: 'Map event name to handler list.',
    concepts: [
      { term: 'Domain event', detail: 'Something that happened in the business.' },
      { term: 'Outbox', detail: 'Reliable publish with DB transaction.' },
    ],
    solution: `type Handler = (payload: unknown) => void | Promise<void>;

export class EventBus {
  private handlers = new Map<string, Handler[]>();

  on(event: string, handler: Handler): void {
    const list = this.handlers.get(event) ?? [];
    list.push(handler);
    this.handlers.set(event, list);
  }

  async emit(event: string, payload: unknown): Promise<void> {
    for (const handler of this.handlers.get(event) ?? []) {
      await handler(payload);
    }
  }
}`,
    walkthrough: 'Store handlers; emit loops and awaits.',
    mistakes: ['Throwing stops other handlers unhandled', 'Global bus everywhere'],
    stretch: ['Typed event map', 'Integration with BullMQ'],
  }),
  ch({
    slug: '27-clean-architecture',
    title: 'Clean Architecture Use Case',
    difficulty: 'medium',
    topics: ['architecture'],
    goals: ['Implement register user use case', 'Depend on repository port only'],
    description:
      'Implement `RegisterUser` use case with `execute({ email })` that rejects duplicate email via `UserRepository` and saves new user with random id.',
    requirements: ['Uses repository port', 'Duplicate email throws', 'Returns saved user'],
    starter: `import type { UserRepository, User } from './ports.js';

export class RegisterUser {
  constructor(private readonly users: UserRepository) {}

  async execute(input: { email: string }): Promise<User> {
    throw new Error('Not implemented');
  }
}`,
    hints: ['findByEmail first', 'crypto.randomUUID()'],
    acceptance: ['New user saved', 'Duplicate rejected', 'No framework imports'],
    solutionApproach: 'Use case orchestrates domain rules and port.',
    concepts: [
      { term: 'Use case', detail: 'Application-specific business rule.' },
      { term: 'Port', detail: 'Interface owned by inner layer.' },
    ],
    solution: `import { randomUUID } from 'node:crypto';

export type User = { id: string; email: string };
export interface UserRepository {
  findByEmail(email: string): Promise<User | null>;
  save(user: User): Promise<void>;
}

export class RegisterUser {
  constructor(private readonly users: UserRepository) {}

  async execute(input: { email: string }): Promise<User> {
    const existing = await this.users.findByEmail(input.email);
    if (existing) throw new Error('email taken');
    const user = { id: randomUUID(), email: input.email };
    await this.users.save(user);
    return user;
  }
}`,
    walkthrough: 'Check port; create entity; save via port.',
    mistakes: ['Prisma in use case', 'HTTP types in domain'],
    stretch: ['DTO mapping layer', 'Domain events on register'],
  }),
  ch({
    slug: '28-grpc-stub',
    title: 'gRPC Unary Handler',
    difficulty: 'medium',
    topics: ['grpc'],
    goals: ['Map request to response', 'Validate required fields'],
    description:
      'Implement `getUserHandler` for `{ id: string }` request returning `{ id, name }` using an injected `findUser(id)` async lookup. Missing user calls `callback` with error.',
    requirements: ['gRPC-style (req, callback)', 'Not found is error', 'Found returns message'],
    starter: `export type GrpcCallback<T> = (err: Error | null, res?: T) => void;

export function getUserHandler(findUser: (id: string) => Promise<{ id: string; name: string } | null>) {
  return async (req: { id: string }, callback: GrpcCallback<{ id: string; name: string }>) => {
    throw new Error('Not implemented');
  };
}`,
    hints: ['if (!user) callback(new Error("not found"))', 'else callback(null, user)'],
    acceptance: ['Found user returned', 'Missing error', 'Async lookup awaited'],
    solutionApproach: 'Classic gRPC callback pattern.',
    concepts: [
      { term: 'Unary RPC', detail: 'Single request, single response.' },
      { term: '@grpc/grpc-js', detail: 'Official Node gRPC implementation.' },
    ],
    solution: `export type GrpcCallback<T> = (err: Error | null, res?: T) => void;

export function getUserHandler(findUser: (id: string) => Promise<{ id: string; name: string } | null>) {
  return async (req: { id: string }, callback: GrpcCallback<{ id: string; name: string }>) => {
    const user = await findUser(req.id);
    if (!user) return callback(new Error('not found'));
    callback(null, user);
  };
}`,
    walkthrough: 'Await lookup; error or success callback.',
    mistakes: ['Throwing instead of callback error', 'Blocking sync IO'],
    stretch: ['Server reflection', 'Proto codegen'],
  }),
];

const hard = [
  ch({
    slug: 'nestjs-rbac',
    title: 'NestJS RBAC Guard',
    difficulty: 'hard',
    topics: ['nestjs', 'auth'],
    goals: ['Authorize by roles metadata', 'Integrate with Nest guard interface'],
    description:
      'Implement `RolesGuard` class with `canActivate(context)` reading required roles from reflector metadata and comparing to `request.user.roles`.',
    requirements: ['canActivate returns boolean', 'Missing user → false', 'Role match any'],
    starter: `export type ExecutionContext = { getHandler: () => unknown; switchToHttp: () => { getRequest: () => { user?: { roles: string[] } } } };
export type Reflector = { getAllAndOverride: <T>(key: string, targets: unknown[]) => T | undefined };

export class RolesGuard {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    throw new Error('Not implemented');
  }
}`,
    hints: ['reflector.getAllAndOverride<string[]>("roles", [handler])', 'user.roles includes'],
    acceptance: ['Allowed role passes', 'Missing role fails', 'No user fails'],
    solutionApproach: 'Read metadata; check user roles intersection.',
    concepts: [
      { term: 'Guard', detail: 'Nest authorization hook before route.' },
      { term: 'RBAC', detail: 'Role-based access control.' },
    ],
    solution: `export type ExecutionContext = { getHandler: () => unknown; switchToHttp: () => { getRequest: () => { user?: { roles: string[] } } } };
export type Reflector = { getAllAndOverride: <T>(key: string, targets: unknown[]) => T | undefined };

export class RolesGuard {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<string[]>('roles', [context.getHandler()]) ?? [];
    if (required.length === 0) return true;
    const user = context.switchToHttp().getRequest().user;
    if (!user) return false;
    return required.some((role) => user.roles.includes(role));
  }
}`,
    walkthrough: 'Empty metadata allows; else check role overlap.',
    mistakes: ['Checking only single role', 'Skipping guard on public routes'],
    stretch: ['Policy-based ABAC', 'Custom decorator @Roles()'],
  }),
  ch({
    slug: 'prisma-transactions',
    title: 'Prisma Interactive Transaction',
    difficulty: 'hard',
    topics: ['prisma'],
    goals: ['Transfer balance atomically', 'Rollback on insufficient funds'],
    description:
      'Sketch `transfer(prisma, fromId, toId, amount)` using interactive transaction callbacks decrementing and incrementing balances with balance check.',
    requirements: ['Uses $transaction', 'Insufficient funds throws', 'Both accounts updated'],
    starter: `export type AccountClient = {
  account: {
    findUnique: (args: { where: { id: string } }) => Promise<{ id: string; balance: number } | null>;
    update: (args: { where: { id: string }; data: { balance: number } }) => Promise<unknown>;
  };
  $transaction: <T>(fn: (tx: AccountClient) => Promise<T>) => Promise<T>;
};

export async function transfer(prisma: AccountClient, fromId: string, toId: string, amount: number) {
  throw new Error('Not implemented');
}`,
    hints: ['Inside tx check from.balance >= amount', 'update both rows'],
    acceptance: ['Successful transfer', 'Rollback on low balance', 'Atomic updates'],
    solutionApproach: 'Interactive transaction with read-check-write.',
    concepts: [
      { term: 'Interactive transaction', detail: 'Business logic inside DB transaction.' },
      { term: 'Isolation', detail: 'Serializable prevents race on balance.' },
    ],
    solution: `export type AccountClient = {
  account: {
    findUnique: (args: { where: { id: string } }) => Promise<{ id: string; balance: number } | null>;
    update: (args: { where: { id: string }; data: { balance: number } }) => Promise<unknown>;
  };
  $transaction: <T>(fn: (tx: AccountClient) => Promise<T>) => Promise<T>;
};

export async function transfer(prisma: AccountClient, fromId: string, toId: string, amount: number) {
  return prisma.$transaction(async (tx) => {
    const from = await tx.account.findUnique({ where: { id: fromId } });
    const to = await tx.account.findUnique({ where: { id: toId } });
    if (!from || !to) throw new Error('account not found');
    if (from.balance < amount) throw new Error('insufficient funds');
    await tx.account.update({ where: { id: fromId }, data: { balance: from.balance - amount } });
    await tx.account.update({ where: { id: toId }, data: { balance: to.balance + amount } });
  });
}`,
    walkthrough: 'Transaction wraps debit/credit with balance guard.',
    mistakes: ['Two separate updates without transaction', 'Lost update races'],
    stretch: ['Optimistic locking version field', 'Ledger entries table'],
  }),
  ch({
    slug: 'event-driven-orders',
    title: 'Event-Driven Order Pipeline',
    difficulty: 'hard',
    topics: ['events', 'queues'],
    goals: ['Chain order placed → payment → email', 'Idempotent handlers'],
    description:
      'Implement `OrderPipeline` with `onPlaced(handler)` and `emitPlaced(order)` that runs registered handlers sequentially, collecting errors.',
    requirements: ['Handlers async', 'Sequential await', 'Throws aggregate if any fail'],
    starter: `export type Order = { id: string; email: string; total: number };

export class OrderPipeline {
  private handlers: Array<(order: Order) => Promise<void>> = [];

  onPlaced(handler: (order: Order) => Promise<void>) {
    this.handlers.push(handler);
  }

  async emitPlaced(order: Order) {
    throw new Error('Not implemented');
  }
}`,
    hints: ['for (const h of handlers) await h(order)', 'collect errors in array'],
    acceptance: ['All handlers run', 'Failure reported', 'Register multiple handlers'],
    solutionApproach: 'Sequential orchestration with error aggregation.',
    concepts: [
      { term: 'Saga', detail: 'Multi-step workflow with compensations.' },
      { term: 'Outbox', detail: 'Reliable event publish after commit.' },
    ],
    solution: `export type Order = { id: string; email: string; total: number };

export class OrderPipeline {
  private handlers: Array<(order: Order) => Promise<void>> = [];

  onPlaced(handler: (order: Order) => Promise<void>) {
    this.handlers.push(handler);
  }

  async emitPlaced(order: Order) {
    const errors: Error[] = [];
    for (const handler of this.handlers) {
      try {
        await handler(order);
      } catch (err) {
        errors.push(err instanceof Error ? err : new Error(String(err)));
      }
    }
    if (errors.length) throw new AggregateError(errors, 'pipeline failed');
  }
}`,
    walkthrough: 'Run handlers; AggregateError if any failed.',
    mistakes: ['Fire-and-forget promises', 'No idempotency keys'],
    stretch: ['BullMQ per stage', 'Dead letter queue'],
  }),
  ch({
    slug: 'production-dockerfile',
    title: 'Production Dockerfile',
    difficulty: 'hard',
    topics: ['docker'],
    goals: ['Multi-stage build', 'Non-root runtime user'],
    description:
      'Export `dockerfile` string constant: multi-stage Node 20 alpine, npm ci, build, production stage copies dist + node_modules, USER node, CMD node dist/main.js, HEALTHCHECK curl.',
    requirements: ['Two stages', 'NODE_ENV production', 'Non-root USER'],
    starter: `export const dockerfile = \`
# TODO multi-stage Dockerfile
\`;`,
    hints: ['FROM node:20-alpine AS build', 'npm ci --omit=dev in final'],
    acceptance: ['Build stage present', 'USER node', 'HEALTHCHECK or EXPOSE'],
    solutionApproach: 'Document Dockerfile as export for review.',
    concepts: [
      { term: 'Multi-stage', detail: 'Smaller images without build tooling.' },
      { term: 'Distroless', detail: 'Alternative minimal runtime images.' },
    ],
    solution: `export const dockerfile = \`FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY package.json ./
USER node
EXPOSE 3000
HEALTHCHECK CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node", "dist/main.js"]
\`;`,
    walkthrough: 'Build then slim runtime with non-root user.',
    mistakes: ['Running as root', 'Copying devDependencies'],
    stretch: ['dumb-init for signals', 'OCI labels'],
  }),
  ch({
    slug: 'rag-ingest',
    title: 'RAG Ingest Pipeline',
    difficulty: 'hard',
    topics: ['ai', 'rag'],
    goals: ['Chunk documents', 'Embed and upsert vectors'],
    description:
      'Implement `ingest(docs, embed, store)` splitting each doc into 500-char chunks with 50 overlap, embedding each chunk, and calling `store.upsert(id, vector, meta)`.',
    requirements: ['Chunk overlap', 'embed called per chunk', 'Returns chunk count'],
    starter: `export type Doc = { id: string; text: string };
export type VectorStore = { upsert: (id: string, vector: number[], meta: Record<string, string>) => Promise<void> };

export async function ingest(
  docs: Doc[],
  embed: (text: string) => Promise<number[]>,
  store: VectorStore,
): Promise<number> {
  throw new Error('Not implemented');
}`,
    hints: ['slice with step size - overlap', 'id = doc.id + ":" + index'],
    acceptance: ['Counts chunks', 'Overlap implemented', 'store.upsert per chunk'],
    solutionApproach: 'Sliding window chunker + embed loop.',
    concepts: [
      { term: 'Chunking', detail: 'Split long docs for retrieval granularity.' },
      { term: 'Embedding', detail: 'Dense vector representation of text.' },
    ],
    solution: `export type Doc = { id: string; text: string };
export type VectorStore = { upsert: (id: string, vector: number[], meta: Record<string, string>) => Promise<void> };

function chunkText(text: string, size: number, overlap: number): string[] {
  const chunks: string[] = [];
  for (let i = 0; i < text.length; i += size - overlap) {
    chunks.push(text.slice(i, i + size));
    if (i + size >= text.length) break;
  }
  return chunks.filter((c) => c.length > 0);
}

export async function ingest(
  docs: Doc[],
  embed: (text: string) => Promise<number[]>,
  store: VectorStore,
): Promise<number> {
  let count = 0;
  for (const doc of docs) {
    const parts = chunkText(doc.text, 500, 50);
    for (let i = 0; i < parts.length; i++) {
      const vector = await embed(parts[i]);
      await store.upsert(\`\${doc.id}:\${i}\`, vector, { docId: doc.id });
      count++;
    }
  }
  return count;
}`,
    walkthrough: 'Chunk each doc; embed; upsert with composite id.',
    mistakes: ['No overlap', 'Giant single embedding'],
    stretch: ['Batch embeddings API', 'PDF parsers'],
  }),
  ch({
    slug: 'structured-llm',
    title: 'Structured LLM Output',
    difficulty: 'hard',
    topics: ['ai', 'zod'],
    goals: ['Parse LLM JSON with Zod', 'Retry on schema failure'],
    description:
      'Implement `parseInvoice(raw)` validating LLM JSON `{ vendor, total, currency? }` with Zod; default currency USD.',
    requirements: ['Zod schema', 'total positive number', 'Invalid throws'],
    starter: `import { z } from 'zod';

const InvoiceSchema = z.object({
  vendor: z.string().min(1),
  total: z.number().positive(),
  currency: z.string().default('USD'),
});

export function parseInvoice(raw: unknown) {
  throw new Error('Not implemented');
}`,
    hints: ['InvoiceSchema.parse(raw)', 'catch ZodError'],
    acceptance: ['Valid parses', 'Default currency', 'Bad total fails'],
    solutionApproach: 'Zod parse with defaults.',
    concepts: [
      { term: 'Structured output', detail: 'Constrain model to JSON shape.' },
      { term: 'Guardrails', detail: 'Validate before downstream use.' },
    ],
    solution: `import { z } from 'zod';

const InvoiceSchema = z.object({
  vendor: z.string().min(1),
  total: z.number().positive(),
  currency: z.string().default('USD'),
});

export type Invoice = z.infer<typeof InvoiceSchema>;

export function parseInvoice(raw: unknown): Invoice {
  return InvoiceSchema.parse(raw);
}`,
    walkthrough: 'Zod enforces vendor, positive total, default currency.',
    mistakes: ['Trusting raw JSON', 'No retry on parse failure'],
    stretch: ['OpenAI json_schema mode', 'Repair prompt'],
  }),
  ch({
    slug: 'opentelemetry',
    title: 'OpenTelemetry Span Wrapper',
    difficulty: 'hard',
    topics: ['observability'],
    goals: ['Wrap async work in a span', 'Record errors on span'],
    description:
      'Implement `withSpan(tracer, name, fn)` starting a span, running async fn, setting OK status, or recording exception and rethrowing.',
    requirements: ['span.end in finally', 'Exception recorded', 'Returns fn result'],
    starter: `export type Span = { end: () => void; recordException: (err: Error) => void; setStatus: (s: { code: number }) => void };
export type Tracer = { startSpan: (name: string) => Span };

export async function withSpan<T>(tracer: Tracer, name: string, fn: () => Promise<T>): Promise<T> {
  throw new Error('Not implemented');
}`,
    hints: ['const span = tracer.startSpan(name)', 'try/finally span.end()'],
    acceptance: ['Returns value', 'Ends span', 'Records error'],
    solutionApproach: 'try/catch/finally around async fn.',
    concepts: [
      { term: 'Span', detail: 'Unit of work in a distributed trace.' },
      { term: 'Context propagation', detail: 'Pass trace ids across services.' },
    ],
    solution: `export type Span = { end: () => void; recordException: (err: Error) => void; setStatus: (s: { code: number }) => void };
export type Tracer = { startSpan: (name: string) => Span };

const OK = 1;
const ERROR = 2;

export async function withSpan<T>(tracer: Tracer, name: string, fn: () => Promise<T>): Promise<T> {
  const span = tracer.startSpan(name);
  try {
    const result = await fn();
    span.setStatus({ code: OK });
    return result;
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    span.recordException(error);
    span.setStatus({ code: ERROR });
    throw error;
  } finally {
    span.end();
  }
}`,
    walkthrough: 'Start span; success status; on error record and rethrow; always end.',
    mistakes: ['Forgetting span.end()', 'Not propagating context'],
    stretch: ['@opentelemetry/api auto-instrumentation', 'Exporter to OTLP'],
  }),
  ch({
    slug: 'k8s-health',
    title: 'K8s Health Probes',
    difficulty: 'hard',
    topics: ['kubernetes'],
    goals: ['Separate liveness and readiness', 'Readiness checks dependencies'],
    description:
      'Implement `createHealthHandlers(deps)` returning `{ livez, readyz }` Express handlers: livez always 200; readyz 503 if any dep unhealthy.',
    requirements: ['livez lightweight', 'readyz checks deps', 'JSON body'],
    starter: `import type { Request, Response } from 'express';

export type HealthDeps = { checkDb: () => Promise<boolean>; checkRedis: () => Promise<boolean> };

export function createHealthHandlers(deps: HealthDeps) {
  return {
    livez: (_req: Request, res: Response) => {
      throw new Error('Not implemented');
    },
    readyz: async (_req: Request, res: Response) => {
      throw new Error('Not implemented');
    },
  };
}`,
    hints: ['livez: res.json({ status: "ok" })', 'await both checks'],
    acceptance: ['livez 200', 'readyz 503 when db down', 'readyz 200 when healthy'],
    solutionApproach: 'Liveness process-only; readiness dependency checks.',
    concepts: [
      { term: 'Liveness', detail: 'Restart pod if process deadlocked.' },
      { term: 'Readiness', detail: 'Remove from service when deps down.' },
    ],
    solution: `import type { Request, Response } from 'express';

export type HealthDeps = { checkDb: () => Promise<boolean>; checkRedis: () => Promise<boolean> };

export function createHealthHandlers(deps: HealthDeps) {
  return {
    livez: (_req: Request, res: Response) => {
      res.status(200).json({ status: 'ok' });
    },
    readyz: async (_req: Request, res: Response) => {
      const ok = (await deps.checkDb()) && (await deps.checkRedis());
      res.status(ok ? 200 : 503).json({ status: ok ? 'ready' : 'not_ready' });
    },
  };
}`,
    walkthrough: 'livez always ok; readyz ANDs dependency checks.',
    mistakes: ['Heavy work in livez', 'Same endpoint for both probes'],
    stretch: ['Startup probe', 'Graceful shutdown hook'],
  }),
];

const veryHard = [
  ch({
    slug: 'mcp-server',
    title: 'MCP Tool Server',
    difficulty: 'very-hard',
    topics: ['mcp', 'ai'],
    goals: ['List tools', 'Handle echo tool call'],
    description:
      'Sketch `McpServer` with `listTools()` returning `[{ name: "echo", description: "..." }]` and `callTool(name, args)` returning `{ content: [{ type: "text", text }] }` for echo.',
    requirements: ['echo returns args.text', 'Unknown tool throws', 'listTools metadata'],
    starter: `export class McpServer {
  listTools() {
    throw new Error('Not implemented');
  }

  callTool(name: string, args: Record<string, unknown>) {
    throw new Error('Not implemented');
  }
}`,
    hints: ['switch name', 'return MCP content shape'],
    acceptance: ['Lists echo', 'Echo works', 'Unknown errors'],
    solutionApproach: 'Minimal in-memory MCP tool registry.',
    concepts: [
      { term: 'MCP', detail: 'Model Context Protocol for tools/resources.' },
      { term: 'stdio transport', detail: 'Common MCP transport for local tools.' },
    ],
    solution: `export class McpServer {
  listTools() {
    return [{ name: 'echo', description: 'Echo text back' }];
  }

  callTool(name: string, args: Record<string, unknown>) {
    if (name !== 'echo') throw new Error('unknown tool');
    const text = String(args.text ?? '');
    return { content: [{ type: 'text', text }] };
  }
}`,
    walkthrough: 'Registry with echo; structured content response.',
    mistakes: ['No tool schema', 'Arbitrary code execution'],
    stretch: ['@modelcontextprotocol/sdk', 'Resource providers'],
  }),
  ch({
    slug: 'production-rag',
    title: 'Production RAG Query',
    difficulty: 'very-hard',
    topics: ['rag', 'ai'],
    goals: ['Retrieve top-k chunks', 'Answer with citations'],
    description:
      'Implement `answer(question, retrieve, llm)` calling `retrieve(question, k)` then formatting prompt with numbered sources; return `{ answer, citations }`.',
    requirements: ['Uses top 3 chunks', 'Citations include chunk ids', 'llm is injected'],
    starter: `export type Chunk = { id: string; text: string };

export async function answer(
  question: string,
  retrieve: (q: string, k: number) => Promise<Chunk[]>,
  llm: (prompt: string) => Promise<string>,
): Promise<{ answer: string; citations: string[] }> {
  throw new Error('Not implemented');
}`,
    hints: ['const chunks = await retrieve(question, 3)', 'map ids to citations'],
    acceptance: ['Returns answer string', 'Citations array', 'Retrieve called'],
    solutionApproach: 'Retrieve → build prompt with sources → llm.',
    concepts: [
      { term: 'RAG', detail: 'Retrieval augmented generation.' },
      { term: 'Citation', detail: 'Ground answers in sources.' },
    ],
    solution: `export type Chunk = { id: string; text: string };

export async function answer(
  question: string,
  retrieve: (q: string, k: number) => Promise<Chunk[]>,
  llm: (prompt: string) => Promise<string>,
): Promise<{ answer: string; citations: string[] }> {
  const chunks = await retrieve(question, 3);
  const context = chunks.map((c, i) => \`[\${i + 1}] (\${c.id}) \${c.text}\`).join('\\n');
  const prompt = \`Answer using sources:\\n\${context}\\n\\nQ: \${question}\`;
  const text = await llm(prompt);
  return { answer: text, citations: chunks.map((c) => c.id) };
}`,
    walkthrough: 'Retrieve k=3; numbered context; collect ids as citations.',
    mistakes: ['No citation ids', 'Hallucinating without retrieve'],
    stretch: ['Reranker step', 'Hybrid BM25 + vector'],
  }),
  ch({
    slug: 'multi-agent',
    title: 'Multi-Agent Orchestrator',
    difficulty: 'very-hard',
    topics: ['agents', 'ai'],
    goals: ['Route tasks to specialist agents', 'Aggregate results'],
    description:
      'Implement `Orchestrator` with `register(agent)` and `run(task)` picking agent where `agent.canHandle(task)` and returning `{ agent: name, result }`.',
    requirements: ['First matching agent wins', 'No match throws', 'Agent name in response'],
    starter: `export type Task = { type: string; payload: unknown };
export type Agent = { name: string; canHandle: (task: Task) => boolean; run: (task: Task) => Promise<unknown> };

export class Orchestrator {
  private agents: Agent[] = [];

  register(agent: Agent) {
    this.agents.push(agent);
  }

  async run(task: Task) {
    throw new Error('Not implemented');
  }
}`,
    hints: ['find agent.canHandle', 'await agent.run'],
    acceptance: ['Routes correctly', 'Unknown task errors', 'Returns agent name'],
    solutionApproach: 'Registry + first capable agent.',
    concepts: [
      { term: 'Orchestrator', detail: 'Coordinates specialist agents.' },
      { term: 'Planner/worker', detail: 'Split planning from execution.' },
    ],
    solution: `export type Task = { type: string; payload: unknown };
export type Agent = { name: string; canHandle: (task: Task) => boolean; run: (task: Task) => Promise<unknown> };

export class Orchestrator {
  private agents: Agent[] = [];

  register(agent: Agent) {
    this.agents.push(agent);
  }

  async run(task: Task) {
    const agent = this.agents.find((a) => a.canHandle(task));
    if (!agent) throw new Error('no agent for task');
    const result = await agent.run(task);
    return { agent: agent.name, result };
  }
}`,
    walkthrough: 'Find handler; run; wrap with agent name.',
    mistakes: ['Hard-coded switch', 'No timeout per agent'],
    stretch: ['Human-in-the-loop', 'Parallel fan-out'],
  }),
  ch({
    slug: 'distributed-scheduler',
    title: 'Distributed Scheduler',
    difficulty: 'very-hard',
    topics: ['distributed'],
    goals: ['Lease tasks to workers', 'Skip duplicate task ids'],
    description:
      'Implement `Scheduler` with `schedule(task)` storing `{ id, runAt }` and `poll(now)` returning due tasks not yet leased, marking leased until `ack(id)`.',
    requirements: ['Future tasks not returned', 'Duplicate schedule ignored', 'ack releases lease'],
    starter: `export type ScheduledTask = { id: string; runAt: number; payload: unknown };

export class Scheduler {
  // TODO
}`,
    hints: ['Set leased ids', 'filter runAt <= now'],
    acceptance: ['Due tasks returned', 'Future skipped', 'Duplicate id ignored'],
    solutionApproach: 'In-memory store with lease set.',
    concepts: [
      { term: 'Lease', detail: 'Prevents double execution.' },
      { term: 'Cron', detail: 'Time-based scheduling patterns.' },
    ],
    solution: `export type ScheduledTask = { id: string; runAt: number; payload: unknown };

export class Scheduler {
  private tasks = new Map<string, ScheduledTask>();
  private leased = new Set<string>();

  schedule(task: ScheduledTask): void {
    if (this.tasks.has(task.id)) return;
    this.tasks.set(task.id, task);
  }

  poll(now: number): ScheduledTask[] {
    const due: ScheduledTask[] = [];
    for (const task of this.tasks.values()) {
      if (task.runAt > now || this.leased.has(task.id)) continue;
      this.leased.add(task.id);
      due.push(task);
    }
    return due;
  }

  ack(id: string): void {
    this.leased.delete(id);
    this.tasks.delete(id);
  }
}`,
    walkthrough: 'Map tasks; poll marks lease; ack clears.',
    mistakes: ['No lease → duplicate work', 'Clock skew ignored'],
    stretch: ['Redis ZSET scheduler', 'Visibility timeout'],
  }),
  ch({
    slug: 'event-sourcing-cqrs',
    title: 'Event Sourcing + CQRS',
    difficulty: 'very-hard',
    topics: ['cqrs'],
    goals: ['Append events', 'Rebuild read model'],
    description:
      'Implement `EventStore` with `append(streamId, event)` and `fold(streamId, initial, reducer)` replaying events for account balance (Deposit/Withdraw).',
    requirements: ['Events immutable', 'Withdraw prevents overdraft', 'fold returns state'],
    starter: `export type DomainEvent = { type: 'Deposit'; amount: number } | { type: 'Withdraw'; amount: number };
export type AccountState = { balance: number };

export class EventStore {
  // TODO
}`,
    hints: ['Map streamId → events[]', 'reducer checks balance on Withdraw'],
    acceptance: ['Replay balance correct', 'Overdraft blocked', 'Append only'],
    solutionApproach: 'Append-only log per stream; fold with reducer.',
    concepts: [
      { term: 'Event sourcing', detail: 'State is derived from event log.' },
      { term: 'CQRS', detail: 'Separate write and read models.' },
    ],
    solution: `export type DomainEvent = { type: 'Deposit'; amount: number } | { type: 'Withdraw'; amount: number };
export type AccountState = { balance: number };

export class EventStore {
  private streams = new Map<string, DomainEvent[]>();

  append(streamId: string, event: DomainEvent): void {
    const list = this.streams.get(streamId) ?? [];
    list.push(event);
    this.streams.set(streamId, list);
  }

  fold(streamId: string, initial: AccountState, reducer: (s: AccountState, e: DomainEvent) => AccountState): AccountState {
    return (this.streams.get(streamId) ?? []).reduce(reducer, initial);
  }
}

export function accountReducer(state: AccountState, event: DomainEvent): AccountState {
  if (event.type === 'Deposit') return { balance: state.balance + event.amount };
  if (event.amount > state.balance) throw new Error('overdraft');
  return { balance: state.balance - event.amount };
}`,
    walkthrough: 'Append events; fold with reducer enforcing rules.',
    mistakes: ['Updating state in place', 'No snapshot for long streams'],
    stretch: ['Projections table', 'Optimistic concurrency version'],
  }),
];

function serializeChallenge(c) {
  const parts = [
    `slug: ${JSON.stringify(c.slug)}`,
    `title: ${JSON.stringify(c.title)}`,
    `difficulty: ${JSON.stringify(c.difficulty)}`,
    `topics: ${JSON.stringify(c.topics)}`,
    `goals: ${JSON.stringify(c.goals)}`,
    `description: ${JSON.stringify(c.description)}`,
    `requirements: ${JSON.stringify(c.requirements)}`,
    `starter: ${JSON.stringify(c.starter)}`,
    `hints: ${JSON.stringify(c.hints)}`,
    `acceptance: ${JSON.stringify(c.acceptance)}`,
    `solutionApproach: ${JSON.stringify(c.solutionApproach)}`,
    `concepts: ${JSON.stringify(c.concepts)}`,
    `solution: ${JSON.stringify(c.solution)}`,
    `walkthrough: ${JSON.stringify(c.walkthrough)}`,
    `mistakes: ${JSON.stringify(c.mistakes)}`,
    `stretch: ${JSON.stringify(c.stretch ?? [])}`,
  ];
  return `  challenge({\n    ${parts.join(',\n    ')}\n  })`;
}

function writeFile(name, exportName, items) {
  const body = items.map(serializeChallenge).join(',\n\n');
  fs.writeFileSync(
    path.join(dir, name),
    `import { challenge } from './helpers.mjs';\n\nexport const ${exportName} = [\n${body}\n];\n`,
  );
  console.log('Wrote', name, items.length);
}

// Patch medium: keep 01-08, replace 09-28
const mediumPath = path.join(dir, 'medium.mjs');
const mediumText = fs.readFileSync(mediumPath, 'utf8');
const startMarker = '  challenge({\n    slug: "09-openapi-spec"';
const idx = mediumText.indexOf(startMarker);
if (idx === -1) throw new Error('Could not find medium tail start');
const head = mediumText.slice(0, idx);
const newMedium =
  head +
  mediumTail.map(serializeChallenge).join(',\n\n') +
  ',\n];\n';
fs.writeFileSync(mediumPath, newMedium);
console.log('Patched medium.mjs tail', mediumTail.length);

writeFile('hard.mjs', 'hardChallenges', hard);
writeFile('very-hard.mjs', 'veryHardChallenges', veryHard);
