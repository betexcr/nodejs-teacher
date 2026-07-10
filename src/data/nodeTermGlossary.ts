/** Node.js / JavaScript / TypeScript vocabulary for Node Basics tooltips. */
export type GlossaryTermId =
  | 'node'
  | 'npm'
  | 'pnpm'
  | 'bun'
  | 'esm'
  | 'commonjs'
  | 'eventLoop'
  | 'callback'
  | 'promise'
  | 'asyncAwait'
  | 'buffer'
  | 'stream'
  | 'vitest'
  | 'jest'
  | 'typescript'
  | 'interface'
  | 'generic'
  | 'zod'
  | 'express'
  | 'fastify'
  | 'nestjs'
  | 'middleware'
  | 'jwt'
  | 'oauth'
  | 'prisma'
  | 'mongoose'
  | 'redis'
  | 'docker'
  | 'kubernetes'
  | 'grpc'
  | 'graphql'
  | 'websocket'
  | 'bullmq'
  | 'kafka'
  | 'opentelemetry'
  | 'mcp'
  | 'rag'
  | 'nullish'
  | 'closure'
  | 'prototype'
  | 'hoisting';

export const NODE_TERM_LABELS: Record<GlossaryTermId, string> = {
  node: 'Node.js',
  npm: 'npm',
  pnpm: 'pnpm',
  bun: 'Bun',
  esm: 'ES modules',
  commonjs: 'CommonJS',
  eventLoop: 'event loop',
  callback: 'callback',
  promise: 'Promise',
  asyncAwait: 'async/await',
  buffer: 'Buffer',
  stream: 'stream',
  vitest: 'Vitest',
  jest: 'Jest',
  typescript: 'TypeScript',
  interface: 'interface',
  generic: 'generics',
  zod: 'Zod',
  express: 'Express',
  fastify: 'Fastify',
  nestjs: 'NestJS',
  middleware: 'middleware',
  jwt: 'JWT',
  oauth: 'OAuth',
  prisma: 'Prisma',
  mongoose: 'Mongoose',
  redis: 'Redis',
  docker: 'Docker',
  kubernetes: 'Kubernetes',
  grpc: 'gRPC',
  graphql: 'GraphQL',
  websocket: 'WebSocket',
  bullmq: 'BullMQ',
  kafka: 'Kafka',
  opentelemetry: 'OpenTelemetry',
  mcp: 'MCP',
  rag: 'RAG',
  nullish: 'nullish coalescing',
  closure: 'closure',
  prototype: 'prototype',
  hoisting: 'hoisting',
};

export const NODE_TERM_TIPS: Record<GlossaryTermId, string> = {
  node:
    'JavaScript runtime built on V8. Great for I/O-heavy servers, CLIs, and tooling — not ideal for CPU-bound work on a single thread.',
  npm: 'Default package manager for Node. Installs dependencies from the registry and runs scripts defined in package.json.',
  pnpm: 'Fast, disk-efficient package manager using a content-addressable store and symlinks into node_modules.',
  bun: 'All-in-one JavaScript runtime with bundler, test runner, and npm-compatible package manager — often faster for installs and tests.',
  esm: 'ECMAScript modules — `import`/`export`. Default for modern Node when `"type": "module"` or `.mjs` files.',
  commonjs: 'Legacy Node module system — `require()` and `module.exports`. Still common in older libraries.',
  eventLoop:
    'Mechanism that runs your JavaScript while delegating I/O to the OS. Phases include timers, poll, check, and close callbacks.',
  callback: 'Function passed to async APIs to run when work completes. Prefer promises/async-await for readability.',
  promise: 'Object representing a future value. States: pending, fulfilled, rejected. Chain with `.then` or `await`.',
  asyncAwait:
    'Syntactic sugar over promises. `async` functions always return a Promise; `await` pauses until a promise settles.',
  buffer: 'Fixed-length binary data in Node (`Buffer`). Used for files, crypto, and network payloads before strings.',
  stream: 'Incremental I/O abstraction (Readable/Writable/Transform). Essential for large files and HTTP bodies.',
  vitest: 'Vite-native test runner — fast HMR, ESM-first, Jest-compatible API. Common choice for modern Node apps.',
  jest: 'Popular test framework with snapshots and mocking. Still widely used, especially in older codebases.',
  typescript:
    'Typed superset of JavaScript that compiles away. Catches many bugs at build time; pair with Zod for runtime validation.',
  interface: 'TypeScript construct describing object shapes. Erased at runtime — use for compile-time contracts.',
  generic: 'Type parameters like `Array<T>` or `Promise<T>` — reuse logic while keeping type safety.',
  zod: 'Schema library for runtime validation and TypeScript inference — great for env vars and API payloads.',
  express: 'Minimal, flexible HTTP framework. Middleware pipeline + routing — huge ecosystem.',
  fastify: 'Performance-focused HTTP framework with schema-based validation and a plugin encapsulation model.',
  nestjs:
    'Opinionated framework inspired by Angular — modules, DI, guards, interceptors. TypeScript-first enterprise APIs.',
  middleware: 'Function `(req, res, next)` (or framework equivalent) that runs before your route handler.',
  jwt: 'Compact signed token (header.payload.signature) for stateless auth. Verify signature and expiry server-side.',
  oauth: 'Delegated authorization standard (OAuth 2.0 / OIDC). Users authenticate with a provider; you receive tokens.',
  prisma: 'Type-safe ORM with schema file, migrations, and generated client for SQL databases.',
  mongoose: 'MongoDB ODM for Node — schemas, middleware, and query helpers on top of the native driver.',
  redis: 'In-memory data store used for cache, sessions, rate limits, pub/sub, and BullMQ queues.',
  docker: 'Packages apps with dependencies into images. Compose orchestrates multi-container local stacks.',
  kubernetes: 'Container orchestrator — deployments, services, health probes, scaling, and rolling updates.',
  grpc: 'High-performance RPC over HTTP/2 with Protocol Buffers. Strong typing and streaming support.',
  graphql: 'Query language for APIs — clients request exactly the fields they need; single endpoint, typed schema.',
  websocket: 'Full-duplex TCP connection upgraded from HTTP. Used for chat, live dashboards, and games.',
  bullmq: 'Redis-backed job queue for Node with workers, retries, delays, and rate limiting.',
  kafka: 'Distributed commit log for high-throughput event streaming between services.',
  opentelemetry: 'Vendor-neutral observability API for traces, metrics, and logs across services.',
  mcp: 'Model Context Protocol — standard for LLM tools/resources over stdio or HTTP.',
  rag: 'Retrieval-Augmented Generation — fetch relevant docs, then prompt an LLM with grounded context.',
  nullish: 'Operator `??` returns the right side only when the left is `null` or `undefined` (not other falsy values).',
  closure: 'Function that remembers variables from its enclosing scope even after the outer function returns.',
  prototype: 'Mechanism behind JavaScript inheritance — objects delegate to `Object.getPrototypeOf(obj)`.',
  hoisting: '`var` and function declarations are moved to the top of their scope during compilation — `let`/`const` are not initialized early.',
};

