import { GITHUB_REPO, SITE_NAME } from './brand';

export const SEO_STATS = {
  challenges: 61,
  flashcardDecks: 20,
  flashcards: 300,
  patterns: 16,
  systemDesign: 21,
  basicsTopics: 20,
} as const;

export const PORTFOLIO_SITES = [
  { name: 'PythonTeacher', url: 'https://pythonprep.vercel.app', current: false },
  { name: 'NodeTeacher', url: 'https://nodeprep.vercel.app', current: true },
  { name: 'ReactTeacher', url: 'https://reactteacher.vercel.app', current: false },
] as const;

export const SITE_DESCRIPTION =
  'Free Node.js interview prep with coding challenges, flashcards, Node patterns, and backend system design walkthroughs.';

export const HOME_META = {
  title: `Node.js Interview Questions & Coding Challenges (Free) · ${SITE_NAME}`,
  description: `Practice ${SEO_STATS.challenges} Node.js interview challenges with solutions, ${SEO_STATS.flashcards}+ flashcards, ${SEO_STATS.patterns} patterns, and system design guides. No account. Progress saves in your browser.`,
  ogImageId: 'get-started',
} as const;

export const FAQ_ITEMS = [
  {
    question: 'Is NodeTeacher really free?',
    answer:
      'Yes. All challenges, flashcards, patterns, and system design guides are free with no account required. Progress saves in your browser via localStorage.',
  },
  {
    question: 'How do I prepare for a Node.js interview in 2 weeks?',
    answer:
      'Start with Node Basics, complete easy challenges daily, study 2–3 flashcard decks (async, Express, TypeScript), and read one pattern plus one system design guide per week. Use the progress dashboard on Get Started to track completion.',
  },
  {
    question: 'What Node.js topics are asked in backend interviews?',
    answer:
      'Common topics include the event loop, streams, Express or Fastify, NestJS modules, TypeScript, JWT auth, Prisma/Mongoose, Redis caching, testing with Vitest/Jest, and system design for APIs, queues, and WebSockets.',
  },
  {
    question: 'Do I need to install anything?',
    answer:
      'No for studying flashcards, patterns, and system design. For challenges, you can read requirements here and implement locally in your own editor with Node.js 20+ and TypeScript.',
  },
  {
    question: 'How does progress tracking work?',
    answer:
      'Challenge acceptance checklists, flashcard deck completion, and read status for guides are stored in your browser. No server account is required.',
  },
  {
    question: 'Are Node.js coding challenges enough for interviews?',
    answer:
      'They help with implementation skills, but pair them with flashcards for theory, patterns for architecture idioms, and system design for scalability discussions.',
  },
  {
    question: 'What Node.js version should I use?',
    answer: 'Solutions target Node.js 20+ with TypeScript. Use the same LTS version in interviews when possible.',
  },
  {
    question: 'How to explain the event loop in an interview?',
    answer:
      'Node runs JavaScript on a single thread with a libuv thread pool for I/O. The event loop processes timers, pending callbacks, poll, check, and close phases. Async work defers to callbacks; CPU-heavy tasks block the loop—use worker threads or offload to queues.',
  },
  {
    question: 'Can I use ChatGPT to prepare ethically?',
    answer:
      'Use AI to explain concepts and review your solutions after attempting challenges yourself. Do not paste interview questions during live interviews.',
  },
  {
    question: 'How to contribute challenges?',
    answer: `Open a pull request on ${GITHUB_REPO} following the challenge source format in scripts/challenges/.`,
  },
] as const;

