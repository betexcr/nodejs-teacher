import type { FlashcardDeck } from './types';

export const advancedJsDeck: FlashcardDeck = {
  "id": "advanced-js",
  "slug": "advanced-js",
  "title": "Advanced JavaScript",
  "cards": [
    {
      "question": "What is the event loop?",
      "explanation": "Call stack runs sync code; completed async tasks queue as macrotasks/microtasks to run when stack is clear."
    },
    {
      "question": "microtasks vs macrotasks?",
      "explanation": "Microtasks: promises, queueMicrotask. Macrotasks: setTimeout, I/O. Microtasks drain before next macrotask."
    },
    {
      "question": "Promise states?",
      "explanation": "pending → fulfilled or rejected. then/catch/finally schedule microtasks."
    },
    {
      "question": "async/await desugars to?",
      "explanation": "Generators + promises (conceptually). await pauses async function, returns a Promise."
    },
    {
      "question": "Promise.all vs allSettled?",
      "explanation": "all fails fast on reject; allSettled waits for all outcomes."
    },
    {
      "question": "Promise.race vs any?",
      "explanation": "race settles with first settle; any fulfills with first fulfill (AggregateError if all reject)."
    },
    {
      "question": "memory leaks common causes?",
      "explanation": "Detached DOM refs, global caches, uncleared timers/listeners, closures holding large data."
    },
    {
      "question": "tail calls in JS?",
      "explanation": "ES2015 specifies TCO but engines largely don’t optimize — don’t rely on it."
    },
    {
      "question": "Symbol use cases?",
      "explanation": "Unique property keys, protocol hooks (iterator, toStringTag), avoid collisions."
    },
    {
      "question": "Reflect API?",
      "explanation": "Standardized operations mirroring Proxy traps; Reflect.get/set/apply."
    },
    {
      "question": "Temporal dead zone?",
      "explanation": "let/const exist in scope before init but throw if accessed early."
    },
    {
      "question": "module circular deps?",
      "explanation": "Partial exports may be uninitialized; redesign or lazy import."
    },
    {
      "question": "structuredClone?",
      "explanation": "Deep clone for many built-ins; fails on functions and some exotic objects."
    },
    {
      "question": "Atomics & SharedArrayBuffer?",
      "explanation": "Shared memory between workers with atomic ops — advanced concurrency."
    },
    {
      "question": "performance.now vs Date?",
      "explanation": "performance.now is monotonic high-res; Date is wall clock."
    }
  ]
};
