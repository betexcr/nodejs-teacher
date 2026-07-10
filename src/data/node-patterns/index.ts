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
    subtitle: 'How Node schedules async work',
    pageTitle: 'The Node.js Event Loop',
    content: eventLoop,
  },
  {
    slug: 'streams-pipelines',
    title: 'Streams & Pipelines',
    subtitle: 'Backpressure-aware data flow',
    pageTitle: 'Streams and pipeline()',
    content: streamsPipelines,
  },
  {
    slug: 'error-handling',
    title: 'Error Handling',
    subtitle: 'Operational errors vs bugs',
    pageTitle: 'Error Handling Patterns',
    content: errorHandling,
  },
  {
    slug: 'middleware-composition',
    title: 'Middleware Composition',
    subtitle: 'Request pipelines in Express/Fastify',
    pageTitle: 'Middleware Composition',
    content: middlewareComposition,
  },
  {
    slug: 'plugin-architecture',
    title: 'Plugin Architecture',
    subtitle: 'Fastify-style encapsulation',
    pageTitle: 'Plugin Architecture',
    content: pluginArchitecture,
  },
  {
    slug: 'nest-modules',
    title: 'NestJS Modules',
    subtitle: 'DI boundaries and feature modules',
    pageTitle: 'NestJS Modules',
    content: nestModules,
  },
  {
    slug: 'repository-unit-of-work',
    title: 'Repository & Unit of Work',
    subtitle: 'Persist without leaking ORM details',
    pageTitle: 'Repository Pattern',
    content: repositoryUnitOfWork,
  },
  {
    slug: 'factory-strategy',
    title: 'Factory & Strategy',
    subtitle: 'Swap algorithms cleanly',
    pageTitle: 'Factory and Strategy',
    content: factoryStrategy,
  },
  {
    slug: 'circuit-breaker',
    title: 'Circuit Breaker',
    subtitle: 'Fail fast when dependencies melt',
    pageTitle: 'Circuit Breaker',
    content: circuitBreaker,
  },
  {
    slug: 'retry-backoff',
    title: 'Retry & Backoff',
    subtitle: 'Survive transient failures',
    pageTitle: 'Retry with Backoff',
    content: retryBackoff,
  },
  {
    slug: 'twelve-factor-config',
    title: 'Twelve-Factor Config',
    subtitle: 'Env-based configuration',
    pageTitle: 'Twelve-Factor Config',
    content: twelveFactorConfig,
  },
  {
    slug: 'cli-design',
    title: 'CLI Design',
    subtitle: 'argv, exit codes, UX',
    pageTitle: 'CLI Design',
    content: cliDesign,
  },
  {
    slug: 'logging-correlation',
    title: 'Logging & Correlation',
    subtitle: 'Request IDs across services',
    pageTitle: 'Logging Correlation',
    content: loggingCorrelation,
  },
  {
    slug: 'async-concurrency',
    title: 'Async Concurrency',
    subtitle: 'Limits, queues, and pools',
    pageTitle: 'Async Concurrency',
    content: asyncConcurrency,
  },
  {
    slug: 'clean-architecture',
    title: 'Clean Architecture',
    subtitle: 'Use-cases at the center',
    pageTitle: 'Clean Architecture in Node',
    content: cleanArchitecture,
  },
  {
    slug: 'hexagonal',
    title: 'Hexagonal Architecture',
    subtitle: 'Ports and adapters',
    pageTitle: 'Hexagonal Architecture',
    content: hexagonal,
  }
];

export function getPatternBySlug(slug: string): NodePattern | undefined {
  return nodePatterns.find((p) => p.slug === slug);
}
