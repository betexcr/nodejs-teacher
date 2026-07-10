import { challenge } from './helpers.mjs';

export const mediumChallenges = [
  challenge({
    slug: "01-express-crud",
    title: "Express CRUD Router",
    difficulty: "medium",
    topics: ["express", "rest"],
    goals: ["Implement Express CRUD router", "Keep the core pattern clear and testable"],
    description: "Build a focused Express CRUD router for Node.js interviews. Prefer a small, readable module over a full app scaffold.",
    requirements: ["TypeScript or modern ESM", "Clear exports for the core API", "Handle the happy path and one failure mode"],
    starter: `import { Router } from 'express';

export type Item = { id: string; name: string };

export function createItemsRouter(store: Map<string, Item>) {
  const router = Router();
  // TODO: GET / POST / GET /:id PUT /:id DELETE /:id
  return router;
}`,
    hints: ["Keep modules small", "Prefer dependency injection for testability", "Document assumptions in comments"],
    acceptance: ["Core Express CRUD router works", "Failure path is explicit", "Exports are usable from tests"],
    solutionApproach: "Isolate the Express CRUD router behind a clear function or class API, then wire minimal surrounding code.",
    concepts: [{ term: "Express", detail: "Core idea behind Express CRUD router." }, { term: "Testability", detail: "Pure-ish boundaries make interview solutions easier to verify." }],
    solution: `import { Router } from 'express';

export type Item = { id: string; name: string };

export function createItemsRouter(store: Map<string, Item>) {
  const router = Router();
  router.get('/', (_req, res) => res.json([...store.values()]));
  router.post('/', (req, res) => {
    const item = { id: crypto.randomUUID(), name: String(req.body?.name ?? '') };
    if (!item.name) return res.status(400).json({ error: 'name required' });
    store.set(item.id, item);
    res.status(201).json(item);
  });
  router.get('/:id', (req, res) => {
    const item = store.get(req.params.id);
    if (!item) return res.status(404).json({ error: 'not found' });
    res.json(item);
  });
  router.put('/:id', (req, res) => {
    const item = store.get(req.params.id);
    if (!item) return res.status(404).json({ error: 'not found' });
    item.name = String(req.body?.name ?? item.name);
    res.json(item);
  });
  router.delete('/:id', (req, res) => {
    if (!store.delete(req.params.id)) return res.status(404).json({ error: 'not found' });
    res.status(204).end();
  });
  return router;
}`,
    walkthrough: "The solution centers the Express CRUD router and keeps I/O at the edges.",
    mistakes: ["Overbuilding a full framework app", "Hiding errors silently"],
    stretch: ["Add integration tests", "Extract config via env"],
  }),

  challenge({
    slug: "02-fastify-plugin",
    title: "Fastify Plugin",
    difficulty: "medium",
    topics: ["fastify", "plugins"],
    goals: ["Implement Fastify plugin with encapsulation", "Keep the core pattern clear and testable"],
    description: "Build a focused Fastify plugin with encapsulation for Node.js interviews. Prefer a small, readable module over a full app scaffold.",
    requirements: ["TypeScript or modern ESM", "Clear exports for the core API", "Handle the happy path and one failure mode"],
    starter: `import type { FastifyPluginAsync } from 'fastify';

export const healthPlugin: FastifyPluginAsync = async (app) => {
  // TODO: GET /health -> { ok: true }
};
`,
    hints: ["Keep modules small", "Prefer dependency injection for testability", "Document assumptions in comments"],
    acceptance: ["Core Fastify plugin with encapsulation works", "Failure path is explicit", "Exports are usable from tests"],
    solutionApproach: "Isolate the Fastify plugin with encapsulation behind a clear function or class API, then wire minimal surrounding code.",
    concepts: [{ term: "Fastify", detail: "Core idea behind Fastify plugin with encapsulation." }, { term: "Testability", detail: "Pure-ish boundaries make interview solutions easier to verify." }],
    solution: `import type { FastifyPluginAsync } from 'fastify';

export const healthPlugin: FastifyPluginAsync = async (app) => {
  app.get('/health', async () => ({ ok: true }));
};
`,
    walkthrough: "The solution centers the Fastify plugin with encapsulation and keeps I/O at the edges.",
    mistakes: ["Overbuilding a full framework app", "Hiding errors silently"],
    stretch: ["Add integration tests", "Extract config via env"],
  }),

  challenge({
    slug: "03-nestjs-module",
    title: "NestJS Module Sketch",
    difficulty: "medium",
    topics: ["nestjs"],
    goals: ["Implement NestJS provider + controller sketch", "Keep the core pattern clear and testable"],
    description: "Build a focused NestJS provider + controller sketch for Node.js interviews. Prefer a small, readable module over a full app scaffold.",
    requirements: ["TypeScript or modern ESM", "Clear exports for the core API", "Handle the happy path and one failure mode"],
    starter: `// Sketch without full Nest runtime — implement plain classes Nest would wire.
export class UsersService {
  findAll(): { id: string; email: string }[] {
    throw new Error('Not implemented');
  }
}
export class UsersController {
  constructor(private readonly users: UsersService) {}
  list() {
    throw new Error('Not implemented');
  }
}
`,
    hints: ["Keep modules small", "Prefer dependency injection for testability", "Document assumptions in comments"],
    acceptance: ["Core NestJS provider + controller sketch works", "Failure path is explicit", "Exports are usable from tests"],
    solutionApproach: "Isolate the NestJS provider + controller sketch behind a clear function or class API, then wire minimal surrounding code.",
    concepts: [{ term: "NestJS", detail: "Core idea behind NestJS provider + controller sketch." }, { term: "Testability", detail: "Pure-ish boundaries make interview solutions easier to verify." }],
    solution: `export class UsersService {
  findAll(): { id: string; email: string }[] {
    return [{ id: '1', email: 'ada@example.com' }];
  }
}
export class UsersController {
  constructor(private readonly users: UsersService) {}
  list() {
    return this.users.findAll();
  }
}
`,
    walkthrough: "The solution centers the NestJS provider + controller sketch and keeps I/O at the edges.",
    mistakes: ["Overbuilding a full framework app", "Hiding errors silently"],
    stretch: ["Add integration tests", "Extract config via env"],
  }),

  challenge({
    slug: "04-prisma-queries",
    title: "Prisma Query Helpers",
    difficulty: "medium",
    topics: ["prisma", "sql"],
    goals: ["Implement Prisma-style repository helpers", "Keep the core pattern clear and testable"],
    description: "Build a focused Prisma-style repository helpers for Node.js interviews. Prefer a small, readable module over a full app scaffold.",
    requirements: ["TypeScript or modern ESM", "Clear exports for the core API", "Handle the happy path and one failure mode"],
    starter: `export type User = { id: string; email: string; deletedAt: Date | null };
export type PrismaLike = {
  user: {
    findMany: (args?: object) => Promise<User[]>;
    findUnique: (args: object) => Promise<User | null>;
  };
};

export async function listActiveUsers(db: PrismaLike): Promise<User[]> {
  throw new Error('Not implemented');
}
`,
    hints: ["Keep modules small", "Prefer dependency injection for testability", "Document assumptions in comments"],
    acceptance: ["Core Prisma-style repository helpers works", "Failure path is explicit", "Exports are usable from tests"],
    solutionApproach: "Isolate the Prisma-style repository helpers behind a clear function or class API, then wire minimal surrounding code.",
    concepts: [{ term: "Prisma-style", detail: "Core idea behind Prisma-style repository helpers." }, { term: "Testability", detail: "Pure-ish boundaries make interview solutions easier to verify." }],
    solution: `export type User = { id: string; email: string; deletedAt: Date | null };
export type PrismaLike = {
  user: {
    findMany: (args?: object) => Promise<User[]>;
    findUnique: (args: object) => Promise<User | null>;
  };
};

export async function listActiveUsers(db: PrismaLike): Promise<User[]> {
  return db.user.findMany({ where: { deletedAt: null }, orderBy: { email: 'asc' } });
}
`,
    walkthrough: "The solution centers the Prisma-style repository helpers and keeps I/O at the edges.",
    mistakes: ["Overbuilding a full framework app", "Hiding errors silently"],
    stretch: ["Add integration tests", "Extract config via env"],
  }),

  challenge({
    slug: "05-mongoose-model",
    title: "Mongoose Model Shape",
    difficulty: "medium",
    topics: ["mongodb", "mongoose"],
    goals: ["Implement Mongoose-like schema validation", "Keep the core pattern clear and testable"],
    description: "Build a focused Mongoose-like schema validation for Node.js interviews. Prefer a small, readable module over a full app scaffold.",
    requirements: ["TypeScript or modern ESM", "Clear exports for the core API", "Handle the happy path and one failure mode"],
    starter: `export type UserDoc = { email: string; role: 'user' | 'admin' };
export function validateUser(input: unknown): UserDoc {
  throw new Error('Not implemented');
}
`,
    hints: ["Keep modules small", "Prefer dependency injection for testability", "Document assumptions in comments"],
    acceptance: ["Core Mongoose-like schema validation works", "Failure path is explicit", "Exports are usable from tests"],
    solutionApproach: "Isolate the Mongoose-like schema validation behind a clear function or class API, then wire minimal surrounding code.",
    concepts: [{ term: "Mongoose-like", detail: "Core idea behind Mongoose-like schema validation." }, { term: "Testability", detail: "Pure-ish boundaries make interview solutions easier to verify." }],
    solution: `export type UserDoc = { email: string; role: 'user' | 'admin' };
export function validateUser(input: unknown): UserDoc {
  if (!input || typeof input !== 'object') throw new Error('invalid');
  const r = input as Record<string, unknown>;
  if (typeof r.email !== 'string' || !r.email.includes('@')) throw new Error('email');
  if (r.role !== 'user' && r.role !== 'admin') throw new Error('role');
  return { email: r.email, role: r.role };
}
`,
    walkthrough: "The solution centers the Mongoose-like schema validation and keeps I/O at the edges.",
    mistakes: ["Overbuilding a full framework app", "Hiding errors silently"],
    stretch: ["Add integration tests", "Extract config via env"],
  }),

  challenge({
    slug: "06-redis-cache",
    title: "Redis Cache Wrapper",
    difficulty: "medium",
    topics: ["redis", "caching"],
    goals: ["Implement cache-aside getOrSet", "Keep the core pattern clear and testable"],
    description: "Build a focused cache-aside getOrSet for Node.js interviews. Prefer a small, readable module over a full app scaffold.",
    requirements: ["TypeScript or modern ESM", "Clear exports for the core API", "Handle the happy path and one failure mode"],
    starter: `export type RedisLike = {
  get: (k: string) => Promise<string | null>;
  set: (k: string, v: string, mode: 'EX', ttl: number) => Promise<unknown>;
};

export async function getOrSet<T>(
  redis: RedisLike,
  key: string,
  ttlSec: number,
  loader: () => Promise<T>,
): Promise<T> {
  throw new Error('Not implemented');
}
`,
    hints: ["Keep modules small", "Prefer dependency injection for testability", "Document assumptions in comments"],
    acceptance: ["Core cache-aside getOrSet works", "Failure path is explicit", "Exports are usable from tests"],
    solutionApproach: "Isolate the cache-aside getOrSet behind a clear function or class API, then wire minimal surrounding code.",
    concepts: [{ term: "cache-aside", detail: "Core idea behind cache-aside getOrSet." }, { term: "Testability", detail: "Pure-ish boundaries make interview solutions easier to verify." }],
    solution: `export type RedisLike = {
  get: (k: string) => Promise<string | null>;
  set: (k: string, v: string, mode: 'EX', ttl: number) => Promise<unknown>;
};

export async function getOrSet<T>(
  redis: RedisLike,
  key: string,
  ttlSec: number,
  loader: () => Promise<T>,
): Promise<T> {
  const hit = await redis.get(key);
  if (hit != null) return JSON.parse(hit) as T;
  const value = await loader();
  await redis.set(key, JSON.stringify(value), 'EX', ttlSec);
  return value;
}
`,
    walkthrough: "The solution centers the cache-aside getOrSet and keeps I/O at the edges.",
    mistakes: ["Overbuilding a full framework app", "Hiding errors silently"],
    stretch: ["Add integration tests", "Extract config via env"],
  }),

  challenge({
    slug: "07-jwt-middleware",
    title: "JWT Auth Middleware",
    difficulty: "medium",
    topics: ["auth", "jwt"],
    goals: ["Implement Express JWT middleware", "Keep the core pattern clear and testable"],
    description: "Build a focused Express JWT middleware for Node.js interviews. Prefer a small, readable module over a full app scaffold.",
    requirements: ["TypeScript or modern ESM", "Clear exports for the core API", "Handle the happy path and one failure mode"],
    starter: `import type { Request, Response, NextFunction } from 'express';

export function requireAuth(verify: (token: string) => { sub: string }) {
  return (req: Request, res: Response, next: NextFunction) => {
    // TODO Authorization: Bearer <token>
    next();
  };
}
`,
    hints: ["Keep modules small", "Prefer dependency injection for testability", "Document assumptions in comments"],
    acceptance: ["Core Express JWT middleware works", "Failure path is explicit", "Exports are usable from tests"],
    solutionApproach: "Isolate the Express JWT middleware behind a clear function or class API, then wire minimal surrounding code.",
    concepts: [{ term: "Express", detail: "Core idea behind Express JWT middleware." }, { term: "Testability", detail: "Pure-ish boundaries make interview solutions easier to verify." }],
    solution: `import type { Request, Response, NextFunction } from 'express';

export function requireAuth(verify: (token: string) => { sub: string }) {
  return (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      res.status(401).json({ error: 'unauthorized' });
      return;
    }
    try {
      const payload = verify(header.slice(7));
      (req as Request & { userId?: string }).userId = payload.sub;
      next();
    } catch {
      res.status(401).json({ error: 'invalid token' });
    }
  };
}
`,
    walkthrough: "The solution centers the Express JWT middleware and keeps I/O at the edges.",
    mistakes: ["Overbuilding a full framework app", "Hiding errors silently"],
    stretch: ["Add integration tests", "Extract config via env"],
  }),

  challenge({
    slug: "08-refresh-tokens",
    title: "Refresh Token Rotation",
    difficulty: "medium",
    topics: ["auth"],
    goals: ["Implement refresh token store rotation", "Keep the core pattern clear and testable"],
    description: "Build a focused refresh token store rotation for Node.js interviews. Prefer a small, readable module over a full app scaffold.",
    requirements: ["TypeScript or modern ESM", "Clear exports for the core API", "Handle the happy path and one failure mode"],
    starter: `export type TokenStore = {
  get: (refresh: string) => Promise<string | null>;
  set: (refresh: string, userId: string) => Promise<void>;
  del: (refresh: string) => Promise<void>;
};

export async function rotateRefresh(
  store: TokenStore,
  oldToken: string,
  issue: (userId: string) => string,
): Promise<string> {
  throw new Error('Not implemented');
}
`,
    hints: ["Keep modules small", "Prefer dependency injection for testability", "Document assumptions in comments"],
    acceptance: ["Core refresh token store rotation works", "Failure path is explicit", "Exports are usable from tests"],
    solutionApproach: "Isolate the refresh token store rotation behind a clear function or class API, then wire minimal surrounding code.",
    concepts: [{ term: "refresh", detail: "Core idea behind refresh token store rotation." }, { term: "Testability", detail: "Pure-ish boundaries make interview solutions easier to verify." }],
    solution: `export type TokenStore = {
  get: (refresh: string) => Promise<string | null>;
  set: (refresh: string, userId: string) => Promise<void>;
  del: (refresh: string) => Promise<void>;
};

export async function rotateRefresh(
  store: TokenStore,
  oldToken: string,
  issue: (userId: string) => string,
): Promise<string> {
  const userId = await store.get(oldToken);
  if (!userId) throw new Error('invalid refresh');
  await store.del(oldToken);
  const next = issue(userId);
  await store.set(next, userId);
  return next;
}
`,
    walkthrough: "The solution centers the refresh token store rotation and keeps I/O at the edges.",
    mistakes: ["Overbuilding a full framework app", "Hiding errors silently"],
    stretch: ["Add integration tests", "Extract config via env"],
  }),

  challenge({
    slug: "09-openapi-spec",
    title: "OpenAPI Route Meta",
    difficulty: "medium",
    topics: ["openapi","express"],
    goals: ["Attach OpenAPI metadata to routes","Generate a minimal spec object"],
    description: "Implement `defineRoute(meta)` returning `{ meta, handler }` and `buildOpenApiSpec(routes)` that outputs OpenAPI 3 paths from route metadata.",
    requirements: ["Paths keyed by meta.method + meta.path","Include operationId and summary","Skip routes without meta"],
    starter: "export type RouteMeta = { method: 'get' | 'post'; path: string; operationId: string; summary: string };\n\nexport type Route = { meta?: RouteMeta; handler: () => void };\n\nexport function defineRoute(meta: RouteMeta, handler: () => void): Route {\n  throw new Error('Not implemented');\n}\n\nexport function buildOpenApiSpec(routes: Route[]): Record<string, unknown> {\n  throw new Error('Not implemented');\n}",
    hints: ["OpenAPI paths object nests by path then method","Lowercase HTTP verbs in spec"],
    acceptance: ["Spec includes defined routes","operationId present","Unknown routes ignored"],
    solutionApproach: "Wrap handlers with meta; reduce routes into openapi.paths.",
    concepts: [{"term":"OpenAPI","detail":"Machine-readable API contract for docs and clients."},{"term":"operationId","detail":"Stable identifier for codegen and tests."}],
    solution: "export type RouteMeta = { method: 'get' | 'post'; path: string; operationId: string; summary: string };\nexport type Route = { meta?: RouteMeta; handler: () => void };\n\nexport function defineRoute(meta: RouteMeta, handler: () => void): Route {\n  return { meta, handler };\n}\n\nexport function buildOpenApiSpec(routes: Route[]): Record<string, unknown> {\n  const paths: Record<string, Record<string, unknown>> = {};\n  for (const route of routes) {\n    if (!route.meta) continue;\n    const { method, path, operationId, summary } = route.meta;\n    paths[path] ??= {};\n    paths[path][method] = { operationId, summary, responses: { 200: { description: 'OK' } } };\n  }\n  return { openapi: '3.0.3', info: { title: 'API', version: '1.0.0' }, paths };\n}",
    walkthrough: "defineRoute pairs meta with handler; buildOpenApiSpec folds into paths.",
    mistakes: ["Uppercase HTTP methods in spec","Forgetting default responses"],
    stretch: ["Add requestBody schemas","Export JSON file"]
  }),

  challenge({
    slug: "10-graphql-resolver",
    title: "GraphQL Resolver",
    difficulty: "medium",
    topics: ["graphql"],
    goals: ["Map parent fields to resolvers","Batch related loads"],
    description: "Given a `User` type and `postsByUserId(userId)`, implement `createUserResolvers(postsByUserId)` where `User.posts` resolves posts for the parent user.",
    requirements: ["Resolver receives parent with id","Returns array of posts","Pure resolver factory"],
    starter: "export type User = { id: string; name: string };\nexport type Post = { id: string; userId: string; title: string };\n\nexport function createUserResolvers(\n  postsByUserId: (userId: string) => Promise<Post[]>,\n) {\n  return {\n    User: {\n      posts: async (parent: User) => {\n        throw new Error('Not implemented');\n      },\n    },\n  };\n}",
    hints: ["parent.id is the foreign key","Return await postsByUserId(parent.id)"],
    acceptance: ["Posts match user","Async resolver works","Factory is reusable"],
    solutionApproach: "Closure over data loader; field resolver on User.posts.",
    concepts: [{"term":"Field resolver","detail":"Resolves a property on a GraphQL type."},{"term":"N+1","detail":"Batch loaders avoid per-row queries."}],
    solution: "export type User = { id: string; name: string };\nexport type Post = { id: string; userId: string; title: string };\n\nexport function createUserResolvers(postsByUserId: (userId: string) => Promise<Post[]>) {\n  return {\n    User: {\n      posts: (parent: User) => postsByUserId(parent.id),\n    },\n  };\n}",
    walkthrough: "Inject loader; posts resolver delegates to parent.id.",
    mistakes: ["Hard-coding DB in resolver","Sync return of Promise"],
    stretch: ["DataLoader batching","Error masking"]
  }),

  challenge({
    slug: "11-websocket-chat",
    title: "WebSocket Room Hub",
    difficulty: "medium",
    topics: ["websocket"],
    goals: ["Track rooms and sockets","Broadcast to room members"],
    description: "Implement `RoomHub` with `join(room, socket)`, `leave(room, socket)`, and `broadcast(room, message)` using a Map of room → Set of sockets.",
    requirements: ["Join adds socket to room set","Leave removes socket","Broadcast calls socket.send"],
    starter: "export type SocketLike = { send: (data: string) => void };\n\nexport class RoomHub {\n  // TODO\n}",
    hints: ["Map<string, Set<SocketLike>>","Delete empty room sets"],
    acceptance: ["Join then broadcast reaches socket","Leave stops delivery","Multiple rooms isolated"],
    solutionApproach: "Map room names to Sets; iterate on broadcast.",
    concepts: [{"term":"Room","detail":"Named channel for targeted fan-out."},{"term":"Backpressure","detail":"Slow clients may need queue limits."}],
    solution: "export type SocketLike = { send: (data: string) => void };\n\nexport class RoomHub {\n  private rooms = new Map<string, Set<SocketLike>>();\n\n  join(room: string, socket: SocketLike): void {\n    if (!this.rooms.has(room)) this.rooms.set(room, new Set());\n    this.rooms.get(room)!.add(socket);\n  }\n\n  leave(room: string, socket: SocketLike): void {\n    const set = this.rooms.get(room);\n    if (!set) return;\n    set.delete(socket);\n    if (set.size === 0) this.rooms.delete(room);\n  }\n\n  broadcast(room: string, message: string): void {\n    const set = this.rooms.get(room);\n    if (!set) return;\n    for (const socket of set) socket.send(message);\n  }\n}",
    walkthrough: "Sets per room; broadcast iterates members.",
    mistakes: ["Leaking sockets after disconnect","Global broadcast only"],
    stretch: ["JSON envelope with type field","Auth per room"]
  }),

  challenge({
    slug: "12-bullmq-worker",
    title: "BullMQ Job Processor",
    difficulty: "medium",
    topics: ["bullmq"],
    goals: ["Define job handler interface","Ack or fail jobs explicitly"],
    description: "Implement `createEmailProcessor(send)` returning an async function `(job) => void` that validates `job.data.to` and calls `send(to, job.data.body)`.",
    requirements: ["Missing to throws","Calls send once","Returns void on success"],
    starter: "export type EmailJob = { to: string; body: string };\n\nexport function createEmailProcessor(send: (to: string, body: string) => Promise<void>) {\n  return async (job: { data: Partial<EmailJob> }) => {\n    throw new Error('Not implemented');\n  };\n}",
    hints: ["Validate job.data.to string","await send(...)"],
    acceptance: ["Valid job sends mail","Invalid job throws","Processor is reusable"],
    solutionApproach: "Factory returns async handler with validation.",
    concepts: [{"term":"BullMQ","detail":"Redis-backed queue for Node workers."},{"term":"Idempotency","detail":"Retries require safe handlers."}],
    solution: "export type EmailJob = { to: string; body: string };\n\nexport function createEmailProcessor(send: (to: string, body: string) => Promise<void>) {\n  return async (job: { data: Partial<EmailJob> }) => {\n    const to = job.data.to;\n    const body = job.data.body ?? '';\n    if (!to) throw new Error('to required');\n    await send(to, body);\n  };\n}",
    walkthrough: "Validate payload; delegate to injected send.",
    mistakes: ["Swallowing errors (no retry)","Not validating partial data"],
    stretch: ["Exponential backoff config","Dead-letter queue"]
  }),

  challenge({
    slug: "13-sqs-consumer",
    title: "SQS Message Handler",
    difficulty: "medium",
    topics: ["aws","messaging"],
    goals: ["Parse SQS body JSON","Return delete vs retry decision"],
    description: "Implement `handleSqsRecord(record, process)` where `process` is async. Parse `record.body` as JSON; on success return `{ action: \"delete\" }`, on validation error return `{ action: \"delete\" }`, on transient error return `{ action: \"retry\" }`.",
    requirements: ["JSON parse errors → delete","process throw → retry","success → delete"],
    starter: "export type SqsRecord = { body: string; messageId: string };\nexport type HandlerResult = { action: 'delete' | 'retry' };\n\nexport async function handleSqsRecord(\n  record: SqsRecord,\n  process: (payload: unknown) => Promise<void>,\n): Promise<HandlerResult> {\n  throw new Error('Not implemented');\n}",
    hints: ["try/catch JSON.parse separately","Distinguish ValidationError"],
    acceptance: ["Valid payload deletes","Bad JSON deletes","Process failure retries"],
    solutionApproach: "Parse body; route errors to delete vs retry.",
    concepts: [{"term":"Visibility timeout","detail":"Failed messages reappear after timeout."},{"term":"Poison messages","detail":"Delete after max receives or DLQ."}],
    solution: "export type SqsRecord = { body: string; messageId: string };\nexport type HandlerResult = { action: 'delete' | 'retry' };\n\nexport class ValidationError extends Error {}\n\nexport async function handleSqsRecord(\n  record: SqsRecord,\n  process: (payload: unknown) => Promise<void>,\n): Promise<HandlerResult> {\n  let payload: unknown;\n  try {\n    payload = JSON.parse(record.body);\n  } catch {\n    return { action: 'delete' };\n  }\n  try {\n    await process(payload);\n    return { action: 'delete' };\n  } catch (err) {\n    if (err instanceof ValidationError) return { action: 'delete' };\n    return { action: 'retry' };\n  }\n}",
    walkthrough: "JSON errors are permanent; unknown process errors retry.",
    mistakes: ["Retrying forever on bad JSON","No DLQ strategy"],
    stretch: ["Partial batch failure reporting","Idempotency keys"]
  }),

  challenge({
    slug: "14-kafka-consumer",
    title: "Kafka Consumer Offset",
    difficulty: "medium",
    topics: ["kafka"],
    goals: ["Track processed offsets in memory","Commit after batch"],
    description: "Implement `OffsetTracker` with `mark(partition, offset)` and `latest()` returning the highest offset per partition seen.",
    requirements: ["mark updates high water mark","latest returns copy of map","Partitions independent"],
    starter: "export class OffsetTracker {\n  // TODO\n}",
    hints: ["Map<number, number> per partition","Math.max on mark"],
    acceptance: ["Tracks max offset","Partitions isolated","latest is snapshot"],
    solutionApproach: "Per-partition max offset map.",
    concepts: [{"term":"Offset","detail":"Monotonic position in a partition log."},{"term":"At-least-once","detail":"Commit after processing may duplicate."}],
    solution: "export class OffsetTracker {\n  private offsets = new Map<number, number>();\n\n  mark(partition: number, offset: number): void {\n    const prev = this.offsets.get(partition) ?? -1;\n    this.offsets.set(partition, Math.max(prev, offset));\n  }\n\n  latest(): Map<number, number> {\n    return new Map(this.offsets);\n  }\n}",
    walkthrough: "Keep max offset per partition; copy map on read.",
    mistakes: ["Committing before process","Single global offset"],
    stretch: ["Manual commit callback","Rebalance handling"]
  }),

  challenge({
    slug: "15-multipart-upload",
    title: "Multipart Upload Guard",
    difficulty: "medium",
    topics: ["express","files"],
    goals: ["Validate MIME and size","Reject bad uploads early"],
    description: "Implement `validateUpload(file)` for `{ mimetype, size }` allowing only `text/plain` and `image/png` under 1_000_000 bytes.",
    requirements: ["Allowed MIME whitelist","Max size 1MB","Throw Error with reason"],
    starter: "export type UploadMeta = { mimetype: string; size: number };\n\nconst MAX = 1_000_000;\nconst ALLOWED = new Set(['text/plain', 'image/png']);\n\nexport function validateUpload(file: UploadMeta): void {\n  throw new Error('Not implemented');\n}",
    hints: ["ALLOWED.has(mimetype)","Compare size to MAX"],
    acceptance: ["Valid png passes","Oversize throws","Bad MIME throws"],
    solutionApproach: "Whitelist then size check; throw descriptive errors.",
    concepts: [{"term":"MIME sniffing","detail":"Do not trust extension alone."},{"term":"Streaming","detail":"Check size while streaming to storage."}],
    solution: "export type UploadMeta = { mimetype: string; size: number };\n\nconst MAX = 1_000_000;\nconst ALLOWED = new Set(['text/plain', 'image/png']);\n\nexport function validateUpload(file: UploadMeta): void {\n  if (!ALLOWED.has(file.mimetype)) throw new Error('unsupported mimetype');\n  if (file.size > MAX) throw new Error('file too large');\n}",
    walkthrough: "Reject type first, then size.",
    mistakes: ["Trusting client filename","Loading entire file in memory"],
    stretch: ["Virus scan hook","S3 presigned POST"]
  }),

  challenge({
    slug: "16-rate-limiter",
    title: "Token Bucket Limiter",
    difficulty: "medium",
    topics: ["rate-limit"],
    goals: ["Implement in-memory token bucket","Refill tokens over time"],
    description: "Implement `TokenBucket` with `constructor(capacity, refillPerSec)` and `tryTake()` returning true if a token was consumed.",
    requirements: ["Starts full","Refills continuously","Never exceeds capacity"],
    starter: "export class TokenBucket {\n  constructor(private capacity: number, private refillPerSec: number) {}\n\n  tryTake(now = Date.now()): boolean {\n    throw new Error('Not implemented');\n  }\n}",
    hints: ["Track tokens and lastRefill","Add (now-last)*rate/cap"],
    acceptance: ["Burst up to capacity","Refill over time","Returns false when empty"],
    solutionApproach: "Update tokens on each tryTake based on elapsed time.",
    concepts: [{"term":"Token bucket","detail":"Allows bursts while limiting average rate."},{"term":"Redis","detail":"Shared limiter state across instances."}],
    solution: "export class TokenBucket {\n  private tokens: number;\n  private last = Date.now();\n\n  constructor(private capacity: number, private refillPerSec: number) {\n    this.tokens = capacity;\n  }\n\n  tryTake(now = Date.now()): boolean {\n    const elapsed = (now - this.last) / 1000;\n    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.refillPerSec);\n    this.last = now;\n    if (this.tokens < 1) return false;\n    this.tokens -= 1;\n    return true;\n  }\n}",
    walkthrough: "Refill then decrement if token available.",
    mistakes: ["Fixed window only","No clock injection in tests"],
    stretch: ["express-rate-limit middleware","Redis sliding window"]
  }),

  challenge({
    slug: "17-repository-pattern",
    title: "User Repository Port",
    difficulty: "medium",
    topics: ["architecture","typescript"],
    goals: ["Define repository interface","Implement in-memory adapter"],
    description: "Declare `UserRepository` with `findByEmail(email)` and implement `InMemoryUserRepository` backed by a Map.",
    requirements: ["Interface or type for port","findByEmail returns user or null","save inserts by email key"],
    starter: "export type User = { id: string; email: string };\n\nexport interface UserRepository {\n  findByEmail(email: string): Promise<User | null>;\n  save(user: User): Promise<void>;\n}\n\nexport class InMemoryUserRepository implements UserRepository {\n  // TODO\n}",
    hints: ["Normalize email toLowerCase","Map email → user"],
    acceptance: ["Save then find works","Missing email null","Case-insensitive lookup"],
    solutionApproach: "Map keyed by normalized email.",
    concepts: [{"term":"Port","detail":"Interface the domain depends on."},{"term":"Adapter","detail":"Concrete persistence implementation."}],
    solution: "export type User = { id: string; email: string };\n\nexport interface UserRepository {\n  findByEmail(email: string): Promise<User | null>;\n  save(user: User): Promise<void>;\n}\n\nexport class InMemoryUserRepository implements UserRepository {\n  private byEmail = new Map<string, User>();\n\n  async findByEmail(email: string): Promise<User | null> {\n    return this.byEmail.get(email.toLowerCase()) ?? null;\n  }\n\n  async save(user: User): Promise<void> {\n    this.byEmail.set(user.email.toLowerCase(), user);\n  }\n}",
    walkthrough: "Lowercase email keys; Map storage.",
    mistakes: ["Leaking ORM types into domain","Mutable shared state in prod"],
    stretch: ["Prisma adapter","Unit tests with fake"]
  }),

  challenge({
    slug: "18-factory-strategy",
    title: "Notifier Factory",
    difficulty: "medium",
    topics: ["patterns"],
    goals: ["Select strategy by channel","Keep open for extension"],
    description: "Implement `createNotifier(channel, strategies)` where strategies maps `email` | `sms` to async send functions. Unknown channel throws.",
    requirements: ["email and sms channels","Delegates to strategy","Throws on unknown"],
    starter: "export type Channel = 'email' | 'sms';\n\nexport function createNotifier(\n  strategies: Record<Channel, (to: string, body: string) => Promise<void>>,\n) {\n  return async (channel: Channel, to: string, body: string) => {\n    throw new Error('Not implemented');\n  };\n}",
    hints: ["strategies[channel]","Guard undefined channel"],
    acceptance: ["Email strategy called","SMS strategy called","Unknown throws"],
    solutionApproach: "Lookup strategy; invoke with to/body.",
    concepts: [{"term":"Strategy","detail":"Pluggable algorithm selected at runtime."},{"term":"Factory","detail":"Creates configured notifier."}],
    solution: "export type Channel = 'email' | 'sms';\n\nexport function createNotifier(\n  strategies: Record<Channel, (to: string, body: string) => Promise<void>>,\n) {\n  return async (channel: Channel, to: string, body: string) => {\n    const fn = strategies[channel];\n    if (!fn) throw new Error(`unknown channel: ${channel}`);\n    await fn(to, body);\n  };\n}",
    walkthrough: "Resolve strategy from map; await send.",
    mistakes: ["Giant switch in callers","No typing on channels"],
    stretch: ["Register push channel","Metrics per channel"]
  }),

  challenge({
    slug: "19-pino-request-id",
    title: "Pino Request ID Middleware",
    difficulty: "medium",
    topics: ["logging","express"],
    goals: ["Assign correlation id per request","Child logger on req"],
    description: "Implement Express middleware `requestId(logger)` that reads `x-request-id` or generates UUID, sets `req.requestId`, and attaches `req.log` child logger.",
    requirements: ["Header respected when present","req.log is child with requestId","Calls next()"],
    starter: "import type { Request, Response, NextFunction } from 'express';\n\nexport type Logger = { child: (bindings: Record<string, string>) => Logger; info: (msg: string) => void };\n\nexport function requestId(logger: Logger) {\n  return (req: Request & { requestId?: string; log?: Logger }, _res: Response, next: NextFunction) => {\n    throw new Error('Not implemented');\n  };\n}",
    hints: ["req.headers[\"x-request-id\"]","crypto.randomUUID()","logger.child({ requestId })"],
    acceptance: ["Sets requestId","Child logger attached","next called"],
    solutionApproach: "Read or generate id; bind child logger.",
    concepts: [{"term":"Correlation ID","detail":"Ties logs across services."},{"term":"Structured logging","detail":"JSON fields instead of printf."}],
    solution: "import { randomUUID } from 'node:crypto';\nimport type { Request, Response, NextFunction } from 'express';\n\nexport type Logger = { child: (bindings: Record<string, string>) => Logger; info: (msg: string) => void };\n\nexport function requestId(logger: Logger) {\n  return (req: Request & { requestId?: string; log?: Logger }, _res: Response, next: NextFunction) => {\n    const header = req.headers['x-request-id'];\n    const id = typeof header === 'string' && header ? header : randomUUID();\n    req.requestId = id;\n    req.log = logger.child({ requestId: id });\n    next();\n  };\n}",
    walkthrough: "Prefer header; fallback UUID; child logger.",
    mistakes: ["Logging without request scope","Reusing ids across requests"],
    stretch: ["Propagate to outgoing fetch","OpenTelemetry span link"]
  }),

  challenge({
    slug: "20-zod-config",
    title: "Zod Env Config",
    difficulty: "medium",
    topics: ["zod","config"],
    goals: ["Parse env with Zod","Coerce PORT to number"],
    description: "Use Zod to parse `process.env` into `{ NODE_ENV, PORT, DATABASE_URL }` with PORT default 3000.",
    requirements: ["DATABASE_URL required","PORT coerced number","NODE_ENV default development"],
    starter: "import { z } from 'zod';\n\nconst schema = z.object({\n  NODE_ENV: z.string().default('development'),\n  PORT: z.coerce.number().default(3000),\n  DATABASE_URL: z.string().min(1),\n});\n\nexport function loadConfig(env: NodeJS.ProcessEnv = process.env) {\n  throw new Error('Not implemented');\n}",
    hints: ["schema.parse(env)","z.coerce.number()"],
    acceptance: ["Defaults apply","Missing DB URL fails","PORT is number"],
    solutionApproach: "Single schema.parse on env object.",
    concepts: [{"term":"Zod","detail":"Runtime schema validation for TypeScript."},{"term":"12-factor","detail":"Config from environment variables."}],
    solution: "import { z } from 'zod';\n\nconst schema = z.object({\n  NODE_ENV: z.string().default('development'),\n  PORT: z.coerce.number().default(3000),\n  DATABASE_URL: z.string().min(1),\n});\n\nexport type AppConfig = z.infer<typeof schema>;\n\nexport function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {\n  return schema.parse(env);\n}",
    walkthrough: "Zod defaults and coerce handle env quirks.",
    mistakes: ["Parsing only strings manually","Secrets in repo"],
    stretch: ["dotenv in dev only","Config module for Nest"]
  }),

  challenge({
    slug: "21-dockerized-api",
    title: "Docker Compose API Stack",
    difficulty: "medium",
    topics: ["docker"],
    goals: ["Document compose services","Wire API to Redis host"],
    description: "Provide `composeSnippet` string constant for `api` + `redis` services: api builds from `.`, exposes 3000, depends_on redis, sets `REDIS_URL=redis://redis:6379`.",
    requirements: ["Two services","depends_on redis","REDIS_URL env set"],
    starter: "export const composeSnippet = `\n# TODO: docker-compose fragment for api + redis\n`;",
    hints: ["services.api.depends_on","image redis:7-alpine"],
    acceptance: ["api and redis defined","Port 3000 published","REDIS_URL present"],
    solutionApproach: "Minimal compose YAML as export for review.",
    concepts: [{"term":"Service DNS","detail":"Compose service name is hostname."},{"term":"Healthcheck","detail":"Wait for redis before traffic."}],
    solution: "export const composeSnippet = `services:\n  api:\n    build: .\n    ports:\n      - \"3000:3000\"\n    environment:\n      REDIS_URL: redis://redis:6379\n    depends_on:\n      - redis\n  redis:\n    image: redis:7-alpine\n    ports:\n      - \"6379:6379\"\n`;",
    walkthrough: "API depends on redis; env points to service name.",
    mistakes: ["localhost inside container","No volume for redis data"],
    stretch: ["healthcheck condition","Multi-stage Dockerfile"]
  }),

  challenge({
    slug: "22-tsup-library",
    title: "tsup Library Build",
    difficulty: "medium",
    topics: ["tooling"],
    goals: ["Export dual ESM/CJS notes","Declare package exports map"],
    description: "Export `packageExports` object for `package.json` with `\".\"` importing `./dist/index.mjs` (import) and `./dist/index.cjs` (require), plus `types` pointing to `./dist/index.d.ts`.",
    requirements: ["import and require conditions","types field","Single entry \".\""],
    starter: "export const packageExports = {\n  // TODO\n};",
    hints: ["exports[\".\"].import","exports[\".\"].require"],
    acceptance: ["import path set","require path set","types defined"],
    solutionApproach: "Conditional exports map for dual package.",
    concepts: [{"term":"tsup","detail":"esbuild-powered bundler for libraries."},{"term":"conditional exports","detail":"Node resolves import vs require."}],
    solution: "export const packageExports = {\n  '.': {\n    import: './dist/index.mjs',\n    require: './dist/index.cjs',\n    types: './dist/index.d.ts',\n  },\n};",
    walkthrough: "Single entry with import/require/types.",
    mistakes: ["Only ESM without types","Publishing src/"],
    stretch: ["subpath exports","sideEffects: false"]
  }),

  challenge({
    slug: "23-vitest-playwright",
    title: "API Test with Supertest",
    difficulty: "medium",
    topics: ["vitest","testing"],
    goals: ["Test Express app without listening","Assert status and JSON"],
    description: "Export `testAppHealth(app)` async function using supertest pattern: `GET /health` expects 200 and `{ ok: true }`. Document vitest import in comment.",
    requirements: ["Uses inject/supertest style","Asserts status 200","Asserts body.ok"],
    starter: "import type { Express } from 'express';\n\nexport async function testAppHealth(app: Express): Promise<{ status: number; body: { ok: boolean } }> {\n  throw new Error('Not implemented');\n}",
    hints: ["import request from supertest","await request(app).get(\"/health\")"],
    acceptance: ["Returns status and body","Works with Express app","No open port needed"],
    solutionApproach: "supertest binds to app directly.",
    concepts: [{"term":"supertest","detail":"HTTP assertions without real network."},{"term":"Vitest","detail":"Fast Vite-native test runner."}],
    solution: "// vitest: import { describe, it, expect } from 'vitest';\nimport type { Express } from 'express';\nimport request from 'supertest';\n\nexport async function testAppHealth(app: Express): Promise<{ status: number; body: { ok: boolean } }> {\n  const res = await request(app).get('/health');\n  return { status: res.status, body: res.body };\n}",
    walkthrough: "supertest wraps app; return status/body for assertions.",
    mistakes: ["Binding random port","Not closing server"],
    stretch: ["Playwright hits real URL","MSW for fetch"]
  }),

  challenge({
    slug: "24-worker-threads",
    title: "Worker Thread Pool Sketch",
    difficulty: "medium",
    topics: ["worker_threads"],
    goals: ["Queue tasks to fixed workers","Return results via Promise"],
    description: "Sketch `runInWorker<T>(pool, fnPayload)` that pushes work to an in-process queue consumed by N fake workers (functions), resolving when a worker returns.",
    requirements: ["FIFO queue","Max concurrency","Resolves with result"],
    starter: "export type WorkerPool = { concurrency: number };\n\nexport function createPool(concurrency: number): WorkerPool {\n  return { concurrency };\n}\n\nexport async function runInWorker<T>(pool: WorkerPool, task: () => Promise<T>): Promise<T> {\n  throw new Error('Not implemented');\n}",
    hints: ["For interview sketch, just await task()","Real pool uses Worker class"],
    acceptance: ["Returns task result","Respects pool object","Async API"],
    solutionApproach: "Simplified pool delegating to task for teaching API.",
    concepts: [{"term":"worker_threads","detail":"True parallelism for CPU work in Node."},{"term":"Event loop","detail":"Still single-threaded for JS on main thread."}],
    solution: "export type WorkerPool = { concurrency: number };\n\nexport function createPool(concurrency: number): WorkerPool {\n  return { concurrency };\n}\n\nexport async function runInWorker<T>(_pool: WorkerPool, task: () => Promise<T>): Promise<T> {\n  return task();\n}",
    walkthrough: "Sketch shows API; production uses Worker messages.",
    mistakes: ["CPU work on main thread","Unbounded workers"],
    stretch: ["Real Worker file","SharedArrayBuffer"]
  }),

  challenge({
    slug: "25-child-process",
    title: "Child Process Runner",
    difficulty: "medium",
    topics: ["child_process"],
    goals: ["Spawn CLI and capture stdout","Reject on non-zero exit"],
    description: "Implement `runCommand(cmd, args)` using `node:child_process` spawn that resolves stdout string on code 0 and rejects otherwise.",
    requirements: ["Use spawn","Aggregate stdout","Reject with Error on failure"],
    starter: "import { spawn } from 'node:child_process';\n\nexport function runCommand(cmd: string, args: string[]): Promise<string> {\n  throw new Error('Not implemented');\n}",
    hints: ["spawn(cmd, args)","data events on stdout","close event code"],
    acceptance: ["Resolves stdout","Non-zero rejects","No shell injection (array args)"],
    solutionApproach: "spawn with args array; buffer stdout.",
    concepts: [{"term":"spawn","detail":"Runs command without shell when args array used."},{"term":"exec vs spawn","detail":"spawn streams; exec buffers."}],
    solution: "import { spawn } from 'node:child_process';\n\nexport function runCommand(cmd: string, args: string[]): Promise<string> {\n  return new Promise((resolve, reject) => {\n    const child = spawn(cmd, args);\n    let out = '';\n    child.stdout.on('data', (chunk) => {\n      out += String(chunk);\n    });\n    child.on('error', reject);\n    child.on('close', (code) => {\n      if (code === 0) resolve(out.trim());\n      else reject(new Error(`exit ${code}`));\n    });\n  });\n}",
    walkthrough: "Buffer stdout; reject on non-zero exit.",
    mistakes: ["shell: true with user input","Ignoring stderr"],
    stretch: ["Timeout kill","stdio inherit for CLI tools"]
  }),

  challenge({
    slug: "26-domain-events",
    title: "Domain Event Bus",
    difficulty: "medium",
    topics: ["events"],
    goals: ["Publish domain events","Subscribe typed handlers"],
    description: "Implement `EventBus` with `on(event, handler)` and `emit(event, payload)` using Node EventEmitter or a Map of handler arrays.",
    requirements: ["Multiple handlers per event","emit awaits async handlers sequentially","off not required"],
    starter: "export class EventBus {\n  // TODO\n}",
    hints: ["Map<string, Array<fn>>","for await handlers"],
    acceptance: ["Handler invoked","Multiple handlers run","Unknown event no-op"],
    solutionApproach: "Map event name to handler list.",
    concepts: [{"term":"Domain event","detail":"Something that happened in the business."},{"term":"Outbox","detail":"Reliable publish with DB transaction."}],
    solution: "type Handler = (payload: unknown) => void | Promise<void>;\n\nexport class EventBus {\n  private handlers = new Map<string, Handler[]>();\n\n  on(event: string, handler: Handler): void {\n    const list = this.handlers.get(event) ?? [];\n    list.push(handler);\n    this.handlers.set(event, list);\n  }\n\n  async emit(event: string, payload: unknown): Promise<void> {\n    for (const handler of this.handlers.get(event) ?? []) {\n      await handler(payload);\n    }\n  }\n}",
    walkthrough: "Store handlers; emit loops and awaits.",
    mistakes: ["Throwing stops other handlers unhandled","Global bus everywhere"],
    stretch: ["Typed event map","Integration with BullMQ"]
  }),

  challenge({
    slug: "27-clean-architecture",
    title: "Clean Architecture Use Case",
    difficulty: "medium",
    topics: ["architecture"],
    goals: ["Implement register user use case","Depend on repository port only"],
    description: "Implement `RegisterUser` use case with `execute({ email })` that rejects duplicate email via `UserRepository` and saves new user with random id.",
    requirements: ["Uses repository port","Duplicate email throws","Returns saved user"],
    starter: "import type { UserRepository, User } from './ports.js';\n\nexport class RegisterUser {\n  constructor(private readonly users: UserRepository) {}\n\n  async execute(input: { email: string }): Promise<User> {\n    throw new Error('Not implemented');\n  }\n}",
    hints: ["findByEmail first","crypto.randomUUID()"],
    acceptance: ["New user saved","Duplicate rejected","No framework imports"],
    solutionApproach: "Use case orchestrates domain rules and port.",
    concepts: [{"term":"Use case","detail":"Application-specific business rule."},{"term":"Port","detail":"Interface owned by inner layer."}],
    solution: "import { randomUUID } from 'node:crypto';\n\nexport type User = { id: string; email: string };\nexport interface UserRepository {\n  findByEmail(email: string): Promise<User | null>;\n  save(user: User): Promise<void>;\n}\n\nexport class RegisterUser {\n  constructor(private readonly users: UserRepository) {}\n\n  async execute(input: { email: string }): Promise<User> {\n    const existing = await this.users.findByEmail(input.email);\n    if (existing) throw new Error('email taken');\n    const user = { id: randomUUID(), email: input.email };\n    await this.users.save(user);\n    return user;\n  }\n}",
    walkthrough: "Check port; create entity; save via port.",
    mistakes: ["Prisma in use case","HTTP types in domain"],
    stretch: ["DTO mapping layer","Domain events on register"]
  }),

  challenge({
    slug: "28-grpc-stub",
    title: "gRPC Unary Handler",
    difficulty: "medium",
    topics: ["grpc"],
    goals: ["Map request to response","Validate required fields"],
    description: "Implement `getUserHandler` for `{ id: string }` request returning `{ id, name }` using an injected `findUser(id)` async lookup. Missing user calls `callback` with error.",
    requirements: ["gRPC-style (req, callback)","Not found is error","Found returns message"],
    starter: "export type GrpcCallback<T> = (err: Error | null, res?: T) => void;\n\nexport function getUserHandler(findUser: (id: string) => Promise<{ id: string; name: string } | null>) {\n  return async (req: { id: string }, callback: GrpcCallback<{ id: string; name: string }>) => {\n    throw new Error('Not implemented');\n  };\n}",
    hints: ["if (!user) callback(new Error(\"not found\"))","else callback(null, user)"],
    acceptance: ["Found user returned","Missing error","Async lookup awaited"],
    solutionApproach: "Classic gRPC callback pattern.",
    concepts: [{"term":"Unary RPC","detail":"Single request, single response."},{"term":"@grpc/grpc-js","detail":"Official Node gRPC implementation."}],
    solution: "export type GrpcCallback<T> = (err: Error | null, res?: T) => void;\n\nexport function getUserHandler(findUser: (id: string) => Promise<{ id: string; name: string } | null>) {\n  return async (req: { id: string }, callback: GrpcCallback<{ id: string; name: string }>) => {\n    const user = await findUser(req.id);\n    if (!user) return callback(new Error('not found'));\n    callback(null, user);\n  };\n}",
    walkthrough: "Await lookup; error or success callback.",
    mistakes: ["Throwing instead of callback error","Blocking sync IO"],
    stretch: ["Server reflection","Proto codegen"]
  }),
];
