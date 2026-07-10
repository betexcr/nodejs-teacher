import { readFileSync, readdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import challengeIndex from '../src/data/challenges-index.json' with { type: 'json' };

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const DIFFICULTY_LABELS = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
  'very-hard': 'Very Hard',
};

const DIFFICULTY_ACCENTS = {
  easy: { accent: '#34d399', accent2: '#5b9fd4' },
  medium: { accent: '#47bfff', accent2: '#5b9fd4' },
  hard: { accent: '#f59e0b', accent2: '#863bff' },
  'very-hard': { accent: '#f43f5e', accent2: '#863bff' },
};

const FLASHCARD_ACCENTS = [
  { accent: '#34d399', accent2: '#5b9fd4' },
  { accent: '#a78bfa', accent2: '#863bff' },
  { accent: '#47bfff', accent2: '#5b9fd4' },
  { accent: '#2dd4bf', accent2: '#34d399' },
  { accent: '#f472b6', accent2: '#863bff' },
];

const SYSTEM_DESIGN_ACCENTS = [
  { accent: '#f59e0b', accent2: '#863bff' },
  { accent: '#fb923c', accent2: '#f59e0b' },
  { accent: '#a78bfa', accent2: '#863bff' },
  { accent: '#47bfff', accent2: '#5b9fd4' },
];

const NODE_PATTERNS_ACCENTS = [
  { accent: '#5FA04E', accent2: '#68A063' },
  { accent: '#3b9f7a', accent2: '#68A063' },
  { accent: '#47bfff', accent2: '#68A063' },
  { accent: '#34d399', accent2: '#3b9f7a' },
];

const systemDesignProblems = [
  { slug: 'rate-limited-api', title: 'Rate-Limited API', subtitle: 'Express/Fastify middleware, Redis counters' },
  { slug: 'url-shortener', title: 'URL Shortener', subtitle: 'Base62 codes, cache-aside' },
  { slug: 'task-queue', title: 'Task Queue', subtitle: 'BullMQ / SQS workers, retries' },
  { slug: 'realtime-chat', title: 'Real-Time Chat', subtitle: 'WebSockets, Redis pub/sub' },
  { slug: 'auth-system', title: 'Auth System', subtitle: 'JWT + refresh tokens' },
  { slug: 'file-upload-s3', title: 'File Upload (S3)', subtitle: 'Presigned URLs, multipart' },
  { slug: 'search-autocomplete', title: 'Search Autocomplete', subtitle: 'Debounced API, caching' },
  { slug: 'analytics-pipeline', title: 'Analytics Pipeline', subtitle: 'Event ingestion, aggregation' },
  { slug: 'multi-tenant-saas', title: 'Multi-Tenant SaaS', subtitle: 'Org scoping, row-level security' },
  { slug: 'notification-service', title: 'Notification Service', subtitle: 'Push, email, in-app inbox' },
  { slug: 'payment-webhooks', title: 'Payment Webhooks', subtitle: 'Idempotency, signature verify' },
  { slug: 'caching-redis', title: 'Caching (Redis)', subtitle: 'Cache-aside, TTL, invalidation' },
  { slug: 'scheduled-jobs', title: 'Scheduled Jobs', subtitle: 'Cron, BullMQ repeatable jobs' },
  { slug: 'log-aggregation', title: 'Log Aggregation', subtitle: 'Structured logs, correlation IDs' },
  { slug: 'feature-flags', title: 'Feature Flags', subtitle: 'Rollouts, A/B bucketing' },
  { slug: 'rag-qa-api', title: 'RAG Q&A API', subtitle: 'Embeddings, chunking, retrieval' },
  { slug: 'llm-agent-tools', title: 'LLM Agent with Tools', subtitle: 'Tool use, orchestration' },
  { slug: 'vector-search', title: 'Vector Search', subtitle: 'pgvector, similarity search' },
  { slug: 'etl-pipeline', title: 'ETL Pipeline', subtitle: 'Batch ingest, transforms' },
  { slug: 'observability-stack', title: 'Observability Stack', subtitle: 'Metrics, traces, alerts' },
  { slug: 'multi-region-deploy', title: 'Multi-Region Deploy', subtitle: 'Active-passive, failover' },
];

