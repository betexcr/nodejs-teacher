import type { NodePattern } from './types';
import eventLoop from './content/event-loop.md?raw';
import streamsPipelines from './content/streams-pipelines.md?raw';
import errorHandling from './content/error-handling.md?raw';
import middlewareComposition from './content/middleware-composition.md?raw';
import pluginArchitecture from './content/plugin-architecture.md?raw';
import nestModules from './content/nest-modules.md?raw';
import repositoryUnitOfWork from './content/repository-unit-of-work.md?raw';
import factoryStrategy from './content/factory-strategy.md?raw';
import circuitBreaker from './content/circuit-breaker.md?raw';
import retryBackoff from './content/retry-backoff.md?raw';
import twelveFactorConfig from './content/twelve-factor-config.md?raw';
import cliDesign from './content/cli-design.md?raw';
import loggingCorrelation from './content/logging-correlation.md?raw';
import asyncConcurrency from './content/async-concurrency.md?raw';
import cleanArchitecture from './content/clean-architecture.md?raw';
import hexagonal from './content/hexagonal.md?raw';

export const nodePatterns: NodePattern[] = [
  {
    slug: 'event-loop',
    title: 'Event Loop',
    subtitle: 'Phases, microtasks, and non-blocking I/O',
    pageTitle: 'Node.js Event Loop',
    content: eventLoop,
  },
  {
    slug: 'streams-pipelines',
    title: 'Streams & Pipelines',
    subtitle: 'Backpressure and memory-safe I/O',
    pageTitle: 'Streams & Pipelines in Node',
    content: streamsPipelines,
  },
  {
    slug: 'error-handling',
    title: 'Error Handling',
    subtitle: 'Operational errors, AppError, and HTTP mapping',
    pageTitle: 'Error Handling in Node APIs',
    content: errorHandling,
  },
  {
    slug: 'middleware-composition',
    title: 'Middleware Composition',
    subtitle: 'Cross-cutting HTTP concerns in order',
    pageTitle: 'Middleware Composition Pattern',
    content: middlewareComposition,
  },
  {
    slug: 'plugin-architecture',
    title: 'Plugin Architecture',
    subtitle: 'Fastify encapsulation and Nest modules',
    pageTitle: 'Plugin Architecture in Node Frameworks',
    content: pluginArchitecture,
  },
  {
    slug: 'nest-modules',
    title: 'NestJS Modules',
    subtitle: 'DI graph, providers, and boundaries',
    pageTitle: 'NestJS Modules Pattern',
    content: nestModules,
  },
  {
    slug: 'repository-unit-of-work',
    title: 'Repository & Unit of Work',
    subtitle: 'Persistence ports and transactions',
    pageTitle: 'Repository & Unit of Work',
    content: repositoryUnitOfWork,
  },
  {
    slug: 'factory-strategy',
    title: 'Factory & Strategy',
    subtitle: 'Pluggable algorithms and construction',
    pageTitle: 'Factory & Strategy Patterns',
    content: factoryStrategy,
  },
  {
    slug: 'circuit-breaker',
    title: 'Circuit Breaker',
    subtitle: 'Fail fast on unhealthy dependencies',
    pageTitle: 'Circuit Breaker Pattern',
    content: circuitBreaker,
  },
  {
    slug: 'retry-backoff',
    title: 'Retry & Backoff',
    subtitle: 'Transient failures with jitter',
    pageTitle: 'Retry & Exponential Backoff',
    content: retryBackoff,
  },
  {
    slug: 'twelve-factor-config',
    title: 'Twelve-Factor Config',
    subtitle: 'Environment variables and secrets',
    pageTitle: 'Twelve-Factor Configuration',
    content: twelveFactorConfig,
  },
  {
    slug: 'cli-design',
    title: 'CLI Design',
    subtitle: 'parseArgs, commander, and UX',
    pageTitle: 'CLI Design for Node Tools',
    content: cliDesign,
  },
  {
    slug: 'logging-correlation',
    title: 'Logging & Correlation',
    subtitle: 'Structured logs and request IDs',
    pageTitle: 'Logging & Correlation IDs',
    content: loggingCorrelation,
  },
  {
    slug: 'async-concurrency',
    title: 'Async Concurrency',
    subtitle: 'Pools, limits, and parallel I/O',
    pageTitle: 'Async Concurrency Patterns',
    content: asyncConcurrency,
  },
  {
    slug: 'clean-architecture',
    title: 'Clean Architecture',
    subtitle: 'Entities, use cases, adapters',
    pageTitle: 'Clean Architecture in Node',
    content: cleanArchitecture,
  },
  {
    slug: 'hexagonal',
    title: 'Hexagonal Architecture',
    subtitle: 'Ports and adapters',
    pageTitle: 'Hexagonal (Ports & Adapters)',
    content: hexagonal,
  }
];

export function getPatternBySlug(slug: string): NodePattern | undefined {
  return nodePatterns.find((p) => p.slug === slug);
}
