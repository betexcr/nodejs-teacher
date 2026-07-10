import type { FlashcardDeck } from './types';

export const asyncEventLoopDeck: FlashcardDeck = {
  "id": "async-event-loop",
  "slug": "async-event-loop",
  "title": "Async Programming & Event Loop",
  "cards": [
    {
      "question": "What is Explain the event loop phases?",
      "explanation": "timers → pending → idle/prepare → poll → check → close; microtasks between."
    },
    {
      "question": "Why avoid sync fs in servers?",
      "explanation": "Blocks the event loop; stalls all requests. Prefer fs/promises."
    },
    {
      "question": "setImmediate vs setTimeout(0)?",
      "explanation": "setImmediate runs in check phase; setTimeout timers phase — order can vary."
    },
    {
      "question": "process.nextTick?",
      "explanation": "Runs before other microtasks; can starve the loop if recursive — prefer queueMicrotask."
    },
    {
      "question": "async error handling?",
      "explanation": "try/catch around await; or .catch on promises; listen for unhandledRejection."
    },
    {
      "question": "concurrency limits?",
      "explanation": "Use p-limit or a queue so you don’t open 10k connections."
    },
    {
      "question": "backpressure?",
      "explanation": "Slow consumers signal producers (streams) to pause — prevents memory blowups."
    },
    {
      "question": "Promise pool pattern?",
      "explanation": "Keep N promises in flight; start next as each settles."
    },
    {
      "question": "cancellation patterns?",
      "explanation": "AbortSignal passed through async work; check aborted and throw."
    },
    {
      "question": "EventEmitter pitfalls?",
      "explanation": "Memory leaks from listeners; maxListeners warning; prefer AbortSignal off()."
    },
    {
      "question": "async iterators?",
      "explanation": "for await of readable streams / paginated APIs."
    },
    {
      "question": "top-level await?",
      "explanation": "Allowed in ESM modules; delays module evaluation until settled."
    },
    {
      "question": "CPU bound vs IO bound?",
      "explanation": "IO: async shines. CPU: workers/child processes or native addons."
    },
    {
      "question": "cluster module?",
      "explanation": "Fork workers sharing a server handle for multi-core HTTP."
    },
    {
      "question": "undici?",
      "explanation": "Node’s modern HTTP client underpinning fetch — connection pooling."
    }
  ]
};
