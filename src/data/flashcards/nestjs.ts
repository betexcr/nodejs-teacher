import type { FlashcardDeck } from './types';

export const nestjsDeck: FlashcardDeck = {
  "id": "nestjs",
  "slug": "nestjs",
  "title": "NestJS",
  "cards": [
    {
      "question": "What is NestJS?",
      "explanation": "Opinionated Node framework inspired by Angular: modules, DI, decorators."
    },
    {
      "question": "Module?",
      "explanation": "Groups providers/controllers; imports/exports for boundaries."
    },
    {
      "question": "Provider?",
      "explanation": "Injectable service registered in DI container."
    },
    {
      "question": "Controller?",
      "explanation": "HTTP routes via decorators @Get @Post…"
    },
    {
      "question": "Dependency injection?",
      "explanation": "Constructor injection; testing via overrides."
    },
    {
      "question": "Guards?",
      "explanation": "Authorization/authentication decisions before handlers."
    },
    {
      "question": "Interceptors?",
      "explanation": "AOP-style transform/extend request/response streams."
    },
    {
      "question": "Pipes?",
      "explanation": "Validation/transformation of inputs (ValidationPipe + class-validator)."
    },
    {
      "question": "Exception filters?",
      "explanation": "Map errors to HTTP responses centrally."
    },
    {
      "question": "ConfigModule?",
      "explanation": "Load env/config with validation."
    },
    {
      "question": "MikroORM/Prisma?",
      "explanation": "Integrate data layer as providers."
    },
    {
      "question": "Microservices?",
      "explanation": "Transport layers (Redis, Kafka, gRPC) with same DI model."
    },
    {
      "question": "Testing?",
      "explanation": "@nestjs/testing TestingModule for unit/e2e."
    },
    {
      "question": "when Nest?",
      "explanation": "Large teams needing structure; GraphQL/OpenAPI generators."
    },
    {
      "question": "overhead?",
      "explanation": "More boilerplate than Express — trade for consistency."
    }
  ]
};
