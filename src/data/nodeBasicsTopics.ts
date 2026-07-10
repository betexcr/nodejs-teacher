export type NodeBasicsTopic = {
  title: string;
  explanation: string[];
  code: string;
};

export const NODE_BASICS_TOPIC_COUNT = 15;

export const nodeBasicsTopics: NodeBasicsTopic[] = [
  {
    title: 'Running Node',
    explanation: [
      'Node.js runs JavaScript outside the browser. You write `.js` / `.mjs` / `.ts` files and execute them with `node` (or `tsx` for TypeScript).',
      'Try the REPL by typing `node` with no file — evaluate expressions interactively, then build scripts and npm scripts for real work.',
    ],
    code: `// hello.mjs
console.log('Hello from Node.js', process.version);

// terminal:
// node hello.mjs`,
  },
  {
    title: 'Variables & scope',
    explanation: [
      'Prefer `const` by default and `let` when you must rebind. Avoid `var` — it is function-scoped and hoisted in surprising ways.',
      'Module scope is private unless you `export`. Block scope (`{}`) applies to `let`/`const`.',
    ],
    code: `const PI = 3.14;
let count = 0;
count += 1;

function demo() {
  const local = 'module-private unless exported';
  return local;
}`,
  },
  {
    title: 'Types & coercion',
    explanation: [
      'JavaScript has dynamic types: string, number, bigint, boolean, undefined, symbol, null, and objects.',
      'Prefer `===` over `==` to avoid coercion surprises. Know falsy values: `false`, `0`, `""`, `null`, `undefined`, `NaN`.',
    ],
    code: `typeof 42;          // 'number'
typeof 'hi';        // 'string'
typeof null;        // 'object' (legacy quirk)
Number('42') === 42;
Boolean('');        // false`,
  },
  {
    title: 'Strings, numbers & template literals',
    explanation: [
      'Template literals (backticks) interpolate expressions and support multiline strings.',
      'Numbers are IEEE floats; use integers carefully and prefer `Number.isFinite` checks for input.',
    ],
    code: `const name = 'Ada';
const msg = \`Hello, \${name}!\`;
const port = Number(process.env.PORT ?? '3000');`,
  },
  {
    title: 'Control flow',
    explanation: [
      '`if` / `else`, `switch`, and loops (`for`, `for...of`, `while`) steer execution.',
      'Prefer `for...of` for arrays and early `return` to keep functions flat.',
    ],
    code: `for (const item of ['a', 'b', 'c']) {
  if (item === 'b') continue;
  console.log(item);
}

switch (process.env.NODE_ENV) {
  case 'production':
    break;
  default:
    console.log('dev mode');
}`,
  },
  {
    title: 'Functions',
    explanation: [
      'Functions are values — pass them, return them, store them. Arrow functions inherit `this` lexically.',
      'Prefer small pure functions for business logic; keep I/O at the edges.',
    ],
    code: `export function add(a: number, b: number): number {
  return a + b;
}

const double = (n: number) => n * 2;
[1, 2, 3].map(double);`,
  },
  {
    title: 'Objects & arrays',
    explanation: [
      'Objects are keyed collections; arrays are ordered lists. Use destructuring and spread to copy/update immutably.',
      '`Map` and `Set` help when keys are not strings or you need uniqueness.',
    ],
    code: `const user = { id: '1', name: 'Ada' };
const { name, ...rest } = user;
const next = { ...user, name: 'Alan' };
const uniq = [...new Set([1, 1, 2])];`,
  },
  {
    title: 'Modules',
    explanation: [
      'ESM (`import`/`export`) is the modern standard. Set `"type": "module"` in package.json or use `.mjs`.',
      'CommonJS (`require`) still appears in older packages — know both, write ESM for new code.',
    ],
    code: `// math.mjs
export function add(a, b) { return a + b; }

// app.mjs
import { add } from './math.mjs';
console.log(add(2, 3));`,
  },
  {
    title: 'npm / pnpm / Bun',
    explanation: [
      'package.json declares dependencies and scripts. Lockfiles keep installs reproducible.',
      'Use `npm`, `pnpm`, or `Bun` — same ideas: install, run scripts, execute bins with `npx`.',
    ],
    code: `{
  "name": "demo",
  "type": "module",
  "scripts": {
    "dev": "node --watch src/index.js",
    "test": "vitest run"
  }
}`,
  },
  {
    title: 'TypeScript intro',
    explanation: [
      'TypeScript adds static types that erase at compile time. Start with `strict` and annotate public APIs.',
      'Run with `tsx` during learning; use `tsc` in CI to typecheck.',
    ],
    code: `type User = { id: string; email: string };

export function greet(user: User): string {
  return \`hi \${user.email}\`;
}`,
  },
  {
    title: 'Async basics',
    explanation: [
      'Node shines at I/O concurrency via the event loop. Prefer promises and `async`/`await` over raw callbacks.',
      'Never block the loop with heavy sync work — use Worker Threads for CPU-bound tasks.',
    ],
    code: `export async function getJson(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
}`,
  },
  {
    title: 'Errors',
    explanation: [
      'Throw `Error` (or subclasses) for failures. Use `try/catch` around `await`. Listen for `unhandledRejection` in servers.',
      'Operational errors (bad input, 404) vs programmer bugs — handle the first, fix the second.',
    ],
    code: `try {
  await doWork();
} catch (err) {
  console.error('failed', err);
  throw err;
}`,
  },
  {
    title: 'Files & buffers',
    explanation: [
      'Use `fs/promises` for async file I/O. `Buffer` holds binary data; prefer streams for large files.',
      '`path` joins segments safely across Windows and POSIX.',
    ],
    code: `import { readFile } from 'node:fs/promises';
import path from 'node:path';

const file = path.join('data', 'config.json');
const text = await readFile(file, 'utf8');`,
  },
  {
    title: 'HTTP & env',
    explanation: [
      'Configure with `process.env` (port, secrets, NODE_ENV). Never commit secrets.',
      'Use `fetch` for outbound HTTP; frameworks (Express/Fastify/NestJS) for inbound APIs.',
    ],
    code: `const port = Number(process.env.PORT ?? '3000');
const res = await fetch('https://example.com/api');
console.log(port, res.status);`,
  },
  {
    title: 'Testing intro',
    explanation: [
      'Vitest (or Jest) runs unit tests. Start with pure functions — they are easiest to prove correct.',
      'Add Playwright later for end-to-end browser flows; keep a pyramid: many unit, fewer e2e.',
    ],
    code: `import { expect, test } from 'vitest';
import { add } from './math';

test('adds', () => {
  expect(add(2, 3)).toBe(5);
});`,
  },
];

export const nodeBasicsOptionalTopics: NodeBasicsTopic[] = [
  {
    title: 'Classes & OOP',
    explanation: [
      'Classes are syntactic sugar over prototypes. Use them for clear service boundaries; prefer composition over deep hierarchies.',
    ],
    code: `export class Counter {
  #value = 0;
  inc() { this.#value += 1; return this.#value; }
}`,
  },
  {
    title: 'Advanced TypeScript',
    explanation: [
      'Generics, utility types (`Pick`, `Omit`), and discriminated unions model real APIs. Pair with Zod for runtime validation.',
    ],
    code: `type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

function ok<T>(value: T): Result<T> {
  return { ok: true, value };
}`,
  },
];
