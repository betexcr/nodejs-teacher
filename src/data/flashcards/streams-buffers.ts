import type { FlashcardDeck } from './types';

export const streamsBuffersDeck: FlashcardDeck = {
  "id": "streams-buffers",
  "slug": "streams-buffers",
  "title": "Streams & Buffers",
  "cards": [
    {
      "question": "What are Node streams?",
      "explanation": "Abstract for flowing data: Readable, Writable, Duplex, Transform."
    },
    {
      "question": "pipe vs pipeline?",
      "explanation": "pipeline forwards errors and cleans up; prefer stream/promises pipeline."
    },
    {
      "question": "objectMode?",
      "explanation": "Streams of objects instead of Buffers/strings."
    },
    {
      "question": "highWaterMark?",
      "explanation": "Buffer size threshold for backpressure."
    },
    {
      "question": "Buffer.alloc vs allocUnsafe?",
      "explanation": "alloc zeroes memory; allocUnsafe faster but may contain old data — don’t leak."
    },
    {
      "question": "string decoder?",
      "explanation": "Decode partial UTF-8 multibyte sequences across chunks."
    },
    {
      "question": "Transform stream use?",
      "explanation": "Modify chunks in-flight (gzip, CSV parse)."
    },
    {
      "question": "Readable.from?",
      "explanation": "Create readable from iterable/async iterable."
    },
    {
      "question": "finished()?",
      "explanation": "Promise that resolves when stream completes or errors."
    },
    {
      "question": "fs createReadStream?",
      "explanation": "Stream file without loading entirely into memory."
    },
    {
      "question": "HTTP req/res streams?",
      "explanation": "IncomingMessage readable; ServerResponse writable."
    },
    {
      "question": "Web Streams in Node?",
      "explanation": "ReadableStream etc. interoperable; convert with Readable.toWeb."
    },
    {
      "question": "cork/uncork?",
      "explanation": "Batch writes on writable sockets for performance."
    },
    {
      "question": "error handling on pipe?",
      "explanation": "Listen error on each stream or use pipeline."
    },
    {
      "question": "binary protocols?",
      "explanation": "Parse length-prefixed frames carefully across chunk boundaries."
    }
  ]
};