export type BlogArticle = {
  slug: string;
  pillar: string;
  title: string;
  description: string;
  body: string;
};

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'complete-nodejs-interview-guide-2026',
    pillar: 'Interview Guides',
    title: 'Complete Node.js Interview Guide (2026)',
    description: 'A structured roadmap for Node.js backend and full-stack interviews.',
    body: `Node.js interviews in 2026 still test JavaScript fundamentals, async I/O, API design, and system thinking. Use this guide with NodeTeacher's challenges, flashcards, and system design walkthroughs.

## Week 1: Foundations
Review Node Basics on NodeTeacher, then complete 5 easy challenges. Study the JavaScript fundamentals and async event loop flashcard decks.

## Week 2: Web & testing
Read the Express and NestJS decks. Complete medium challenges on JWT middleware and Prisma queries. Skim the middleware composition pattern guide.

## Week 3: System design
Work through URL shortener, rate-limited API, and task queue guides. Practice explaining trade-offs aloud.

## Week 4: Mock interviews
Mix very-hard challenges with flashcard review. Record yourself answering "tell me about a Node.js project."

## What interviewers expect
Clear TypeScript types, idiomatic async/await, tests, error handling, and honest trade-off discussion beat memorized buzzwords.`,
  },
  {
    slug: 'backend-system-design-node-interview',
    pillar: 'System Design',
    title: 'Backend System Design for Node.js Interviews',
    description: 'How to approach scalable backend design discussions with Node.js examples.',
    body: `Backend system design interviews ask you to design APIs, data flows, and reliability—not just draw boxes.

## Start with requirements
Clarify read/write ratio, latency targets, consistency needs, and scale (QPS, storage).

## Node.js-specific angles
Discuss Express/Fastify service layout, worker threads vs cluster, BullMQ for background jobs, Redis caching, and Postgres with read replicas.

## Patterns to cite
Repository pattern, middleware composition, structured logging, and idempotent webhooks appear in NodeTeacher patterns and medium challenges.

## Practice on NodeTeacher
Study rate-limited API, task queue, real-time chat, and auth system guides. Link each component to a Node library you have used.`,
  },
  {
    slug: 'node-async-event-loop-interview',
    pillar: 'Core Concepts',
    title: 'Node.js Event Loop Interview Deep Dive',
    description: 'Timers, microtasks, libuv, and async pitfalls for interviews.',
    body: `The event loop is the most common Node.js interview topic. Interviewers want to know you understand non-blocking I/O.

## High-yield concepts
- Call stack vs task queue vs microtask queue
- setImmediate vs setTimeout ordering
- process.nextTick vs Promise.then
- When the thread pool handles fs/crypto/dns
- Why CPU work blocks the loop

## How to answer
Give a one-sentence definition, a when-to-use rule, and a short code sketch. NodeTeacher's event loop pattern guide includes copyable examples.

## Connect to challenges
Easy challenges on buffers and streams plus the async event loop flashcard deck reinforce these concepts hands-on.`,
  },
  {
    slug: 'node-interview-questions-2026',
    pillar: 'Interview Questions',
    title: 'Node.js Interview Questions for 2026',
    description: 'Frequently asked Node.js interview topics with study links.',
    body: `Focus on the event loop, streams, middleware, async/await, testing, and web frameworks. Use flashcard decks tagged node-runtime, async-event-loop, express, and nestjs on NodeTeacher.`,
  },
  {
    slug: 'node-data-structures-interview',
    pillar: 'Interview Questions',
    title: 'JavaScript Data Structures for Node Interviews',
    description: 'Maps, Sets, arrays, and when to use each in Node.js.',
    body: `Know time complexity for array vs Map lookups, when to use Sets for deduplication, and how WeakMap helps with caches. Practice with easy challenges on map-set-unique and string parsing.`,
  },
  {
    slug: 'express-vs-fastify-interview',
    pillar: 'Comparisons',
    title: 'Express vs Fastify: Interview Comparison',
    description: 'When to recommend each framework in system design discussions.',
    body: `Express is ubiquitous and flexible; Fastify adds schema validation, faster routing, and plugin encapsulation. For new APIs with typed contracts, prefer Fastify. For legacy apps or vast middleware ecosystems, Express remains valid.`,
  },
  {
    slug: 'node-streams-interview-questions',
    pillar: 'Interview Questions',
    title: 'Node.js Streams Interview Questions',
    description: 'Readable, Writable, Transform, and backpressure explained.',
    body: `Streams process data in chunks without loading entire files into memory. Discuss backpressure, pipeline(), and when to use streams vs buffers. Study the streams-pipelines pattern guide and stream-lines easy challenge.`,
  },
  {
    slug: 'typescript-node-interview-guide',
    pillar: 'Interview Questions',
    title: 'TypeScript with Node.js Interview Guide',
    description: 'Types, generics, and strict mode for backend interviews.',
    body: `TypeScript documents API contracts and catches bugs at compile time. Discuss strict mode, unknown vs any, and typing Express/Fastify handlers. Review the TypeScript flashcard deck and typescript-util easy challenge.`,
  },
  {
    slug: 'nestjs-interview-questions',
    pillar: 'Interview Questions',
    title: 'NestJS Interview Questions',
    description: 'Modules, providers, guards, and dependency injection.',
    body: `NestJS structures Node apps with decorators and DI. Explain modules, providers, guards, interceptors, and pipes. Study the nestjs flashcard deck and nestjs-module medium challenge.`,
  },
  {
    slug: 'node-testing-vitest-jest-interview',
    pillar: 'Interview Questions',
    title: 'Node.js Testing (Vitest/Jest) Interview Guide',
    description: 'Unit tests, mocks, and integration tests in Node.',
    body: `Discuss test doubles, mocking modules, supertest for HTTP, and when to use integration vs unit tests. Complete the vitest-sum easy challenge and testing flashcard deck.`,
  },
  {
    slug: 'two-week-nodejs-interview-study-plan',
    pillar: 'Study Plans',
    title: '2-Week Node.js Interview Study Plan',
    description: 'A day-by-day plan using NodeTeacher resources.',
    body: `Days 1–3: Node Basics + 3 easy challenges/day. Days 4–7: two flashcard decks + patterns. Days 8–10: medium challenges. Days 11–12: system design guides. Days 13–14: mock interviews and review weak flashcards.`,
  },
  {
    slug: 'best-free-nodejs-interview-prep',
    pillar: 'Comparisons',
    title: 'Best Free Node.js Interview Prep Resources',
    description: 'How NodeTeacher compares to other free options.',
    body: `NodeTeacher combines challenges with acceptance criteria, spaced flashcards, patterns, and system design in one free site. Pair it with official Node.js docs and your own project portfolio.`,
  },
  {
    slug: 'node-system-design-without-faang-scale',
    pillar: 'System Design',
    title: 'Node.js System Design Without FAANG Scale',
    description: 'Realistic system design for mid-size companies.',
    body: `You do not need billion-user scale. Focus on clear API design, Postgres schema, Redis cache, BullMQ workers, observability, and Docker deployment. NodeTeacher system design guides use realistic QPS examples.`,
  },
];

