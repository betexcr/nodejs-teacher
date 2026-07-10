import { jsFundamentalsDeck } from './js-fundamentals';
import { intermediateJsDeck } from './intermediate-js';
import { advancedJsDeck } from './advanced-js';
import { typescriptDeck } from './typescript';
import { nodeRuntimeDeck } from './node-runtime';
import { asyncEventLoopDeck } from './async-event-loop';
import { streamsBuffersDeck } from './streams-buffers';
import { modulesToolingDeck } from './modules-tooling';
import { expressDeck } from './express';
import { fastifyDeck } from './fastify';
import { nestjsDeck } from './nestjs';
import { databasesSqlDeck } from './databases-sql';
import { mongodbRedisDeck } from './mongodb-redis';
import { ormOdmDeck } from './orm-odm';
import { testingDeck } from './testing';
import { authSecurityDeck } from './auth-security';
import { devopsDockerDeck } from './devops-docker';
import { cloudAwsDeck } from './cloud-aws';
import { messagingMicroservicesDeck } from './messaging-microservices';
import { aiLlmRagMcpDeck } from './ai-llm-rag-mcp';

export * from './types';

export const flashcardDecks = [
  jsFundamentalsDeck,
  intermediateJsDeck,
  advancedJsDeck,
  typescriptDeck,
  nodeRuntimeDeck,
  asyncEventLoopDeck,
  streamsBuffersDeck,
  modulesToolingDeck,
  expressDeck,
  fastifyDeck,
  nestjsDeck,
  databasesSqlDeck,
  mongodbRedisDeck,
  ormOdmDeck,
  testingDeck,
  authSecurityDeck,
  devopsDockerDeck,
  cloudAwsDeck,
  messagingMicroservicesDeck,
  aiLlmRagMcpDeck,
];

export function getDeckBySlug(slug: string) {
  return flashcardDecks.find((d) => d.slug === slug);
}
