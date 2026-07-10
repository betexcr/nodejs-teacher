import type { FlashcardDeck } from './types';

export const ormOdmDeck: FlashcardDeck = {
  "id": "orm-odm",
  "slug": "orm-odm",
  "title": "ORM/ODM (Prisma, Drizzle, TypeORM, Mongoose)",
  "cards": [
    {
      "question": "Prisma Client?",
      "explanation": "Type-safe query builder from schema.prisma."
    },
    {
      "question": "Prisma migrate?",
      "explanation": "Declarative schema → SQL migrations."
    },
    {
      "question": "Drizzle?",
      "explanation": "SQL-like TS ORM, lightweight, good control."
    },
    {
      "question": "TypeORM?",
      "explanation": "Decorators/entities; Active Record or Data Mapper styles."
    },
    {
      "question": "Mongoose?",
      "explanation": "ODM for Mongo with schemas, middleware, validation."
    },
    {
      "question": "repository pattern with ORM?",
      "explanation": "Wrap ORM behind ports for domain isolation."
    },
    {
      "question": "Prisma transactions?",
      "explanation": "$transaction array or interactive tx client."
    },
    {
      "question": "schema drift?",
      "explanation": "DB and schema out of sync — CI checks help."
    },
    {
      "question": "select only needed fields?",
      "explanation": "Avoid over-fetching; Prisma select/include carefully."
    },
    {
      "question": "soft relations?",
      "explanation": "Foreign keys vs application-level refs in Mongo."
    },
    {
      "question": "seed scripts?",
      "explanation": "Deterministic data for local/dev/test."
    },
    {
      "question": "raw queries escape hatch?",
      "explanation": "$queryRaw / sql`` when ORM is awkward."
    },
    {
      "question": "connection management?",
      "explanation": "Single client singleton in serverless carefully."
    },
    {
      "question": "Drizzle vs Prisma?",
      "explanation": "Drizzle closer to SQL; Prisma polished DX and migrations."
    },
    {
      "question": "ODM pitfalls?",
      "explanation": "Hidden queries, fat models, leaky abstractions."
    }
  ]
};
