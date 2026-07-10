---
name: edit-flashcards
description: Edit Node.js flashcard decks and regenerate TypeScript data.
---

# Edit NodeTeacher flashcards

1. Edit `scripts/flashcard-content/node-decks.mjs` (`nodeDecks` — aim for 15 cards per deck).
2. Ensure `scripts/generate-flashcards.mjs` maps deck ids in `DECK_SLUGS`.
3. Run `npm run generate`.
4. Generated output: `src/data/flashcards/*.ts`.
