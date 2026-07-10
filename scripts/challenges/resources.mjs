/**
 * Curated docs per Node.js challenge (2-4 links). Keys: {difficulty}/{slug}
 */

/** @type {Record<string, { title: string; url: string }[]>} */
const CHALLENGE_RESOURCES = {};

/** @type {Record<string, string>} */
const TOPIC_LEARN_URLS = {
  express: 'https://expressjs.com/',
  fastify: 'https://fastify.dev/docs/latest/',
  nestjs: 'https://docs.nestjs.com/',
  prisma: 'https://www.prisma.io/docs',
  redis: 'https://redis.io/docs/',
  jwt: 'https://jwt.io/introduction',
  vitest: 'https://vitest.dev/guide/',
  typescript: 'https://www.typescriptlang.org/docs/',
  streams: 'https://nodejs.org/api/stream.html',
  'event-loop': 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick',
  zod: 'https://zod.dev/',
  graphql: 'https://graphql.org/learn/',
  websocket: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API',
  bullmq: 'https://docs.bullmq.io/',
  kafka: 'https://kafka.apache.org/documentation/',
  docker: 'https://docs.docker.com/get-started/',
  opentelemetry: 'https://opentelemetry.io/docs/languages/js/',
  mcp: 'https://modelcontextprotocol.io/',
};

export function getChallengeResources(difficulty, slug, topics) {
  const key = `${difficulty}/${slug}`;
  if (CHALLENGE_RESOURCES[key]) return CHALLENGE_RESOURCES[key];
  const seen = new Set();
  const fromTopics = [];
  for (const topic of topics) {
    const url = TOPIC_LEARN_URLS[topic];
    if (!url || seen.has(url)) continue;
    seen.add(url);
    fromTopics.push({ title: `${topic} – docs`, url });
    if (fromTopics.length >= 3) break;
  }
  if (fromTopics.length) return fromTopics;
  return [
    { title: 'Node.js docs', url: 'https://nodejs.org/docs/latest/api/' },
    { title: 'MDN JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  ];
}
