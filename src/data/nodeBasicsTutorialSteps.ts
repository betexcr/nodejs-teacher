import { NODE_BASICS_TOPIC_COUNT } from './nodeBasicsTopics';

export type TutorialFocus = 'welcome' | 'topic' | 'prose' | 'code' | 'legend' | 'finish';

export type NodeBasicsTutorialStep = {
  id: string;
  focus: TutorialFocus;
  topicIndex?: number;
  proseIndex?: number;
  title: string;
  body: string;
  tip?: string;
  codeHighlights?: string[];
};

export function tutorialTargetId(step: NodeBasicsTutorialStep): string {
  switch (step.focus) {
    case 'welcome':
      return 'node-basics-welcome';
    case 'finish':
      return 'node-basics-finish';
    case 'topic':
      return `node-basics-topic-${step.topicIndex}`;
    case 'prose':
      return `node-basics-topic-${step.topicIndex}-prose-${step.proseIndex ?? 0}`;
    case 'code':
      return `node-basics-topic-${step.topicIndex}-code`;
    case 'legend':
      return `node-basics-topic-${step.topicIndex}-legend`;
    default:
      return 'node-basics-welcome';
  }
}

/** Beginner-friendly guided tour — core Node.js first, then ecosystem topics. */
export const nodeBasicsTutorialSteps: NodeBasicsTutorialStep[] = [
  {
    id: 'welcome',
    focus: 'welcome',
    title: 'Welcome — zero Node assumed',
    body: 'We start with running Node.js, variables, types, functions, modules, npm, TypeScript, async, files, and testing. Use Next to continue.',
    tip: 'Green words on the page are Node ecosystem terms. Hover them for short definitions.',
  },
  {
    id: 'run-intro',
    focus: 'topic',
    topicIndex: 0,
    title: '1. Running Node',
    body: 'Run files with `node app.mjs` or try expressions in the REPL. `console.log` shows output.',
  },
  {
    id: 'run-code',
    focus: 'code',
    topicIndex: 0,
    title: 'node and REPL',
    body: 'Save a file, run it from the terminal, or type expressions directly in the interactive shell.',
    codeHighlights: ['console.log', 'process.version'],
  },
  {
    id: 'var-intro',
    focus: 'topic',
    topicIndex: 1,
    title: '2. Variables & scope',
    body: '`const` by default, `let` when rebinding. Module scope stays private unless you export.',
  },
  {
    id: 'var-code',
    focus: 'code',
    topicIndex: 1,
    title: 'const and let',
    body: 'Block scope beats `var`. Prefer immutable bindings when possible.',
    codeHighlights: ['const', 'let'],
  },
  {
    id: 'type-intro',
    focus: 'topic',
    topicIndex: 2,
    title: '3. Types & coercion',
    body: 'Dynamic types with `typeof`. Prefer `===`. Know falsy values so `if (value)` behaves as you expect.',
  },
  {
    id: 'type-code',
    focus: 'code',
    topicIndex: 2,
    title: 'typeof and equality',
    body: 'Watch the `typeof null` quirk — compare with `=== null` instead.',
    codeHighlights: ['typeof', '==='],
  },
  {
    id: 'string-intro',
    focus: 'topic',
    topicIndex: 3,
    title: '4. Strings & numbers',
    body: 'Template literals interpolate with `${...}`. Coerce env strings to numbers carefully.',
  },
  {
    id: 'string-code',
    focus: 'code',
    topicIndex: 3,
    title: 'Template literals',
    body: 'Backticks unlock multiline strings and embedding expressions.',
    codeHighlights: ['`Hello', 'Number('],
  },
  {
    id: 'flow-intro',
    focus: 'topic',
    topicIndex: 4,
    title: '5. Control flow',
    body: '`if`, `switch`, and loops steer the program. Prefer early returns over deep nesting.',
  },
  {
    id: 'flow-code',
    focus: 'code',
    topicIndex: 4,
    title: 'Loops and switch',
    body: '`for...of` walks arrays cleanly; `continue` skips an iteration.',
    codeHighlights: ['for (const', 'switch'],
  },
  {
    id: 'fn-intro',
    focus: 'topic',
    topicIndex: 5,
    title: '6. Functions',
    body: 'Functions are values. Export small helpers; keep side effects obvious.',
  },
  {
    id: 'fn-code',
    focus: 'code',
    topicIndex: 5,
    title: 'Declarations and arrows',
    body: 'Arrow functions shine for short callbacks like `map`.',
    codeHighlights: ['export function', '=>'],
  },
  {
    id: 'obj-intro',
    focus: 'topic',
    topicIndex: 6,
    title: '7. Objects & arrays',
    body: 'Destructure what you need. Spread to copy. Use `Set` for uniqueness.',
  },
  {
    id: 'obj-code',
    focus: 'code',
    topicIndex: 6,
    title: 'Destructuring',
    body: 'Immutable updates with `{ ...obj, key: value }` avoid surprise shared mutation.',
    codeHighlights: ['...', 'Set'],
  },
  {
    id: 'mod-intro',
    focus: 'topic',
    topicIndex: 7,
    title: '8. Modules',
    body: 'ESM `import`/`export` is the modern default. Know CommonJS when reading older packages.',
  },
  {
    id: 'mod-code',
    focus: 'code',
    topicIndex: 7,
    title: 'import and export',
    body: 'Named exports scale better than default exports for utilities.',
    codeHighlights: ['export function', 'import'],
  },
  {
    id: 'pkg-intro',
    focus: 'topic',
    topicIndex: 8,
    title: '9. npm / pnpm / Bun',
    body: 'package.json scripts and lockfiles make installs reproducible across machines.',
  },
  {
    id: 'pkg-code',
    focus: 'code',
    topicIndex: 8,
    title: 'Scripts',
    body: '`npm test` runs the `test` script. `npx` executes local binaries.',
    codeHighlights: ['"scripts"', 'vitest'],
  },
  {
    id: 'ts-intro',
    focus: 'topic',
    topicIndex: 9,
    title: '10. TypeScript intro',
    body: 'Annotate public APIs. Types disappear at runtime — validate untrusted input separately.',
  },
  {
    id: 'ts-code',
    focus: 'code',
    topicIndex: 9,
    title: 'Type annotations',
    body: 'Start simple: object types and function signatures.',
    codeHighlights: ['type User', ': string'],
  },
  {
    id: 'async-intro',
    focus: 'topic',
    topicIndex: 10,
    title: '11. Async basics',
    body: 'The event loop lets Node handle many connections. Prefer `async`/`await` with `fetch`.',
  },
  {
    id: 'async-code',
    focus: 'code',
    topicIndex: 10,
    title: 'await fetch',
    body: 'Always check `response.ok` before parsing JSON.',
    codeHighlights: ['await fetch', 'res.ok'],
  },
  {
    id: 'err-intro',
    focus: 'topic',
    topicIndex: 11,
    title: '12. Errors',
    body: 'Throw `Error`, catch near boundaries, and don’t swallow failures silently.',
  },
  {
    id: 'err-code',
    focus: 'code',
    topicIndex: 11,
    title: 'try/catch',
    body: 'Wrap `await` calls that can reject.',
    codeHighlights: ['try', 'catch'],
  },
  {
    id: 'fs-intro',
    focus: 'topic',
    topicIndex: 12,
    title: '13. Files & buffers',
    body: '`fs/promises` + `path` cover most small-file needs. Stream large files.',
  },
  {
    id: 'fs-code',
    focus: 'code',
    topicIndex: 12,
    title: 'readFile',
    body: 'Always pass an encoding for text files.',
    codeHighlights: ['readFile', 'utf8'],
  },
  {
    id: 'http-intro',
    focus: 'topic',
    topicIndex: 13,
    title: '14. HTTP & env',
    body: 'Configure with process.env. Build APIs with Express, Fastify, or NestJS after the basics.',
  },
  {
    id: 'http-code',
    focus: 'code',
    topicIndex: 13,
    title: 'PORT and fetch',
    body: 'Defaults keep local dev easy; production injects real env values.',
    codeHighlights: ['process.env', 'fetch'],
  },
  {
    id: 'test-intro',
    focus: 'topic',
    topicIndex: 14,
    title: '15. Testing intro',
    body: 'Vitest gives a fast feedback loop. Pure functions are the easiest first tests.',
  },
  {
    id: 'test-code',
    focus: 'code',
    topicIndex: 14,
    title: 'Vitest expect',
    body: 'Arrange → act → assert. Grow into Playwright for full UI flows later.',
    codeHighlights: ['expect', 'test'],
  },
  {
    id: 'finish',
    focus: 'finish',
    title: 'You are ready',
    body: `You covered all ${NODE_BASICS_TOPIC_COUNT} core topics from running Node through testing. Re-read any section, then try the easy challenges.`,
    tip: 'Hover green highlights on the page for Node term definitions.',
  },
];
