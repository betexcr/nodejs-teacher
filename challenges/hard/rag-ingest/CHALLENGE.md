# RAG Ingest Pipeline

**Difficulty:** hard  
**Topics:** ai, rag

## Learning goals

- Chunk documents
- Embed and upsert vectors

## Challenge

Implement `ingest(docs, embed, store)` splitting each doc into 500-char chunks with 50 overlap, embedding each chunk, and calling `store.upsert(id, vector, meta)`.

## Requirements

1. Chunk overlap
2. embed called per chunk
3. Returns chunk count

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/hard/rag-ingest/`. Reference write-ups in this repo live under `challenges/hard/rag-ingest/` (not loaded by the app).

```python
export type Doc = { id: string; text: string };
export type VectorStore = { upsert: (id: string, vector: number[], meta: Record<string, string>) => Promise<void> };

export async function ingest(
  docs: Doc[],
  embed: (text: string) => Promise<number[]>,
  store: VectorStore,
): Promise<number> {
  throw new Error('Not implemented');
}
```

## Hints

1. slice with step size - overlap
2. id = doc.id + ":" + index

## Acceptance criteria

- [ ] **Counts chunks**
  Check that: Counts chunks

- [ ] **Overlap implemented**
  Check that: Overlap implemented

- [ ] **store.upsert per chunk**
  Check that: store.upsert per chunk

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
