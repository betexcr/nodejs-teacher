import type { FlashcardDeck } from './types';

export const nodeRuntimeDeck: FlashcardDeck = {
  "id": "node-runtime",
  "slug": "node-runtime",
  "title": "Node.js Runtime Internals",
  "cards": [
    {
      "question": "What is Node.js?",
      "explanation": "JavaScript runtime built on V8 with libuv for async I/O — great for networked services."
    },
    {
      "question": "Single-threaded?",
      "explanation": "JS main thread is single-threaded; libuv threadpool and worker_threads handle parallel work."
    },
    {
      "question": "What is libuv?",
      "explanation": "C library providing the event loop, async I/O, timers, and threadpool."
    },
    {
      "question": "process vs thread?",
      "explanation": "process isolates memory; threads share memory. Node defaults to multi-process scaling (cluster)."
    },
    {
      "question": "require cache?",
      "explanation": "CJS modules are cached after first load; delete from require.cache to reload (rare)."
    },
    {
      "question": "What is the threadpool for?",
      "explanation": "DNS (some), fs (many), crypto (some), zlib — CPU/blocking work off main thread."
    },
    {
      "question": "worker_threads when?",
      "explanation": "CPU-bound JS that would block the event loop; pass data via messages/SharedArrayBuffer."
    },
    {
      "question": "child_process when?",
      "explanation": "Run another executable or shell; isolate crashes; bridge to non-JS tools."
    },
    {
      "question": "process.env?",
      "explanation": "Environment variables as strings; config for 12-factor apps."
    },
    {
      "question": "Buffer vs Uint8Array?",
      "explanation": "Buffer is Uint8Array subclass with encoding helpers; prefer Uint8Array in new code when possible."
    },
    {
      "question": "global vs globalThis?",
      "explanation": "globalThis is standard; in Node also global."
    },
    {
      "question": "--watch mode?",
      "explanation": "Node 18+ restarts on file changes for simple DX without nodemon."
    },
    {
      "question": "AbortController in Node?",
      "explanation": "Cancel fetch and some APIs via AbortSignal."
    },
    {
      "question": "diagnostics_channel?",
      "explanation": "Low-overhead pub/sub for observability hooks."
    },
    {
      "question": "NODE_OPTIONS?",
      "explanation": "Pass default CLI flags (e.g. --max-old-space-size) via env."
    }
  ]
};
