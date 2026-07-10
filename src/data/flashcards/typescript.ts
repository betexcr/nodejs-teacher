import type { FlashcardDeck } from './types';

export const typescriptDeck: FlashcardDeck = {
  "id": "typescript",
  "slug": "typescript",
  "title": "TypeScript",
  "cards": [
    {
      "question": "What does TypeScript add?",
      "explanation": "Static types erased at compile time; better editor tooling and safer refactors."
    },
    {
      "question": "any vs unknown?",
      "explanation": "any disables checking; unknown forces narrowing before use — prefer unknown."
    },
    {
      "question": "interface vs type?",
      "explanation": "Both describe shapes. Interfaces merge via declaration merging; types can union/intersect more flexibly."
    },
    {
      "question": "What are generics?",
      "explanation": "Type parameters for reusable, type-safe abstractions.\n\n```python\nfunction identity<T>(x: T): T { return x }\n```"
    },
    {
      "question": "keyof and typeof?",
      "explanation": "keyof T is key union; typeof value extracts a type from a value."
    },
    {
      "question": "Utility types?",
      "explanation": "Partial, Required, Pick, Omit, Record, Readonly — transform existing types."
    },
    {
      "question": "discriminated unions?",
      "explanation": "Shared literal tag field enables exhaustive narrowing in switch."
    },
    {
      "question": "type narrowing?",
      "explanation": "typeof, instanceof, in, equality checks, predicates refine types in branches."
    },
    {
      "question": "strictNullChecks?",
      "explanation": "null/undefined not assignable to every type — forces explicit handling."
    },
    {
      "question": "satisfies operator?",
      "explanation": "Checks a value matches a type without widening inference (TS 4.9+)."
    },
    {
      "question": "declaration files .d.ts?",
      "explanation": "Describe JS types for consumers; ambient modules."
    },
    {
      "question": "tsconfig paths?",
      "explanation": "Map aliases for imports; pair with bundler resolution."
    },
    {
      "question": "enum pitfalls?",
      "explanation": "Numeric enums are reverse-mapped; prefer string enums or union literals."
    },
    {
      "question": "Zod vs types?",
      "explanation": "Types erase; Zod validates at runtime and can infer types."
    },
    {
      "question": "tsx vs tsc?",
      "explanation": "tsc typechecks/emits; tsx runs TS directly for scripts/dev."
    }
  ]
};
