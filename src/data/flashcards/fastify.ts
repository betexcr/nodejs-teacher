import type { FlashcardDeck } from './types';

export const fastifyDeck: FlashcardDeck = {
  "id": "fastify",
  "slug": "fastify",
  "title": "Fastify",
  "cards": [
    {
      "question": "What is Fastify?",
      "explanation": "Fast, schema-aware Node framework with good DX and plugins."
    },
    {
      "question": "Why schemas?",
      "explanation": "JSON Schema validation + serialization speed and OpenAPI."
    },
    {
      "question": "plugins?",
      "explanation": "encapsulated modules via fastify-plugin; share decorators carefully."
    },
    {
      "question": "decorators?",
      "explanation": "app.decorate adds properties — DI-like sharing."
    },
    {
      "question": "hooks?",
      "explanation": "onRequest, preHandler, onSend lifecycle hooks."
    },
    {
      "question": "encapsulation?",
      "explanation": "Plugins get isolated context unless you break it with fastify-plugin."
    },
    {
      "question": "validation errors?",
      "explanation": "Schema failures return 400 by default — customize error handler."
    },
    {
      "question": "logging?",
      "explanation": "Pino built-in; child loggers per request."
    },
    {
      "question": "TypeScript?",
      "explanation": "Fastify type providers improve handler typing with schemas."
    },
    {
      "question": "under pressure?",
      "explanation": "Graceful load shedding plugin when event loop lag spikes."
    },
    {
      "question": "sensible defaults?",
      "explanation": "@fastify/sensible adds httpErrors helpers."
    },
    {
      "question": "static?",
      "explanation": "@fastify/static for assets."
    },
    {
      "question": "websocket?",
      "explanation": "@fastify/websocket plugin."
    },
    {
      "question": "vs Express?",
      "explanation": "Faster, schema-first; different middleware model (plugins/hooks)."
    },
    {
      "question": "testing?",
      "explanation": "app.inject() for HTTP without binding a port."
    }
  ]
};
