# Production RAG Query

**Difficulty:** very-hard  
**Topics:** rag, ai

## Learning goals

- Retrieve top-k chunks
- Answer with citations

## Challenge

Implement `answer(question, retrieve, llm)` calling `retrieve(question, k)` then formatting prompt with numbered sources; return `{ answer, citations }`.

## Requirements

1. Uses top 3 chunks
2. Citations include chunk ids
3. llm is injected

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/very-hard/production-rag/`. Reference write-ups in this repo live under `challenges/very-hard/production-rag/` (not loaded by the app).

```python
export type Chunk = { id: string; text: string };

export async function answer(
  question: string,
  retrieve: (q: string, k: number) => Promise<Chunk[]>,
  llm: (prompt: string) => Promise<string>,
): Promise<{ answer: string; citations: string[] }> {
  throw new Error('Not implemented');
}
```

## Hints

1. const chunks = await retrieve(question, 3)
2. map ids to citations

## Acceptance criteria

- [ ] **Returns answer string**
  Check that: Returns answer string

- [ ] **Citations array**
  Check that: Citations array

- [ ] **Retrieve called**
  Check that: Retrieve called

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