type TermPattern = { id: GlossaryTermId; pattern: RegExp };

const TERM_PATTERNS: TermPattern[] = [
  { id: 'node', pattern: /\bNode\.js\b/g },
  { id: 'node', pattern: /\bNode\b(?!\s*Basics)/g },
  { id: 'npm', pattern: /\bnpm\b/g },
  { id: 'pnpm', pattern: /\bpnpm\b/g },
  { id: 'bun', pattern: /\bBun\b/g },
  { id: 'esm', pattern: /\bESM\b/g },
  { id: 'esm', pattern: /\bES modules?\b/gi },
  { id: 'commonjs', pattern: /\bCommonJS\b/g },
  { id: 'eventLoop', pattern: /\bevent loop\b/gi },
  { id: 'callback', pattern: /\bcallbacks?\b/gi },
  { id: 'promise', pattern: /\bPromises?\b/g },
  { id: 'asyncAwait', pattern: /\basync\/await\b/g },
  { id: 'buffer', pattern: /\bBuffer\b/g },
  { id: 'stream', pattern: /\bstreams?\b/gi },
  { id: 'vitest', pattern: /\bVitest\b/g },
  { id: 'jest', pattern: /\bJest\b/g },
  { id: 'typescript', pattern: /\bTypeScript\b/g },
  { id: 'interface', pattern: /\binterfaces?\b/gi },
  { id: 'generic', pattern: /\bgenerics?\b/gi },
  { id: 'zod', pattern: /\bZod\b/g },
  { id: 'express', pattern: /\bExpress\b/g },
  { id: 'fastify', pattern: /\bFastify\b/g },
  { id: 'nestjs', pattern: /\bNestJS\b/g },
  { id: 'middleware', pattern: /\bmiddleware\b/gi },
  { id: 'jwt', pattern: /\bJWT\b/g },
  { id: 'oauth', pattern: /\bOAuth\b/g },
  { id: 'prisma', pattern: /\bPrisma\b/g },
  { id: 'mongoose', pattern: /\bMongoose\b/g },
  { id: 'redis', pattern: /\bRedis\b/g },
  { id: 'docker', pattern: /\bDocker\b/g },
  { id: 'kubernetes', pattern: /\bKubernetes\b/g },
  { id: 'grpc', pattern: /\bgRPC\b/g },
  { id: 'graphql', pattern: /\bGraphQL\b/g },
  { id: 'websocket', pattern: /\bWebSockets?\b/gi },
  { id: 'bullmq', pattern: /\bBullMQ\b/g },
  { id: 'kafka', pattern: /\bKafka\b/g },
  { id: 'opentelemetry', pattern: /\bOpenTelemetry\b/g },
  { id: 'mcp', pattern: /\bMCP\b/g },
  { id: 'rag', pattern: /\bRAG\b/g },
  { id: 'nullish', pattern: /\bnullish coalescing\b/gi },
  { id: 'closure', pattern: /\bclosures?\b/gi },
  { id: 'prototype', pattern: /\bprototypes?\b/gi },
  { id: 'hoisting', pattern: /\bhoisting\b/gi },
];

export type NodeTermMatch = {
  id: GlossaryTermId;
  start: number;
  end: number;
  text: string;
};

export function findNodeTermMatches(text: string): NodeTermMatch[] {
  const matches: NodeTermMatch[] = [];
  for (const { id, pattern } of TERM_PATTERNS) {
    const re = new RegExp(pattern.source, pattern.flags);
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
      matches.push({ id, start: m.index, end: m.index + m[0].length, text: m[0] });
    }
  }
  matches.sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start));
  const used: Array<{ start: number; end: number }> = [];
  return matches.filter((m) => {
    if (used.some((u) => m.start < u.end && m.end > u.start)) return false;
    used.push({ start: m.start, end: m.end });
    return true;
  });
}

export function collectNodeTermIds(code: string): GlossaryTermId[] {
  const ids = new Set<GlossaryTermId>();
  for (const m of findNodeTermMatches(code)) ids.add(m.id);
  return [...ids];
}

export const findGlossaryTermMatches = findNodeTermMatches;
export const collectGlossaryTermIds = collectNodeTermIds;
