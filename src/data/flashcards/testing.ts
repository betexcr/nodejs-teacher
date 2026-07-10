import type { FlashcardDeck } from './types';

export const testingDeck: FlashcardDeck = {
  "id": "testing",
  "slug": "testing",
  "title": "Testing & TDD (Jest, Vitest, Playwright)",
  "cards": [
    {
      "question": "What is TDD?",
      "explanation": "Red → green → refactor: write failing test first."
    },
    {
      "question": "Jest vs Vitest?",
      "explanation": "Vitest is Vite-native, often faster; Jest is established ecosystem."
    },
    {
      "question": "unit vs integration vs e2e?",
      "explanation": "Unit: isolated. Integration: modules/DB. E2E: full user flows."
    },
    {
      "question": "Playwright?",
      "explanation": "Modern browser e2e/automation with auto-waits."
    },
    {
      "question": "mock vs stub vs spy?",
      "explanation": "Mock behavior, stub returns, spy observes calls."
    },
    {
      "question": "test pyramid?",
      "explanation": "Many unit, fewer integration, few e2e."
    },
    {
      "question": "deterministic tests?",
      "explanation": "No real time/network flakiness; control clocks and seeds."
    },
    {
      "question": "coverage?",
      "explanation": "Useful signal, not a goal; prefer critical-path coverage."
    },
    {
      "question": "testing Express?",
      "explanation": "supertest or inject; mock DB ports."
    },
    {
      "question": "snapshot tests?",
      "explanation": "Catch UI/output drift; review carefully."
    },
    {
      "question": "contract tests?",
      "explanation": "Ensure API producer/consumer agreement."
    },
    {
      "question": "CI testing?",
      "explanation": "Run unit on PR; e2e on main or nightly if slow."
    },
    {
      "question": "factories/fixtures?",
      "explanation": "Build test data consistently."
    },
    {
      "question": "assertion libraries?",
      "explanation": "expect matchers; soft assertions sparingly."
    },
    {
      "question": "flaky test triage?",
      "explanation": "Quarantine, fix root race, add retries only as last resort."
    }
  ]
};
