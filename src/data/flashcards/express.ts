import type { FlashcardDeck } from './types';

export const expressDeck: FlashcardDeck = {
  "id": "express",
  "slug": "express",
  "title": "Express.js",
  "cards": [
    {
      "question": "What is Express?",
      "explanation": "Minimal Node HTTP framework: routing, middleware, ecosystem."
    },
    {
      "question": "middleware signature?",
      "explanation": "(req, res, next) => void — call next() or end response."
    },
    {
      "question": "app.use vs app.get?",
      "explanation": "use mounts middleware; get matches GET with path."
    },
    {
      "question": "Router?",
      "explanation": "Modular mountable mini-app for route groups."
    },
    {
      "question": "error middleware?",
      "explanation": "(err, req, res, next) — 4 args; place last."
    },
    {
      "question": "req.params vs query vs body?",
      "explanation": "params path, query string, body parsed JSON/urlencoded."
    },
    {
      "question": "express.json()?",
      "explanation": "Built-in JSON body parser middleware."
    },
    {
      "question": "res.json vs send?",
      "explanation": "json sets Content-Type and stringifies; send is more generic."
    },
    {
      "question": "static files?",
      "explanation": "express.static(directory)."
    },
    {
      "question": "security basics?",
      "explanation": "helmet, rate limit, validate input, don’t leak stack traces."
    },
    {
      "question": "async errors?",
      "explanation": "Wrap async handlers or use packages that forward rejections to next(err)."
    },
    {
      "question": "versioning APIs?",
      "explanation": "Path prefixes /v1 or Accept headers."
    },
    {
      "question": "testing Express?",
      "explanation": "supertest against app without listen, or inject server."
    },
    {
      "question": "when not Express?",
      "explanation": "Prefer Fastify for perf/schema; Nest for large structured apps."
    },
    {
      "question": "trust proxy?",
      "explanation": "app.set(\"trust proxy\", ...) when behind reverse proxies for IPs/HTTPS."
    }
  ]
};
