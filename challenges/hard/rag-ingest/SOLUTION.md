# Solution: RAG Ingest Pipeline

## Approach

Sliding window chunker + embed loop.

## Key concepts

- **Chunking**: Split long docs for retrieval granularity.
- **Embedding**: Dense vector representation of text.

## Code highlights

- `await store.upsert(\`${doc.id}:${i}\`, vector, { docId: doc.id });` — **await** — Suspends until the coroutine or future completes. Chunk each doc; embed; upsert with composite id.
- `return chunks.filter((c) => c.length > 0);` — **return** — Returns the computed result to the caller. Chunk each doc; embed; upsert with composite id.
- `return count;` — **return** — Returns the computed result to the caller. Chunk each doc; embed; upsert with composite id.

## Solution code

```python
export type Doc = { id: string; text: string };
export type VectorStore = { upsert: (id: string, vector: number[], meta: Record<string, string>) => Promise<void> };

function chunkText(text: string, size: number, overlap: number): string[] {
  const chunks: string[] = [];
  for (let i = 0; i < text.length; i += size - overlap) {
    chunks.push(text.slice(i, i + size));
    if (i + size >= text.length) break;
  }
  return chunks.filter((c) => c.length > 0);
}

export async function ingest(
  docs: Doc[],
  embed: (text: string) => Promise<number[]>,
  store: VectorStore,
): Promise<number> {
  let count = 0;
  for (const doc of docs) {
    const parts = chunkText(doc.text, 500, 50);
    for (let i = 0; i < parts.length; i++) {
      const vector = await embed(parts[i]);
      await store.upsert(`${doc.id}:${i}`, vector, { docId: doc.id });
      count++;
    }
  }
  return count;
}
```

## Walkthrough

Chunk each doc; embed; upsert with composite id.

## Common mistakes

- No overlap
- Giant single embedding

## Stretch goals

- Batch embeddings API
- PDF parsers
