import type { FlashcardDeck } from './types';

export const messagingMicroservicesDeck: FlashcardDeck = {
  "id": "messaging-microservices",
  "slug": "messaging-microservices",
  "title": "Queues, Events & Microservices",
  "cards": [
    {
      "question": "Why message queues?",
      "explanation": "Buffer load, retry, decouple services."
    },
    {
      "question": "at-least-once delivery?",
      "explanation": "Consumers must be idempotent."
    },
    {
      "question": "Kafka vs SQS?",
      "explanation": "Kafka: log/stream, replay, partitions. SQS: simple managed queue."
    },
    {
      "question": "RabbitMQ?",
      "explanation": "Smart broker, routing exchanges, classic queues."
    },
    {
      "question": "event-driven architecture?",
      "explanation": "State changes emit events; reactions async."
    },
    {
      "question": "saga pattern?",
      "explanation": "Distributed transaction via compensating steps."
    },
    {
      "question": "outbox pattern?",
      "explanation": "Write DB + outbox atomically; publisher drains outbox."
    },
    {
      "question": "idempotency keys?",
      "explanation": "Clients send keys so retries don’t double-charge."
    },
    {
      "question": "dead-letter queues?",
      "explanation": "Isolate poison messages after N failures."
    },
    {
      "question": "API gateway?",
      "explanation": "Single entry; auth, routing, rate limits."
    },
    {
      "question": "service mesh?",
      "explanation": "mTLS, retries, observability between services (Istio/Linkerd)."
    },
    {
      "question": "gRPC?",
      "explanation": "HTTP/2 + protobuf — efficient service-to-service."
    },
    {
      "question": "GraphQL gateway?",
      "explanation": "BFF aggregating services — watch N+1."
    },
    {
      "question": "bounded contexts?",
      "explanation": "DDD: clear ownership boundaries between services."
    },
    {
      "question": "distributed tracing?",
      "explanation": "Trace IDs across async hops (W3C tracecontext)."
    }
  ]
};
