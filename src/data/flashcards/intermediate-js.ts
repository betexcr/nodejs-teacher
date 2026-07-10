import type { FlashcardDeck } from './types';

export const intermediateJsDeck: FlashcardDeck = {
  "id": "intermediate-js",
  "slug": "intermediate-js",
  "title": "Intermediate JavaScript",
  "cards": [
    {
      "question": "What is prototypal inheritance?",
      "explanation": "Objects inherit via [[Prototype]] chain. class syntax is sugar over prototypes."
    },
    {
      "question": "class fields vs prototype methods?",
      "explanation": "Instance fields per object; methods on prototype shared across instances."
    },
    {
      "question": "What are modules (ESM)?",
      "explanation": "import/export with static structure; live bindings; deferred execution vs scripts."
    },
    {
      "question": "CommonJS vs ESM?",
      "explanation": "require/module.exports is sync CJS; import/export is ESM. Node uses \"type\":\"module\" or .mjs."
    },
    {
      "question": "What is event delegation?",
      "explanation": "Listen on parent; use event.target to handle child events efficiently."
    },
    {
      "question": "debounce vs throttle?",
      "explanation": "Debounce waits for quiet period; throttle limits rate to once per interval."
    },
    {
      "question": "deep vs shallow copy?",
      "explanation": "Spread/Object.assign are shallow. StructuredClone or libraries for deep."
    },
    {
      "question": "Map vs Object as dictionary?",
      "explanation": "Map allows any key, keeps insertion order, has size; Object has prototype pitfalls."
    },
    {
      "question": "Set use cases?",
      "explanation": "Unique values, membership checks O(1) average, dedupe arrays."
    },
    {
      "question": "Optional chaining??",
      "explanation": "Short-circuits to undefined if nullish — avoids long null checks.\n\n```python\nuser?.address?.city\n```"
    },
    {
      "question": "Nullish coalescing??",
      "explanation": "Falls back only for null/undefined (not 0 or \"\").\n\n```python\nport ?? 3000\n```"
    },
    {
      "question": "Iterators & for..of?",
      "explanation": "Objects with Symbol.iterator; for..of consumes iterables."
    },
    {
      "question": "generators?",
      "explanation": "function* yields values lazily; next() resumes. Useful for streams of values."
    },
    {
      "question": "Proxy use cases?",
      "explanation": "Intercept get/set for validation, logging, reactive systems."
    },
    {
      "question": "WeakMap/WeakSet?",
      "explanation": "Keys are weakly held objects — don’t prevent GC; not enumerable."
    }
  ]
};
