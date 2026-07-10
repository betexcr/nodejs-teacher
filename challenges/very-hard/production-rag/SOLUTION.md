# Solution: Production RAG Query

## Approach

Retrieve → build prompt with sources → llm.

## Key concepts

- **RAG**: Retrieval augmented generation.
- **Citation**: Ground answers in sources.

## Code highlights

- `return { answer: text, citations: chunks.map((c) => c.id) };` — **return** — Returns the computed result to the caller. Retrieve k=3; numbered context; collect ids as citations.

## Solution code

```python
export type Chunk = { id: string; text: string };

export async function answer(
  question: string,
  retrieve: (q: string, k: number) => Promise<Chunk[]>,
  llm: (prompt: string) => Promise<string>,
): Promise<{ answer: string; citations: string[] }> {
  const chunks = await retrieve(question, 3);
  const context = chunks.map((c, i) => `[${i + 1}] (${c.id}) ${c.text}`).join('\n');
  const prompt = `Answer using sources:\n${context}\n\nQ: ${question}`;
  const text = await llm(prompt);
  return { answer: text, citations: chunks.map((c) => c.id) };
}
```

## Walkthrough

Retrieve k=3; numbered context; collect ids as citations.

## Common mistakes

- No citation ids
- Hallucinating without retrieve

## Stretch goals

- Reranker step
- Hybrid BM25 + vector