const nodePatterns = [
  { slug: 'event-loop', title: 'Event Loop', subtitle: 'How Node schedules async work' },
  { slug: 'streams-pipelines', title: 'Streams & Pipelines', subtitle: 'Backpressure-aware data flow' },
  { slug: 'error-handling', title: 'Error Handling', subtitle: 'Operational errors vs bugs' },
  { slug: 'middleware-composition', title: 'Middleware Composition', subtitle: 'Request pipelines' },
  { slug: 'plugin-architecture', title: 'Plugin Architecture', subtitle: 'Fastify-style encapsulation' },
  { slug: 'nest-modules', title: 'NestJS Modules', subtitle: 'DI boundaries' },
  { slug: 'repository-unit-of-work', title: 'Repository & Unit of Work', subtitle: 'Persist without leaking ORM' },
  { slug: 'factory-strategy', title: 'Factory & Strategy', subtitle: 'Swap algorithms cleanly' },
  { slug: 'circuit-breaker', title: 'Circuit Breaker', subtitle: 'Fail fast on dependency failure' },
  { slug: 'retry-backoff', title: 'Retry & Backoff', subtitle: 'Survive transient failures' },
  { slug: 'twelve-factor-config', title: 'Twelve-Factor Config', subtitle: 'Env-based configuration' },
  { slug: 'cli-design', title: 'CLI Design', subtitle: 'argv, exit codes, UX' },
  { slug: 'logging-correlation', title: 'Logging & Correlation', subtitle: 'Request IDs across services' },
  { slug: 'async-concurrency', title: 'Async Concurrency', subtitle: 'Limits, queues, and pools' },
  { slug: 'clean-architecture', title: 'Clean Architecture', subtitle: 'Use-cases at the center' },
  { slug: 'hexagonal', title: 'Hexagonal Architecture', subtitle: 'Ports and adapters' },
];

