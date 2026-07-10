import type { SystemDesignProblem } from './types';
import rateLimitedApi from './content/rate-limited-api.md?raw';
import urlShortener from './content/url-shortener.md?raw';
import taskQueue from './content/task-queue.md?raw';
import realtimeChat from './content/realtime-chat.md?raw';
import authSystem from './content/auth-system.md?raw';
import fileUploadS3 from './content/file-upload-s3.md?raw';
import searchAutocomplete from './content/search-autocomplete.md?raw';
import analyticsPipeline from './content/analytics-pipeline.md?raw';
import multiTenantSaas from './content/multi-tenant-saas.md?raw';
import notificationService from './content/notification-service.md?raw';
import paymentWebhooks from './content/payment-webhooks.md?raw';
import cachingRedis from './content/caching-redis.md?raw';
import scheduledJobs from './content/scheduled-jobs.md?raw';
import logAggregation from './content/log-aggregation.md?raw';
import featureFlags from './content/feature-flags.md?raw';
import ragQaApi from './content/rag-qa-api.md?raw';
import llmAgentTools from './content/llm-agent-tools.md?raw';
import vectorSearch from './content/vector-search.md?raw';
import etlPipeline from './content/etl-pipeline.md?raw';
import observabilityStack from './content/observability-stack.md?raw';
import multiRegionDeploy from './content/multi-region-deploy.md?raw';

export const systemDesignProblems: SystemDesignProblem[] = [
  { slug: 'rate-limited-api', title: 'Rate-Limited API', subtitle: 'Express/Fastify middleware, Redis counters', pageTitle: 'Rate-Limited API (Node)', content: rateLimitedApi },
  { slug: 'url-shortener', title: 'URL Shortener', subtitle: 'Base62 codes, Redis cache-aside', pageTitle: 'URL Shortener Service', content: urlShortener },
  { slug: 'task-queue', title: 'Task Queue', subtitle: 'BullMQ / SQS workers, retries, DLQ', pageTitle: 'Background Task Queue', content: taskQueue },
  { slug: 'realtime-chat', title: 'Real-Time Chat', subtitle: 'WebSockets, Redis pub/sub', pageTitle: 'Real-Time Chat (WebSockets)', content: realtimeChat },
  { slug: 'auth-system', title: 'Auth System', subtitle: 'JWT access tokens, refresh rotation, RBAC', pageTitle: 'Authentication System (JWT)', content: authSystem },
  { slug: 'file-upload-s3', title: 'File Upload (S3)', subtitle: 'Presigned URLs, multipart, metadata', pageTitle: 'File Upload Pipeline (S3)', content: fileUploadS3 },
  { slug: 'search-autocomplete', title: 'Search Autocomplete', subtitle: 'OpenSearch typeahead, Redis cache', pageTitle: 'Search Autocomplete API', content: searchAutocomplete },
  { slug: 'analytics-pipeline', title: 'Analytics Pipeline', subtitle: 'Kafka ingest, rollups, event schemas', pageTitle: 'Analytics Event Pipeline', content: analyticsPipeline },
  { slug: 'multi-tenant-saas', title: 'Multi-Tenant SaaS', subtitle: 'Org scoping, row-level security', pageTitle: 'Multi-Tenant SaaS', content: multiTenantSaas },
  { slug: 'notification-service', title: 'Notification Service', subtitle: 'Push, email, in-app inbox', pageTitle: 'Notification Service', content: notificationService },
  { slug: 'payment-webhooks', title: 'Payment Webhooks', subtitle: 'Idempotency, signature verify', pageTitle: 'Payment Webhooks', content: paymentWebhooks },
  { slug: 'caching-redis', title: 'Caching (Redis)', subtitle: 'Cache-aside, TTL, invalidation', pageTitle: 'Caching with Redis', content: cachingRedis },
  { slug: 'scheduled-jobs', title: 'Scheduled Jobs', subtitle: 'Cron, BullMQ repeatable, leases', pageTitle: 'Scheduled Jobs', content: scheduledJobs },
  { slug: 'log-aggregation', title: 'Log Aggregation', subtitle: 'Pino JSON logs, correlation IDs', pageTitle: 'Log Aggregation', content: logAggregation },
  { slug: 'feature-flags', title: 'Feature Flags', subtitle: 'Rollouts, A/B bucketing', pageTitle: 'Feature Flags', content: featureFlags },
  { slug: 'rag-qa-api', title: 'RAG Q&A API', subtitle: 'Embeddings, chunking, retrieval', pageTitle: 'RAG Q&A API', content: ragQaApi },
  { slug: 'llm-agent-tools', title: 'LLM Agent with Tools', subtitle: 'Tool use, orchestration', pageTitle: 'LLM Agent with Tools', content: llmAgentTools },
  { slug: 'vector-search', title: 'Vector Search', subtitle: 'pgvector, similarity search', pageTitle: 'Vector Search', content: vectorSearch },
  { slug: 'etl-pipeline', title: 'ETL Pipeline', subtitle: 'Batch ingest, transforms', pageTitle: 'ETL Pipeline', content: etlPipeline },
  { slug: 'observability-stack', title: 'Observability Stack', subtitle: 'OpenTelemetry metrics & traces', pageTitle: 'Observability Stack', content: observabilityStack },
  { slug: 'multi-region-deploy', title: 'Multi-Region Deploy', subtitle: 'Active-passive, failover', pageTitle: 'Multi-Region Deploy', content: multiRegionDeploy },
];

export function getProblemBySlug(slug: string): SystemDesignProblem | undefined {
  return systemDesignProblems.find((p) => p.slug === slug);
}

export const getSystemDesignBySlug = getProblemBySlug;
