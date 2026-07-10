import type { FlashcardDeck } from './types';

export const mongodbRedisDeck: FlashcardDeck = {
  "id": "mongodb-redis",
  "slug": "mongodb-redis",
  "title": "NoSQL (MongoDB & Redis)",
  "cards": [
    {
      "question": "MongoDB document model?",
      "explanation": "BSON documents in collections; flexible schema."
    },
    {
      "question": "Mongo indexes?",
      "explanation": "Same idea as SQL — plan queries with explain."
    },
    {
      "question": "Redis use cases?",
      "explanation": "Cache, sessions, rate limits, queues, pub/sub, leaderboards."
    },
    {
      "question": "Redis data types?",
      "explanation": "string, hash, list, set, zset, stream…"
    },
    {
      "question": "cache-aside?",
      "explanation": "App reads cache; on miss load DB and populate cache."
    },
    {
      "question": "TTL?",
      "explanation": "Expire keys automatically — essential for caches."
    },
    {
      "question": "Redis persistence?",
      "explanation": "RDB snapshots and/or AOF — trade durability vs speed."
    },
    {
      "question": "Mongo transactions?",
      "explanation": "Multi-doc ACID on replica sets — use judiciously."
    },
    {
      "question": "ObjectId?",
      "explanation": "12-byte unique ids with timestamp component."
    },
    {
      "question": "Redis hot keys?",
      "explanation": "Shard or locally cache to avoid single-key bottlenecks."
    },
    {
      "question": "pub/sub limits?",
      "explanation": "Fire-and-forget; for reliability prefer streams/queues."
    },
    {
      "question": "Mongo aggregation?",
      "explanation": "Pipeline stages for transform/analyze."
    },
    {
      "question": "connection strings?",
      "explanation": "Include auth, DB name, TLS options carefully."
    },
    {
      "question": "Redis CLUSTER?",
      "explanation": "Horizontal sharding across nodes."
    },
    {
      "question": "when not Redis?",
      "explanation": "Primary system of record needing complex queries — use a DB."
    }
  ]
};
