import type { FlashcardDeck } from './types';

export const databasesSqlDeck: FlashcardDeck = {
  "id": "databases-sql",
  "slug": "databases-sql",
  "title": "Databases & SQL",
  "cards": [
    {
      "question": "SQL vs NoSQL?",
      "explanation": "SQL: relational, ACID, joins. NoSQL: flexible docs/kv, horizontal scale patterns."
    },
    {
      "question": "What is a primary key?",
      "explanation": "Unique identifier for a row; often surrogate id."
    },
    {
      "question": "indexes?",
      "explanation": "Speed lookups/sorts; cost writes and storage. Index selective columns."
    },
    {
      "question": "transactions?",
      "explanation": "Atomic groups of statements; COMMIT/ROLLBACK."
    },
    {
      "question": "isolation levels?",
      "explanation": "Read phenomena tradeoffs — RC vs RR vs serializable."
    },
    {
      "question": "N+1 problem?",
      "explanation": "Loop queries per row; fix with joins/includes/dataloader."
    },
    {
      "question": "migrations?",
      "explanation": "Versioned schema changes applied in order."
    },
    {
      "question": "connection pooling?",
      "explanation": "Reuse DB connections; size to DB limits."
    },
    {
      "question": "prepared statements?",
      "explanation": "Separate query/plan from data — safer and often faster."
    },
    {
      "question": "ORM vs SQL?",
      "explanation": "ORMs speed CRUD; raw SQL for complex analytics."
    },
    {
      "question": "Postgres JSONB?",
      "explanation": "Indexed JSON documents inside relational DB."
    },
    {
      "question": "EXPLAIN ANALYZE?",
      "explanation": "See query plan and actual timings."
    },
    {
      "question": "soft delete?",
      "explanation": "deleted_at column instead of removing rows."
    },
    {
      "question": "migrations in CI?",
      "explanation": "Expand/contract patterns for zero-downtime."
    },
    {
      "question": "SQLite use?",
      "explanation": "Great for local/dev/edge; not every multi-writer prod case."
    }
  ]
};