function loadFlashcardDecks() {
  const dir = join(root, 'src/data/flashcards');
  return readdirSync(dir)
    .filter((f) => f.endsWith('.ts') && f !== 'types.ts' && f !== 'index.ts')
    .map((file) => {
      const content = readFileSync(join(dir, file), 'utf8');
      const slug = content.match(/"slug":\s*"([^"]+)"/)?.[1];
      const title = content.match(/"title":\s*"([^"]+)"/)?.[1];
      const cardCount = (content.match(/"question":/g) ?? []).length;
      if (!slug || !title) throw new Error(`Could not parse flashcard deck: ${file}`);
      return { slug, title, cardCount };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

/** @typedef {{ id: string; badge: string; title: string; subtitle: string; accent: string; accent2: string; icon: string; pathname?: string; pageTitle?: string; pageDescription?: string }} OgEntry */

/** @returns {{ images: OgEntry[]; routes: Record<string, { title: string; description: string; ogImageId: string }> }} */
export function buildOgSources() {
  /** @type {OgEntry[]} */
  const images = [];
  /** @type {Record<string, { title: string; description: string; ogImageId: string }>} */
  const routes = {};

  const baseImages = [
    {
      id: 'default',
      badge: 'Interview prep',
      title: 'NodeTeacher',
      subtitle: 'Challenges, flashcards & system design for Node.js interviews',
      accent: '#5FA04E',
      accent2: '#68A063',
      icon: '⬢',
    },
    {
      id: 'get-started',
      badge: 'Get started',
      title: 'Start here',
      subtitle: 'Setup, study paths, and how to use NodeTeacher',
      accent: '#5FA04E',
      accent2: '#68A063',
      icon: '✦',
      pathname: '/get-started',
      pageTitle: 'Get Started · NodeTeacher',
      pageDescription: 'Setup, study paths, and how to get the most from NodeTeacher.',
    },
    {
      id: 'node-basics',
      badge: 'For starters',
      title: 'Node Basics',
      subtitle: 'From zero: types, if, loops, functions — then challenges',
      accent: '#5FA04E',
      accent2: '#3b9f7a',
      icon: '{ }',
      pathname: '/node-basics',
      pageTitle: 'Node Basics · NodeTeacher',
      pageDescription:
        'Node.js from zero: modules, async, TypeScript, npm, files, HTTP, and testing.',
    },
    {
      id: 'challenges',
      badge: 'Node challenges',
      title: 'Code challenges',
      subtitle: 'Hands-on exercises from easy to very hard',
      accent: '#47bfff',
      accent2: '#68A063',
      icon: '</>',
      pathname: '/challenges',
      pageTitle: 'Node Challenges · NodeTeacher',
      pageDescription:
        'Hands-on Node.js coding challenges from easy to very hard with acceptance criteria.',
    },
    {
      id: 'flashcards',
      badge: 'Flashcards',
      title: 'Quick review',
      subtitle: '300 cards across Express, Nest, TypeScript & more',
      accent: '#34d399',
      accent2: '#68A063',
      icon: '▤',
      pathname: '/flashcards',
      pageTitle: 'Flashcards · NodeTeacher',
      pageDescription: 'Quick-review flashcards for Express, NestJS, TypeScript, RAG, MCP, and more.',
    },
    {
      id: 'node-patterns',
      badge: 'Node patterns',
      title: 'Patterns',
      subtitle: 'Event loop, streams, middleware, clean architecture & more',
      accent: '#3b9f7a',
      accent2: '#68A063',
      icon: '◈',
      pathname: '/node-patterns',
      pageTitle: 'Node Patterns · NodeTeacher',
      pageDescription:
        'Node.js idioms and design patterns with examples for interviews and production code.',
    },
    {
      id: 'system-design',
      badge: 'System design',
      title: 'Architecture',
      subtitle: 'Backend system design walkthroughs for interviews',
      accent: '#f59e0b',
      accent2: '#68A063',
      icon: '⎇',
      pathname: '/system-design',
      pageTitle: 'System Design · NodeTeacher',
      pageDescription: 'Backend system design problems and interview walkthroughs with Node.js.',
    },
  ];

  for (const img of baseImages) {
    images.push(img);
    if (img.pathname) {
      routes[img.pathname] = {
        title: img.pageTitle,
        description: img.pageDescription,
        ogImageId: img.id,
      };
    }
  }

  const decks = loadFlashcardDecks();
  decks.forEach((deck, i) => {
    const colors = FLASHCARD_ACCENTS[i % FLASHCARD_ACCENTS.length];
    const id = `flashcards/${deck.slug}`;
    const pathname = `/flashcards/${deck.slug}`;
    images.push({
      id,
      badge: 'Flashcards',
      title: deck.title,
      subtitle: `${deck.cardCount} interview flashcards`,
      icon: '▤',
      ...colors,
      pathname,
      pageTitle: `${deck.title} · Flashcards`,
      pageDescription: `Study ${deck.cardCount} flashcards on ${deck.title} for Node.js interviews.`,
    });
    routes[pathname] = {
      title: `${deck.title} · Flashcards`,
      description: `Study ${deck.cardCount} flashcards on ${deck.title} for Node.js interviews.`,
      ogImageId: id,
    };
  });

  for (const [difficulty, challenges] of Object.entries(challengeIndex)) {
    const label = DIFFICULTY_LABELS[difficulty];
    const colors = DIFFICULTY_ACCENTS[difficulty];
    const sectionId = `challenges/${difficulty}`;
    const sectionPath = `/challenges/${difficulty}`;
    images.push({
      id: sectionId,
      badge: label,
      title: `${label} challenges`,
      subtitle: `${challenges.length} hands-on Node.js exercises`,
      icon: '</>',
      ...colors,
      pathname: sectionPath,
      pageTitle: `${label} Challenges · NodeTeacher`,
      pageDescription: `${challenges.length} ${label.toLowerCase()} Node.js coding challenges with acceptance criteria and solutions.`,
    });
    routes[sectionPath] = {
      title: `${label} Challenges · NodeTeacher`,
      description: `${challenges.length} ${label.toLowerCase()} Node.js coding challenges with acceptance criteria and solutions.`,
      ogImageId: sectionId,
    };

    for (const challenge of challenges) {
      const id = `challenges/${difficulty}/${challenge.slug}`;
      const pathname = `/challenges/${difficulty}/${challenge.slug}`;
      images.push({
        id,
        badge: `${label} challenge`,
        title: challenge.title,
        subtitle: `${challenge.acceptance.length} acceptance criteria`,
        icon: '</>',
        ...colors,
        pathname,
        pageTitle: `${challenge.title} · ${label}`,
        pageDescription: `${label} Node.js challenge: ${challenge.title}. Practice with acceptance criteria and a solution walkthrough.`,
      });
      routes[pathname] = {
        title: `${challenge.title} · ${label}`,
        description: `${label} Node.js challenge: ${challenge.title}. Practice with acceptance criteria and a solution walkthrough.`,
        ogImageId: id,
      };
    }
  }

  systemDesignProblems.forEach((problem, i) => {
    const colors = SYSTEM_DESIGN_ACCENTS[i % SYSTEM_DESIGN_ACCENTS.length];
    const id = `system-design/${problem.slug}`;
    const pathname = `/system-design/${problem.slug}`;
    images.push({
      id,
      badge: 'System design',
      title: problem.title,
      subtitle: problem.subtitle,
      icon: '⎇',
      ...colors,
      pathname,
      pageTitle: `${problem.title} · System Design`,
      pageDescription: `Backend system design: ${problem.subtitle}. Interview walkthrough on NodeTeacher.`,
    });
    routes[pathname] = {
      title: `${problem.title} · System Design`,
      description: `Backend system design: ${problem.subtitle}. Interview walkthrough on NodeTeacher.`,
      ogImageId: id,
    };
  });

  nodePatterns.forEach((pattern, i) => {
    const colors = NODE_PATTERNS_ACCENTS[i % NODE_PATTERNS_ACCENTS.length];
    const id = `node-patterns/${pattern.slug}`;
    const pathname = `/node-patterns/${pattern.slug}`;
    images.push({
      id,
      badge: 'Node patterns',
      title: pattern.title,
      subtitle: pattern.subtitle,
      icon: '◈',
      ...colors,
      pathname,
      pageTitle: `${pattern.title} · Node Patterns`,
      pageDescription: `Node pattern guide: ${pattern.subtitle}. Examples and tradeoffs on NodeTeacher.`,
    });
    routes[pathname] = {
      title: `${pattern.title} · Node Patterns`,
      description: `Node pattern guide: ${pattern.subtitle}. Examples and tradeoffs on NodeTeacher.`,
      ogImageId: id,
    };
  });

  return { images, routes };
}
