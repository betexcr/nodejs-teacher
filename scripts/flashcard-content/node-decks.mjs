/** Node.js interview flashcard decks — { id, title, cards: [{ front, back, code? }] }. */

export const nodeDecks = [
  {
    "id": "js-fundamentals",
    "title": "JavaScript Fundamentals",
    "cards": [
      {
        "front": "What are JS primitive types?",
        "back": "string, number, bigint, boolean, undefined, symbol, null. Everything else is an object (including arrays and functions)."
      },
      {
        "front": "let vs const vs var?",
        "back": "let/const are block-scoped; var is function-scoped and hoisted. Prefer const by default; let when rebinding; avoid var.",
        "code": "const x = 1;\nlet y = 2;"
      },
      {
        "front": "== vs ===?",
        "back": "=== is strict equality (no coercion). == coerces types. Always prefer === except intentional nullish checks."
      },
      {
        "front": "What is truthiness?",
        "back": "Falsy: false, 0, -0, 0n, \"\", null, undefined, NaN. Everything else is truthy."
      },
      {
        "front": "How do closures work?",
        "back": "A function remembers variables from its lexical scope even after the outer function returns."
      },
      {
        "front": "Array methods: map/filter/reduce?",
        "back": "map transforms, filter selects, reduce aggregates. Prefer these over mutating loops when clarity matters.",
        "code": "nums.map(n => n * 2)"
      },
      {
        "front": "What is destructuring?",
        "back": "Unpack values from arrays/objects into variables.",
        "code": "const { id, name } = user;"
      },
      {
        "front": "Spread vs rest?",
        "back": "Spread expands (...arr). Rest collects remaining (...rest) in params/destructure."
      },
      {
        "front": "template literals?",
        "back": "Backtick strings with ${expr} interpolation and multiline support."
      },
      {
        "front": "typeof null?",
        "back": "typeof null === \"object\" (legacy bug). Use === null to check null."
      },
      {
        "front": "How does this work (brief)?",
        "back": "Depends on call site: method, call/apply/bind, new, arrow (lexical), or default (undefined in strict)."
      },
      {
        "front": "JSON.stringify pitfalls?",
        "back": "Drops undefined, functions, symbols; throws on circular refs; Date becomes ISO string."
      },
      {
        "front": "What is NaN?",
        "back": "Not-a-Number. NaN !== NaN. Use Number.isNaN to detect."
      },
      {
        "front": "Git: what is a commit?",
        "back": "A snapshot with message, parent(s), and tree. Branch is a movable pointer to a commit."
      },
      {
        "front": "Git: merge vs rebase?",
        "back": "Merge preserves history with a merge commit; rebase replays commits for a linear history. Don’t rebase shared main casually."
      }
    ]
  },
  {
    "id": "intermediate-js",
    "title": "Intermediate JavaScript",
    "cards": [
      {
        "front": "What is prototypal inheritance?",
        "back": "Objects inherit via [[Prototype]] chain. class syntax is sugar over prototypes."
      },
      {
        "front": "class fields vs prototype methods?",
        "back": "Instance fields per object; methods on prototype shared across instances."
      },
      {
        "front": "What are modules (ESM)?",
        "back": "import/export with static structure; live bindings; deferred execution vs scripts."
      },
      {
        "front": "CommonJS vs ESM?",
        "back": "require/module.exports is sync CJS; import/export is ESM. Node uses \"type\":\"module\" or .mjs."
      },
      {
        "front": "What is event delegation?",
        "back": "Listen on parent; use event.target to handle child events efficiently."
      },
      {
        "front": "debounce vs throttle?",
        "back": "Debounce waits for quiet period; throttle limits rate to once per interval."
      },
      {
        "front": "deep vs shallow copy?",
        "back": "Spread/Object.assign are shallow. StructuredClone or libraries for deep."
      },
      {
        "front": "Map vs Object as dictionary?",
        "back": "Map allows any key, keeps insertion order, has size; Object has prototype pitfalls."
      },
      {
        "front": "Set use cases?",
        "back": "Unique values, membership checks O(1) average, dedupe arrays."
      },
      {
        "front": "Optional chaining?.",
        "back": "Short-circuits to undefined if nullish — avoids long null checks.",
        "code": "user?.address?.city"
      },
      {
        "front": "Nullish coalescing??",
        "back": "Falls back only for null/undefined (not 0 or \"\").",
        "code": "port ?? 3000"
      },
      {
        "front": "Iterators & for..of?",
        "back": "Objects with Symbol.iterator; for..of consumes iterables."
      },
      {
        "front": "generators?",
        "back": "function* yields values lazily; next() resumes. Useful for streams of values."
      },
      {
        "front": "Proxy use cases?",
        "back": "Intercept get/set for validation, logging, reactive systems."
      },
      {
        "front": "WeakMap/WeakSet?",
        "back": "Keys are weakly held objects — don’t prevent GC; not enumerable."
      }
    ]
  },
  {
    "id": "advanced-js",
    "title": "Advanced JavaScript",
    "cards": [
      {
        "front": "What is the event loop?",
        "back": "Call stack runs sync code; completed async tasks queue as macrotasks/microtasks to run when stack is clear."
      },
      {
        "front": "microtasks vs macrotasks?",
        "back": "Microtasks: promises, queueMicrotask. Macrotasks: setTimeout, I/O. Microtasks drain before next macrotask."
      },
      {
        "front": "Promise states?",
        "back": "pending → fulfilled or rejected. then/catch/finally schedule microtasks."
      },
      {
        "front": "async/await desugars to?",
        "back": "Generators + promises (conceptually). await pauses async function, returns a Promise."
      },
      {
        "front": "Promise.all vs allSettled?",
        "back": "all fails fast on reject; allSettled waits for all outcomes."
      },
      {
        "front": "Promise.race vs any?",
        "back": "race settles with first settle; any fulfills with first fulfill (AggregateError if all reject)."
      },
      {
        "front": "memory leaks common causes?",
        "back": "Detached DOM refs, global caches, uncleared timers/listeners, closures holding large data."
      },
      {
        "front": "tail calls in JS?",
        "back": "ES2015 specifies TCO but engines largely don’t optimize — don’t rely on it."
      },
      {
        "front": "Symbol use cases?",
        "back": "Unique property keys, protocol hooks (iterator, toStringTag), avoid collisions."
      },
      {
        "front": "Reflect API?",
        "back": "Standardized operations mirroring Proxy traps; Reflect.get/set/apply."
      },
      {
        "front": "Temporal dead zone?",
        "back": "let/const exist in scope before init but throw if accessed early."
      },
      {
        "front": "module circular deps?",
        "back": "Partial exports may be uninitialized; redesign or lazy import."
      },
      {
        "front": "structuredClone?",
        "back": "Deep clone for many built-ins; fails on functions and some exotic objects."
      },
      {
        "front": "Atomics & SharedArrayBuffer?",
        "back": "Shared memory between workers with atomic ops — advanced concurrency."
      },
      {
        "front": "performance.now vs Date?",
        "back": "performance.now is monotonic high-res; Date is wall clock."
      }
    ]
  },
  {
    "id": "typescript",
    "title": "TypeScript",
    "cards": [
      {
        "front": "What does TypeScript add?",
        "back": "Static types erased at compile time; better editor tooling and safer refactors."
      },
      {
        "front": "any vs unknown?",
        "back": "any disables checking; unknown forces narrowing before use — prefer unknown."
      },
      {
        "front": "interface vs type?",
        "back": "Both describe shapes. Interfaces merge via declaration merging; types can union/intersect more flexibly."
      },
      {
        "front": "What are generics?",
        "back": "Type parameters for reusable, type-safe abstractions.",
        "code": "function identity<T>(x: T): T { return x }"
      },
      {
        "front": "keyof and typeof?",
        "back": "keyof T is key union; typeof value extracts a type from a value."
      },
      {
        "front": "Utility types?",
        "back": "Partial, Required, Pick, Omit, Record, Readonly — transform existing types."
      },
      {
        "front": "discriminated unions?",
        "back": "Shared literal tag field enables exhaustive narrowing in switch."
      },
      {
        "front": "type narrowing?",
        "back": "typeof, instanceof, in, equality checks, predicates refine types in branches."
      },
      {
        "front": "strictNullChecks?",
        "back": "null/undefined not assignable to every type — forces explicit handling."
      },
      {
        "front": "satisfies operator?",
        "back": "Checks a value matches a type without widening inference (TS 4.9+)."
      },
      {
        "front": "declaration files .d.ts?",
        "back": "Describe JS types for consumers; ambient modules."
      },
      {
        "front": "tsconfig paths?",
        "back": "Map aliases for imports; pair with bundler resolution."
      },
      {
        "front": "enum pitfalls?",
        "back": "Numeric enums are reverse-mapped; prefer string enums or union literals."
      },
      {
        "front": "Zod vs types?",
        "back": "Types erase; Zod validates at runtime and can infer types."
      },
      {
        "front": "tsx vs tsc?",
        "back": "tsc typechecks/emits; tsx runs TS directly for scripts/dev."
      }
    ]
  },
  {
    "id": "node-runtime",
    "title": "Node.js Runtime Internals",
    "cards": [
      {
        "front": "What is Node.js?",
        "back": "JavaScript runtime built on V8 with libuv for async I/O — great for networked services."
      },
      {
        "front": "Single-threaded?",
        "back": "JS main thread is single-threaded; libuv threadpool and worker_threads handle parallel work."
      },
      {
        "front": "What is libuv?",
        "back": "C library providing the event loop, async I/O, timers, and threadpool."
      },
      {
        "front": "process vs thread?",
        "back": "process isolates memory; threads share memory. Node defaults to multi-process scaling (cluster)."
      },
      {
        "front": "require cache?",
        "back": "CJS modules are cached after first load; delete from require.cache to reload (rare)."
      },
      {
        "front": "What is the threadpool for?",
        "back": "DNS (some), fs (many), crypto (some), zlib — CPU/blocking work off main thread."
      },
      {
        "front": "worker_threads when?",
        "back": "CPU-bound JS that would block the event loop; pass data via messages/SharedArrayBuffer."
      },
      {
        "front": "child_process when?",
        "back": "Run another executable or shell; isolate crashes; bridge to non-JS tools."
      },
      {
        "front": "process.env?",
        "back": "Environment variables as strings; config for 12-factor apps."
      },
      {
        "front": "Buffer vs Uint8Array?",
        "back": "Buffer is Uint8Array subclass with encoding helpers; prefer Uint8Array in new code when possible."
      },
      {
        "front": "global vs globalThis?",
        "back": "globalThis is standard; in Node also global."
      },
      {
        "front": "--watch mode?",
        "back": "Node 18+ restarts on file changes for simple DX without nodemon."
      },
      {
        "front": "AbortController in Node?",
        "back": "Cancel fetch and some APIs via AbortSignal."
      },
      {
        "front": "diagnostics_channel?",
        "back": "Low-overhead pub/sub for observability hooks."
      },
      {
        "front": "NODE_OPTIONS?",
        "back": "Pass default CLI flags (e.g. --max-old-space-size) via env."
      }
    ]
  },
  {
    "id": "async-event-loop",
    "title": "Async Programming & Event Loop",
    "cards": [
      {
        "front": "Explain the event loop phases",
        "back": "timers → pending → idle/prepare → poll → check → close; microtasks between."
      },
      {
        "front": "Why avoid sync fs in servers?",
        "back": "Blocks the event loop; stalls all requests. Prefer fs/promises."
      },
      {
        "front": "setImmediate vs setTimeout(0)?",
        "back": "setImmediate runs in check phase; setTimeout timers phase — order can vary."
      },
      {
        "front": "process.nextTick?",
        "back": "Runs before other microtasks; can starve the loop if recursive — prefer queueMicrotask."
      },
      {
        "front": "async error handling?",
        "back": "try/catch around await; or .catch on promises; listen for unhandledRejection."
      },
      {
        "front": "concurrency limits?",
        "back": "Use p-limit or a queue so you don’t open 10k connections."
      },
      {
        "front": "backpressure?",
        "back": "Slow consumers signal producers (streams) to pause — prevents memory blowups."
      },
      {
        "front": "Promise pool pattern?",
        "back": "Keep N promises in flight; start next as each settles."
      },
      {
        "front": "cancellation patterns?",
        "back": "AbortSignal passed through async work; check aborted and throw."
      },
      {
        "front": "EventEmitter pitfalls?",
        "back": "Memory leaks from listeners; maxListeners warning; prefer AbortSignal off()."
      },
      {
        "front": "async iterators?",
        "back": "for await of readable streams / paginated APIs."
      },
      {
        "front": "top-level await?",
        "back": "Allowed in ESM modules; delays module evaluation until settled."
      },
      {
        "front": "CPU bound vs IO bound?",
        "back": "IO: async shines. CPU: workers/child processes or native addons."
      },
      {
        "front": "cluster module?",
        "back": "Fork workers sharing a server handle for multi-core HTTP."
      },
      {
        "front": "undici?",
        "back": "Node’s modern HTTP client underpinning fetch — connection pooling."
      }
    ]
  },
  {
    "id": "streams-buffers",
    "title": "Streams & Buffers",
    "cards": [
      {
        "front": "What are Node streams?",
        "back": "Abstract for flowing data: Readable, Writable, Duplex, Transform."
      },
      {
        "front": "pipe vs pipeline?",
        "back": "pipeline forwards errors and cleans up; prefer stream/promises pipeline."
      },
      {
        "front": "objectMode?",
        "back": "Streams of objects instead of Buffers/strings."
      },
      {
        "front": "highWaterMark?",
        "back": "Buffer size threshold for backpressure."
      },
      {
        "front": "Buffer.alloc vs allocUnsafe?",
        "back": "alloc zeroes memory; allocUnsafe faster but may contain old data — don’t leak."
      },
      {
        "front": "string decoder?",
        "back": "Decode partial UTF-8 multibyte sequences across chunks."
      },
      {
        "front": "Transform stream use?",
        "back": "Modify chunks in-flight (gzip, CSV parse)."
      },
      {
        "front": "Readable.from?",
        "back": "Create readable from iterable/async iterable."
      },
      {
        "front": "finished()?",
        "back": "Promise that resolves when stream completes or errors."
      },
      {
        "front": "fs createReadStream?",
        "back": "Stream file without loading entirely into memory."
      },
      {
        "front": "HTTP req/res streams?",
        "back": "IncomingMessage readable; ServerResponse writable."
      },
      {
        "front": "Web Streams in Node?",
        "back": "ReadableStream etc. interoperable; convert with Readable.toWeb."
      },
      {
        "front": "cork/uncork?",
        "back": "Batch writes on writable sockets for performance."
      },
      {
        "front": "error handling on pipe?",
        "back": "Listen error on each stream or use pipeline."
      },
      {
        "front": "binary protocols?",
        "back": "Parse length-prefixed frames carefully across chunk boundaries."
      }
    ]
  },
  {
    "id": "modules-tooling",
    "title": "Package Management & Tooling",
    "cards": [
      {
        "front": "package.json scripts?",
        "back": "npm run invokes scripts; pre/post hooks; npx runs local bins."
      },
      {
        "front": "package-lock vs pnpm-lock?",
        "back": "Lockfiles pin the dependency graph for reproducible installs."
      },
      {
        "front": "peerDependencies?",
        "back": "Package expects host to provide a dependency (e.g. react, plugins)."
      },
      {
        "front": "npm vs pnpm vs yarn vs bun?",
        "back": "pnpm content-addressable store; bun all-in-one runtime/pm; npm default."
      },
      {
        "front": "semver ranges?",
        "back": "^ allows minor; ~ patch; exact pins. Understand breaking changes."
      },
      {
        "front": "\"type\": \"module\"?",
        "back": "Treat .js as ESM in the package."
      },
      {
        "front": "exports field?",
        "back": "Conditional export map controlling public entrypoints."
      },
      {
        "front": "tsup/esbuild?",
        "back": "Extremely fast bundlers for libraries and tools."
      },
      {
        "front": "Vite role for Node libs?",
        "back": "Often frontend; for Node libs prefer tsup/unbuild/tsdown."
      },
      {
        "front": "engines field?",
        "back": "Declare supported Node versions; optional enforcement via engines-strict."
      },
      {
        "front": "bin field?",
        "back": "Expose CLI commands when package is installed."
      },
      {
        "front": "workspaces?",
        "back": "Monorepo multi-package management with npm/pnpm/yarn."
      },
      {
        "front": "npx use cases?",
        "back": "Run one-off CLIs without global install."
      },
      {
        "front": "corepack?",
        "back": "Node ships package-manager shims for yarn/pnpm versions."
      },
      {
        "front": "publishing checklist?",
        "back": "files field, exports, types, semver, changelog, no secrets."
      }
    ]
  },
  {
    "id": "express",
    "title": "Express.js",
    "cards": [
      {
        "front": "What is Express?",
        "back": "Minimal Node HTTP framework: routing, middleware, ecosystem."
      },
      {
        "front": "middleware signature?",
        "back": "(req, res, next) => void — call next() or end response."
      },
      {
        "front": "app.use vs app.get?",
        "back": "use mounts middleware; get matches GET with path."
      },
      {
        "front": "Router?",
        "back": "Modular mountable mini-app for route groups."
      },
      {
        "front": "error middleware?",
        "back": "(err, req, res, next) — 4 args; place last."
      },
      {
        "front": "req.params vs query vs body?",
        "back": "params path, query string, body parsed JSON/urlencoded."
      },
      {
        "front": "express.json()?",
        "back": "Built-in JSON body parser middleware."
      },
      {
        "front": "res.json vs send?",
        "back": "json sets Content-Type and stringifies; send is more generic."
      },
      {
        "front": "static files?",
        "back": "express.static(directory)."
      },
      {
        "front": "security basics?",
        "back": "helmet, rate limit, validate input, don’t leak stack traces."
      },
      {
        "front": "async errors?",
        "back": "Wrap async handlers or use packages that forward rejections to next(err)."
      },
      {
        "front": "versioning APIs?",
        "back": "Path prefixes /v1 or Accept headers."
      },
      {
        "front": "testing Express?",
        "back": "supertest against app without listen, or inject server."
      },
      {
        "front": "when not Express?",
        "back": "Prefer Fastify for perf/schema; Nest for large structured apps."
      },
      {
        "front": "trust proxy?",
        "back": "app.set(\"trust proxy\", ...) when behind reverse proxies for IPs/HTTPS."
      }
    ]
  },
  {
    "id": "fastify",
    "title": "Fastify",
    "cards": [
      {
        "front": "What is Fastify?",
        "back": "Fast, schema-aware Node framework with good DX and plugins."
      },
      {
        "front": "Why schemas?",
        "back": "JSON Schema validation + serialization speed and OpenAPI."
      },
      {
        "front": "plugins?",
        "back": "encapsulated modules via fastify-plugin; share decorators carefully."
      },
      {
        "front": "decorators?",
        "back": "app.decorate adds properties — DI-like sharing."
      },
      {
        "front": "hooks?",
        "back": "onRequest, preHandler, onSend lifecycle hooks."
      },
      {
        "front": "encapsulation?",
        "back": "Plugins get isolated context unless you break it with fastify-plugin."
      },
      {
        "front": "validation errors?",
        "back": "Schema failures return 400 by default — customize error handler."
      },
      {
        "front": "logging?",
        "back": "Pino built-in; child loggers per request."
      },
      {
        "front": "TypeScript?",
        "back": "Fastify type providers improve handler typing with schemas."
      },
      {
        "front": "under pressure?",
        "back": "Graceful load shedding plugin when event loop lag spikes."
      },
      {
        "front": "sensible defaults?",
        "back": "@fastify/sensible adds httpErrors helpers."
      },
      {
        "front": "static?",
        "back": "@fastify/static for assets."
      },
      {
        "front": "websocket?",
        "back": "@fastify/websocket plugin."
      },
      {
        "front": "vs Express?",
        "back": "Faster, schema-first; different middleware model (plugins/hooks)."
      },
      {
        "front": "testing?",
        "back": "app.inject() for HTTP without binding a port."
      }
    ]
  },
  {
    "id": "nestjs",
    "title": "NestJS",
    "cards": [
      {
        "front": "What is NestJS?",
        "back": "Opinionated Node framework inspired by Angular: modules, DI, decorators."
      },
      {
        "front": "Module?",
        "back": "Groups providers/controllers; imports/exports for boundaries."
      },
      {
        "front": "Provider?",
        "back": "Injectable service registered in DI container."
      },
      {
        "front": "Controller?",
        "back": "HTTP routes via decorators @Get @Post…"
      },
      {
        "front": "Dependency injection?",
        "back": "Constructor injection; testing via overrides."
      },
      {
        "front": "Guards?",
        "back": "Authorization/authentication decisions before handlers."
      },
      {
        "front": "Interceptors?",
        "back": "AOP-style transform/extend request/response streams."
      },
      {
        "front": "Pipes?",
        "back": "Validation/transformation of inputs (ValidationPipe + class-validator)."
      },
      {
        "front": "Exception filters?",
        "back": "Map errors to HTTP responses centrally."
      },
      {
        "front": "ConfigModule?",
        "back": "Load env/config with validation."
      },
      {
        "front": "MikroORM/Prisma?",
        "back": "Integrate data layer as providers."
      },
      {
        "front": "Microservices?",
        "back": "Transport layers (Redis, Kafka, gRPC) with same DI model."
      },
      {
        "front": "Testing?",
        "back": "@nestjs/testing TestingModule for unit/e2e."
      },
      {
        "front": "when Nest?",
        "back": "Large teams needing structure; GraphQL/OpenAPI generators."
      },
      {
        "front": "overhead?",
        "back": "More boilerplate than Express — trade for consistency."
      }
    ]
  },
  {
    "id": "databases-sql",
    "title": "Databases & SQL",
    "cards": [
      {
        "front": "SQL vs NoSQL?",
        "back": "SQL: relational, ACID, joins. NoSQL: flexible docs/kv, horizontal scale patterns."
      },
      {
        "front": "What is a primary key?",
        "back": "Unique identifier for a row; often surrogate id."
      },
      {
        "front": "indexes?",
        "back": "Speed lookups/sorts; cost writes and storage. Index selective columns."
      },
      {
        "front": "transactions?",
        "back": "Atomic groups of statements; COMMIT/ROLLBACK."
      },
      {
        "front": "isolation levels?",
        "back": "Read phenomena tradeoffs — RC vs RR vs serializable."
      },
      {
        "front": "N+1 problem?",
        "back": "Loop queries per row; fix with joins/includes/dataloader."
      },
      {
        "front": "migrations?",
        "back": "Versioned schema changes applied in order."
      },
      {
        "front": "connection pooling?",
        "back": "Reuse DB connections; size to DB limits."
      },
      {
        "front": "prepared statements?",
        "back": "Separate query/plan from data — safer and often faster."
      },
      {
        "front": "ORM vs SQL?",
        "back": "ORMs speed CRUD; raw SQL for complex analytics."
      },
      {
        "front": "Postgres JSONB?",
        "back": "Indexed JSON documents inside relational DB."
      },
      {
        "front": "EXPLAIN ANALYZE?",
        "back": "See query plan and actual timings."
      },
      {
        "front": "soft delete?",
        "back": "deleted_at column instead of removing rows."
      },
      {
        "front": "migrations in CI?",
        "back": "Expand/contract patterns for zero-downtime."
      },
      {
        "front": "SQLite use?",
        "back": "Great for local/dev/edge; not every multi-writer prod case."
      }
    ]
  },
  {
    "id": "mongodb-redis",
    "title": "NoSQL (MongoDB & Redis)",
    "cards": [
      {
        "front": "MongoDB document model?",
        "back": "BSON documents in collections; flexible schema."
      },
      {
        "front": "Mongo indexes?",
        "back": "Same idea as SQL — plan queries with explain."
      },
      {
        "front": "Redis use cases?",
        "back": "Cache, sessions, rate limits, queues, pub/sub, leaderboards."
      },
      {
        "front": "Redis data types?",
        "back": "string, hash, list, set, zset, stream…"
      },
      {
        "front": "cache-aside?",
        "back": "App reads cache; on miss load DB and populate cache."
      },
      {
        "front": "TTL?",
        "back": "Expire keys automatically — essential for caches."
      },
      {
        "front": "Redis persistence?",
        "back": "RDB snapshots and/or AOF — trade durability vs speed."
      },
      {
        "front": "Mongo transactions?",
        "back": "Multi-doc ACID on replica sets — use judiciously."
      },
      {
        "front": "ObjectId?",
        "back": "12-byte unique ids with timestamp component."
      },
      {
        "front": "Redis hot keys?",
        "back": "Shard or locally cache to avoid single-key bottlenecks."
      },
      {
        "front": "pub/sub limits?",
        "back": "Fire-and-forget; for reliability prefer streams/queues."
      },
      {
        "front": "Mongo aggregation?",
        "back": "Pipeline stages for transform/analyze."
      },
      {
        "front": "connection strings?",
        "back": "Include auth, DB name, TLS options carefully."
      },
      {
        "front": "Redis CLUSTER?",
        "back": "Horizontal sharding across nodes."
      },
      {
        "front": "when not Redis?",
        "back": "Primary system of record needing complex queries — use a DB."
      }
    ]
  },
  {
    "id": "orm-odm",
    "title": "ORM/ODM (Prisma, Drizzle, TypeORM, Mongoose)",
    "cards": [
      {
        "front": "Prisma Client?",
        "back": "Type-safe query builder from schema.prisma."
      },
      {
        "front": "Prisma migrate?",
        "back": "Declarative schema → SQL migrations."
      },
      {
        "front": "Drizzle?",
        "back": "SQL-like TS ORM, lightweight, good control."
      },
      {
        "front": "TypeORM?",
        "back": "Decorators/entities; Active Record or Data Mapper styles."
      },
      {
        "front": "Mongoose?",
        "back": "ODM for Mongo with schemas, middleware, validation."
      },
      {
        "front": "repository pattern with ORM?",
        "back": "Wrap ORM behind ports for domain isolation."
      },
      {
        "front": "Prisma transactions?",
        "back": "$transaction array or interactive tx client."
      },
      {
        "front": "schema drift?",
        "back": "DB and schema out of sync — CI checks help."
      },
      {
        "front": "select only needed fields?",
        "back": "Avoid over-fetching; Prisma select/include carefully."
      },
      {
        "front": "soft relations?",
        "back": "Foreign keys vs application-level refs in Mongo."
      },
      {
        "front": "seed scripts?",
        "back": "Deterministic data for local/dev/test."
      },
      {
        "front": "raw queries escape hatch?",
        "back": "$queryRaw / sql`` when ORM is awkward."
      },
      {
        "front": "connection management?",
        "back": "Single client singleton in serverless carefully."
      },
      {
        "front": "Drizzle vs Prisma?",
        "back": "Drizzle closer to SQL; Prisma polished DX and migrations."
      },
      {
        "front": "ODM pitfalls?",
        "back": "Hidden queries, fat models, leaky abstractions."
      }
    ]
  },
  {
    "id": "testing",
    "title": "Testing & TDD (Jest, Vitest, Playwright)",
    "cards": [
      {
        "front": "What is TDD?",
        "back": "Red → green → refactor: write failing test first."
      },
      {
        "front": "Jest vs Vitest?",
        "back": "Vitest is Vite-native, often faster; Jest is established ecosystem."
      },
      {
        "front": "unit vs integration vs e2e?",
        "back": "Unit: isolated. Integration: modules/DB. E2E: full user flows."
      },
      {
        "front": "Playwright?",
        "back": "Modern browser e2e/automation with auto-waits."
      },
      {
        "front": "mock vs stub vs spy?",
        "back": "Mock behavior, stub returns, spy observes calls."
      },
      {
        "front": "test pyramid?",
        "back": "Many unit, fewer integration, few e2e."
      },
      {
        "front": "deterministic tests?",
        "back": "No real time/network flakiness; control clocks and seeds."
      },
      {
        "front": "coverage?",
        "back": "Useful signal, not a goal; prefer critical-path coverage."
      },
      {
        "front": "testing Express?",
        "back": "supertest or inject; mock DB ports."
      },
      {
        "front": "snapshot tests?",
        "back": "Catch UI/output drift; review carefully."
      },
      {
        "front": "contract tests?",
        "back": "Ensure API producer/consumer agreement."
      },
      {
        "front": "CI testing?",
        "back": "Run unit on PR; e2e on main or nightly if slow."
      },
      {
        "front": "factories/fixtures?",
        "back": "Build test data consistently."
      },
      {
        "front": "assertion libraries?",
        "back": "expect matchers; soft assertions sparingly."
      },
      {
        "front": "flaky test triage?",
        "back": "Quarantine, fix root race, add retries only as last resort."
      }
    ]
  },
  {
    "id": "auth-security",
    "title": "Auth & Security",
    "cards": [
      {
        "front": "Authentication vs authorization?",
        "back": "AuthN: who you are. AuthZ: what you may do."
      },
      {
        "front": "JWT structure?",
        "back": "header.payload.signature — verify signature and claims."
      },
      {
        "front": "access vs refresh tokens?",
        "back": "Short-lived access; longer refresh with rotation/revocation."
      },
      {
        "front": "password storage?",
        "back": "argon2/bcrypt hashing with salt — never plaintext."
      },
      {
        "front": "OWASP top risks?",
        "back": "Injection, broken auth, XSS, misconfig, SSRF…"
      },
      {
        "front": "helmet?",
        "back": "Sets security-related HTTP headers."
      },
      {
        "front": "CORS?",
        "back": "Browser enforces cross-origin rules; configure Allow-Origin carefully."
      },
      {
        "front": "CSRF?",
        "back": "Cross-site request forgery — tokens/SameSite cookies for cookie sessions."
      },
      {
        "front": "XSS defense?",
        "back": "Escape output, CSP, avoid dangerous HTML sinks."
      },
      {
        "front": "SQL injection?",
        "back": "Parameterized queries/ORM — never string-concat SQL."
      },
      {
        "front": "rate limiting?",
        "back": "Throttle abuse; Redis counters common."
      },
      {
        "front": "secrets management?",
        "back": "Env/secret manager — not git."
      },
      {
        "front": "OAuth2/OIDC?",
        "back": "Delegated auth; ID tokens vs access tokens."
      },
      {
        "front": "RBAC vs ABAC?",
        "back": "Roles vs attribute policies."
      },
      {
        "front": "dependency vulns?",
        "back": "npm audit, Dependabot, pin and patch."
      }
    ]
  },
  {
    "id": "devops-docker",
    "title": "Docker, K8s & CI/CD",
    "cards": [
      {
        "front": "What is Docker?",
        "back": "Package app + deps in images; run containers consistently."
      },
      {
        "front": "Dockerfile multi-stage?",
        "back": "Build in one stage; copy artifacts to slim runtime image."
      },
      {
        "front": "non-root user?",
        "back": "Run containers as non-root for security."
      },
      {
        "front": "HEALTHCHECK?",
        "back": "Container-level health; K8s prefers probes though."
      },
      {
        "front": "K8s Pod?",
        "back": "Smallest deployable unit — one or more containers."
      },
      {
        "front": "Deployment vs Service?",
        "back": "Deployment manages pods; Service networking/load-balance."
      },
      {
        "front": "liveness vs readiness?",
        "back": "livez restart; readyz remove from LB until ready."
      },
      {
        "front": "CI vs CD?",
        "back": "CI: build/test. CD: deploy automatically/safely."
      },
      {
        "front": "GitHub Actions?",
        "back": "YAML workflows on events (push/PR)."
      },
      {
        "front": "semantic versioning releases?",
        "back": "Tag images/git with semver."
      },
      {
        "front": "12-factor logs?",
        "back": "Stdout/stderr; aggregate externally."
      },
      {
        "front": "config via env?",
        "back": "Distinct from code; per-environment values."
      },
      {
        "front": "blue/green or canary?",
        "back": "Safer rollout strategies."
      },
      {
        "front": "infrastructure as code?",
        "back": "Terraform/Pulumi/CDK for cloud resources."
      },
      {
        "front": "observability triad?",
        "back": "Logs, metrics, traces."
      }
    ]
  },
  {
    "id": "cloud-aws",
    "title": "Cloud & AWS",
    "cards": [
      {
        "front": "EC2 vs Lambda?",
        "back": "VMs always-on vs event-driven serverless functions."
      },
      {
        "front": "S3 use?",
        "back": "Object storage for files/assets/backups."
      },
      {
        "front": "SQS?",
        "back": "Managed queue; decouple producers/consumers."
      },
      {
        "front": "SNS?",
        "back": "Pub/sub fanout to SQS/HTTP/email…"
      },
      {
        "front": "RDS?",
        "back": "Managed relational databases."
      },
      {
        "front": "IAM least privilege?",
        "back": "Grant only needed actions/resources."
      },
      {
        "front": "VPC basics?",
        "back": "Private network, subnets, security groups."
      },
      {
        "front": "CloudWatch?",
        "back": "Metrics, logs, alarms."
      },
      {
        "front": "API Gateway?",
        "back": "HTTP front door to Lambda/services."
      },
      {
        "front": "ECS/Fargate vs EKS?",
        "back": "Containers without/with Kubernetes control plane."
      },
      {
        "front": "presigned URLs?",
        "back": "Temporary direct S3 upload/download."
      },
      {
        "front": "AWS SDK v3?",
        "back": "Modular clients for Node."
      },
      {
        "front": "cold starts?",
        "back": "Lambda init latency — keep packages small, provision concurrency."
      },
      {
        "front": "cost controls?",
        "back": "Budgets, right-sizing, lifecycle policies on S3."
      },
      {
        "front": "multi-AZ?",
        "back": "High availability across failure domains."
      }
    ]
  },
  {
    "id": "messaging-microservices",
    "title": "Queues, Events & Microservices",
    "cards": [
      {
        "front": "Why message queues?",
        "back": "Buffer load, retry, decouple services."
      },
      {
        "front": "at-least-once delivery?",
        "back": "Consumers must be idempotent."
      },
      {
        "front": "Kafka vs SQS?",
        "back": "Kafka: log/stream, replay, partitions. SQS: simple managed queue."
      },
      {
        "front": "RabbitMQ?",
        "back": "Smart broker, routing exchanges, classic queues."
      },
      {
        "front": "event-driven architecture?",
        "back": "State changes emit events; reactions async."
      },
      {
        "front": "saga pattern?",
        "back": "Distributed transaction via compensating steps."
      },
      {
        "front": "outbox pattern?",
        "back": "Write DB + outbox atomically; publisher drains outbox."
      },
      {
        "front": "idempotency keys?",
        "back": "Clients send keys so retries don’t double-charge."
      },
      {
        "front": "dead-letter queues?",
        "back": "Isolate poison messages after N failures."
      },
      {
        "front": "API gateway?",
        "back": "Single entry; auth, routing, rate limits."
      },
      {
        "front": "service mesh?",
        "back": "mTLS, retries, observability between services (Istio/Linkerd)."
      },
      {
        "front": "gRPC?",
        "back": "HTTP/2 + protobuf — efficient service-to-service."
      },
      {
        "front": "GraphQL gateway?",
        "back": "BFF aggregating services — watch N+1."
      },
      {
        "front": "bounded contexts?",
        "back": "DDD: clear ownership boundaries between services."
      },
      {
        "front": "distributed tracing?",
        "back": "Trace IDs across async hops (W3C tracecontext)."
      }
    ]
  },
  {
    "id": "ai-llm-rag-mcp",
    "title": "AI, RAG, Agents & MCP",
    "cards": [
      {
        "front": "What is an LLM API call?",
        "back": "Send messages/prompt; receive completion; pay per tokens."
      },
      {
        "front": "temperature?",
        "back": "Higher → more random; lower → more deterministic."
      },
      {
        "front": "What is RAG?",
        "back": "Retrieve relevant docs; stuff into context; generate grounded answers."
      },
      {
        "front": "embeddings?",
        "back": "Vectors representing semantic meaning for similarity search."
      },
      {
        "front": "chunking?",
        "back": "Split documents so retrieval returns focused passages."
      },
      {
        "front": "vector database?",
        "back": "Stores embeddings for ANN search (pgvector, Pinecone, etc.)."
      },
      {
        "front": "hallucinations?",
        "back": "Model invents facts — mitigate with RAG, citations, validation."
      },
      {
        "front": "tool calling / agents?",
        "back": "Model selects tools; your runtime executes; loop until done."
      },
      {
        "front": "MCP?",
        "back": "Model Context Protocol — standard way to expose tools/resources to AI clients."
      },
      {
        "front": "system prompt?",
        "back": "High-priority instructions shaping behavior/safety."
      },
      {
        "front": "structured output?",
        "back": "JSON schema / tool args to get machine-parseable results."
      },
      {
        "front": "eval harness?",
        "back": "Golden sets + metrics to catch regressions in AI apps."
      },
      {
        "front": "rate limits & backoff?",
        "back": "Respect provider limits; exponential backoff + jitter."
      },
      {
        "front": "PII in prompts?",
        "back": "Redact; avoid sending secrets to third-party APIs."
      },
      {
        "front": "production AI checklist?",
        "back": "Observability, evals, guardrails, cost caps, fallbacks."
      }
    ]
  }
];
