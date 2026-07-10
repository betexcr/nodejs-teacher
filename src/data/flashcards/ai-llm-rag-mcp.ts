import type { FlashcardDeck } from './types';

export const aiLlmRagMcpDeck: FlashcardDeck = {
  "id": "ai-llm-rag-mcp",
  "slug": "ai-llm-rag-mcp",
  "title": "AI, RAG, Agents & MCP",
  "cards": [
    {
      "question": "What is an LLM API call?",
      "explanation": "Send messages/prompt; receive completion; pay per tokens."
    },
    {
      "question": "temperature?",
      "explanation": "Higher → more random; lower → more deterministic."
    },
    {
      "question": "What is RAG?",
      "explanation": "Retrieve relevant docs; stuff into context; generate grounded answers."
    },
    {
      "question": "embeddings?",
      "explanation": "Vectors representing semantic meaning for similarity search."
    },
    {
      "question": "chunking?",
      "explanation": "Split documents so retrieval returns focused passages."
    },
    {
      "question": "vector database?",
      "explanation": "Stores embeddings for ANN search (pgvector, Pinecone, etc.)."
    },
    {
      "question": "hallucinations?",
      "explanation": "Model invents facts — mitigate with RAG, citations, validation."
    },
    {
      "question": "tool calling / agents?",
      "explanation": "Model selects tools; your runtime executes; loop until done."
    },
    {
      "question": "MCP?",
      "explanation": "Model Context Protocol — standard way to expose tools/resources to AI clients."
    },
    {
      "question": "system prompt?",
      "explanation": "High-priority instructions shaping behavior/safety."
    },
    {
      "question": "structured output?",
      "explanation": "JSON schema / tool args to get machine-parseable results."
    },
    {
      "question": "eval harness?",
      "explanation": "Golden sets + metrics to catch regressions in AI apps."
    },
    {
      "question": "rate limits & backoff?",
      "explanation": "Respect provider limits; exponential backoff + jitter."
    },
    {
      "question": "PII in prompts?",
      "explanation": "Redact; avoid sending secrets to third-party APIs."
    },
    {
      "question": "production AI checklist?",
      "explanation": "Observability, evals, guardrails, cost caps, fallbacks."
    }
  ]
};