export const COMPARE_PAGES: Record<
  string,
  { title: string; description: string; body: string }
> = {
  'nodeprep-vs-exercism': {
    title: 'NodeTeacher vs Exercism',
    description: 'Comparing practice platforms for Node.js interviews.',
    body: `Exercism offers mentored exercises across languages. NodeTeacher is Node.js-focused with interview-specific flashcards, backend patterns, and system design—optimized for job prep rather than language discovery.`,
  },
  'nodeprep-vs-freecodecamp': {
    title: 'NodeTeacher vs freeCodeCamp',
    description: 'Interview prep vs full-stack curriculum.',
    body: `freeCodeCamp teaches broad web development with certifications. NodeTeacher drills interview skills: timed challenges with acceptance criteria, flashcards for quick recall, and system design walkthroughs. Use freeCodeCamp to learn; use NodeTeacher to prepare for interviews.`,
  },
  'free-nodejs-interview-prep-resources': {
    title: 'Free Node.js Interview Prep Resources Compared',
    description: 'A roundup of free tools including NodeTeacher.',
    body: `Combine NodeTeacher challenges and flashcards with official Node.js documentation, Express/Fastify docs, and NestJS guides. Avoid paid bootcamp pressure until you exhaust free structured practice.`,
  },
};

export function getBlogArticle(slug: string) {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
