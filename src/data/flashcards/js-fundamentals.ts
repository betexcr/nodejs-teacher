import type { FlashcardDeck } from './types';

export const jsFundamentalsDeck: FlashcardDeck = {
  "id": "js-fundamentals",
  "slug": "js-fundamentals",
  "title": "JavaScript Fundamentals",
  "cards": [
    {
      "question": "What are JS primitive types?",
      "explanation": "string, number, bigint, boolean, undefined, symbol, null. Everything else is an object (including arrays and functions)."
    },
    {
      "question": "let vs const vs var?",
      "explanation": "let/const are block-scoped; var is function-scoped and hoisted. Prefer const by default; let when rebinding; avoid var.\n\n```python\nconst x = 1;\nlet y = 2;\n```"
    },
    {
      "question": "== vs ===?",
      "explanation": "=== is strict equality (no coercion). == coerces types. Always prefer === except intentional nullish checks."
    },
    {
      "question": "What is truthiness?",
      "explanation": "Falsy: false, 0, -0, 0n, \"\", null, undefined, NaN. Everything else is truthy."
    },
    {
      "question": "How do closures work?",
      "explanation": "A function remembers variables from its lexical scope even after the outer function returns."
    },
    {
      "question": "Array methods: map/filter/reduce?",
      "explanation": "map transforms, filter selects, reduce aggregates. Prefer these over mutating loops when clarity matters.\n\n```python\nnums.map(n => n * 2)\n```"
    },
    {
      "question": "What is destructuring?",
      "explanation": "Unpack values from arrays/objects into variables.\n\n```python\nconst { id, name } = user;\n```"
    },
    {
      "question": "Spread vs rest?",
      "explanation": "Spread expands (...arr). Rest collects remaining (...rest) in params/destructure."
    },
    {
      "question": "template literals?",
      "explanation": "Backtick strings with ${expr} interpolation and multiline support."
    },
    {
      "question": "typeof null?",
      "explanation": "typeof null === \"object\" (legacy bug). Use === null to check null."
    },
    {
      "question": "How does this work (brief)?",
      "explanation": "Depends on call site: method, call/apply/bind, new, arrow (lexical), or default (undefined in strict)."
    },
    {
      "question": "JSON.stringify pitfalls?",
      "explanation": "Drops undefined, functions, symbols; throws on circular refs; Date becomes ISO string."
    },
    {
      "question": "What is NaN?",
      "explanation": "Not-a-Number. NaN !== NaN. Use Number.isNaN to detect."
    },
    {
      "question": "Git: what is a commit?",
      "explanation": "A snapshot with message, parent(s), and tree. Branch is a movable pointer to a commit."
    },
    {
      "question": "Git: merge vs rebase?",
      "explanation": "Merge preserves history with a merge commit; rebase replays commits for a linear history. Don’t rebase shared main casually."
    }
  ]
};
