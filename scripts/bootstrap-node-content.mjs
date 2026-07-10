/**
 * One-shot bootstrap: write Node challenge sources, flashcard decks, basics data,
 * patterns index stubs, and update generators. Run: node scripts/bootstrap-node-content.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

function escTick(s) {
  return String(s).replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
}

function arr(a) {
  return '[' + a.map((x) => JSON.stringify(x)).join(', ') + ']';
}

function serializeChallenge(c) {
  const concepts =
    '[' +
    c.concepts.map((x) => `{ term: ${JSON.stringify(x.term)}, detail: ${JSON.stringify(x.detail)} }`).join(', ') +
    ']';
  return `  challenge({
    slug: ${JSON.stringify(c.slug)},
    title: ${JSON.stringify(c.title)},
    difficulty: ${JSON.stringify(c.difficulty)},
    topics: ${arr(c.topics)},
    goals: ${arr(c.goals)},
    description: ${JSON.stringify(c.description)},
    requirements: ${arr(c.requirements)},
    starter: \`${escTick(c.starter)}\`,
    hints: ${arr(c.hints)},
    acceptance: ${arr(c.acceptance)},
    solutionApproach: ${JSON.stringify(c.solutionApproach)},
    concepts: ${concepts},
    solution: \`${escTick(c.solution)}\`,
    walkthrough: ${JSON.stringify(c.walkthrough)},
    mistakes: ${arr(c.mistakes)},
    stretch: ${arr(c.stretch ?? [])},
  })`;
}

function writeChallengeFile(filename, exportName, list) {
  const body = list.map(serializeChallenge).join(',\n\n');
  const out = `import { challenge } from './helpers.mjs';\n\nexport const ${exportName} = [\n${body},\n];\n`;
  fs.writeFileSync(path.join(root, 'scripts/challenges', filename), out);
  console.log('wrote', filename, list.length);
}

function C(partial) {
  return {
    stretch: [],
    ...partial,
  };
}

// ---------- EASY ----------
const easy = [
  C({
    slug: '01-fizzbuzz',
    title: 'FizzBuzz',
    difficulty: 'easy',
    topics: ['control-flow', 'loops'],
    goals: ['Practice modulo and branching', 'Return an array from a pure function'],
    description:
      'Implement `fizzbuzz(n: number): string[]` that returns values from 1 through `n` inclusive. Multiples of 3 become "Fizz", multiples of 5 become "Buzz", multiples of both become "FizzBuzz", otherwise the number as a string.',
    requirements: ['Return exactly n items', '15 maps to FizzBuzz', '1 maps to "1"', 'Do not print; return the array'],
    starter: `export function fizzbuzz(n: number): string[] {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['Use % for divisibility', 'Check 15 before 3 or 5 alone', 'String(i) for plain numbers'],
    acceptance: ['Correct FizzBuzz at 15', 'Plain numbers as strings', 'Length equals n'],
    solutionApproach: 'Loop 1..n and build strings with ordered divisibility checks.',
    concepts: [
      { term: 'Modulo', detail: '% returns the remainder and cleanly detects multiples.' },
      { term: 'Pure function', detail: 'No I/O; same input always yields the same output.' },
    ],
    solution: `export function fizzbuzz(n: number): string[] {
  const out: string[] = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) out.push('FizzBuzz');
    else if (i % 3 === 0) out.push('Fizz');
    else if (i % 5 === 0) out.push('Buzz');
    else out.push(String(i));
  }
  return out;
}`,
    walkthrough: 'Iterate inclusively. Testing 15 first avoids falling through to Fizz or Buzz alone.',
    mistakes: ['Checking 3 and 5 without else-if', 'Using console.log instead of return'],
    stretch: ['Generator version', 'Accept custom words for 3 and 5'],
  }),
  C({
    slug: '02-string-parsing',
    title: 'Log Line Parser',
    difficulty: 'easy',
    topics: ['strings', 'parsing'],
    goals: ['Split and validate text', 'Return structured objects'],
    description:
      'Parse log lines like `[ERROR] disk full` into `{ level: "ERROR", message: "disk full" }`. Lines without a bracketed level should throw.',
    requirements: ['Level is uppercase inside brackets', 'Message is trimmed', 'Invalid format throws Error'],
    starter: `export function parseLogLine(line: string): { level: string; message: string } {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['line.startsWith("[")', 'indexOf("]")', 'trim the message'],
    acceptance: ['Valid line parses', 'Whitespace trimmed', 'Bad line throws'],
    solutionApproach: 'Split on the first closing bracket, validate, and return an object.',
    concepts: [
      { term: 'String slicing', detail: 'slice/indexOf keep parsing simple without regex.' },
      { term: 'Validation', detail: 'Throw early for malformed input.' },
    ],
    solution: `export function parseLogLine(line: string): { level: string; message: string } {
  const trimmed = line.trim();
  if (!trimmed.startsWith('[') || !trimmed.includes(']')) {
    throw new Error('invalid log line');
  }
  const idx = trimmed.indexOf(']');
  const level = trimmed.slice(1, idx).trim().toUpperCase();
  const message = trimmed.slice(idx + 1).trim();
  if (!level) throw new Error('missing level');
  return { level, message };
}`,
    walkthrough: 'Require bracket structure, extract level, normalize, return trimmed message.',
    mistakes: ['Using regex when split suffices', 'Swallowing errors and returning null'],
  }),
  C({
    slug: '03-file-line-counter',
    title: 'File Line Counter',
    difficulty: 'easy',
    topics: ['files', 'fs'],
    goals: ['Read text files with fs/promises', 'Count non-empty lines'],
    description:
      'Write `countLines(filePath: string): Promise<number>` that returns how many non-empty lines a UTF-8 text file contains.',
    requirements: ['Use fs/promises', 'Ignore blank lines', 'Reject if file missing'],
    starter: `import { readFile } from 'node:fs/promises';

export async function countLines(filePath: string): Promise<number> {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['readFile(path, "utf8")', 'split lines', 'line.trim()'],
    acceptance: ['Counts non-empty lines', 'Empty file returns 0', 'Missing file rejects'],
    solutionApproach: 'Read UTF-8 text and count lines with content after trim.',
    concepts: [
      { term: 'fs/promises', detail: 'Promise-based filesystem API for async/await.' },
      { term: 'UTF-8', detail: 'Always specify encoding for text files.' },
    ],
    solution: `import { readFile } from 'node:fs/promises';

export async function countLines(filePath: string): Promise<number> {
  const text = await readFile(filePath, 'utf8');
  return text.split(/\\r?\\n/).filter((line) => line.trim().length > 0).length;
}`,
    walkthrough: 'Await readFile, split on newlines, filter blank lines.',
    mistakes: ['Using sync fs in async APIs', 'Forgetting encoding'],
  }),
  C({
    slug: '04-json-config',
    title: 'JSON Config Loader',
    difficulty: 'easy',
    topics: ['json', 'fs'],
    goals: ['Parse JSON safely', 'Validate required keys'],
    description:
      'Load a JSON config file and require keys `port` (number) and `host` (string). Throw on missing keys or invalid JSON.',
    requirements: ['Return { port, host }', 'Invalid JSON throws', 'Missing keys throw'],
    starter: `import { readFile } from 'node:fs/promises';

export type AppConfig = { port: number; host: string };

export async function loadConfig(filePath: string): Promise<AppConfig> {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['JSON.parse', 'typeof checks', 'Number.isFinite'],
    acceptance: ['Valid config loads', 'Bad JSON throws', 'Missing port throws'],
    solutionApproach: 'Read file, parse JSON, validate shape.',
    concepts: [
      { term: 'JSON.parse', detail: 'Throws SyntaxError on invalid JSON.' },
      { term: 'Runtime validation', detail: 'TypeScript types erase at runtime — validate yourself.' },
    ],
    solution: `import { readFile } from 'node:fs/promises';

export type AppConfig = { port: number; host: string };

export async function loadConfig(filePath: string): Promise<AppConfig> {
  const raw = await readFile(filePath, 'utf8');
  const data = JSON.parse(raw) as Record<string, unknown>;
  if (typeof data.host !== 'string' || !data.host) throw new Error('host required');
  if (typeof data.port !== 'number' || !Number.isFinite(data.port)) throw new Error('port required');
  return { host: data.host, port: data.port };
}`,
    walkthrough: 'Parse then validate each field with typeof.',
    mistakes: ['Trusting JSON shape without checks', 'Using eval'],
  }),
  C({
    slug: '05-cli-args',
    title: 'CLI Args with parseArgs',
    difficulty: 'easy',
    topics: ['cli', 'util'],
    goals: ['Use util.parseArgs', 'Support flags and positionals'],
    description:
      'Parse `node app.js --name Ada greet` into `{ name: "Ada", command: "greet" }` using `util.parseArgs`.',
    requirements: ['Use node:util parseArgs', 'Require --name', 'First positional is command'],
    starter: `import { parseArgs } from 'node:util';

export function parseCli(argv: string[]): { name: string; command: string } {
  // TODO: parseArgs on argv (no node binary)
  throw new Error('Not implemented');
}`,
    hints: ['options: { name: { type: "string" } }', 'allowPositionals: true'],
    acceptance: ['Parses --name', 'Reads command positional', 'Missing name throws'],
    solutionApproach: 'Configure parseArgs options and map values.',
    concepts: [
      { term: 'parseArgs', detail: 'Built-in argv parser in Node 18.3+ / 20+.' },
      { term: 'Positionals', detail: 'Non-flag arguments after options.' },
    ],
    solution: `import { parseArgs } from 'node:util';

export function parseCli(argv: string[]): { name: string; command: string } {
  const { values, positionals } = parseArgs({
    args: argv,
    options: { name: { type: 'string' } },
    allowPositionals: true,
  });
  if (!values.name) throw new Error('--name is required');
  const command = positionals[0];
  if (!command) throw new Error('command required');
  return { name: values.name, command };
}`,
    walkthrough: 'Pass argv without node/script; validate name and first positional.',
    mistakes: ['Parsing process.argv manually', 'Forgetting allowPositionals'],
  }),
  C({
    slug: '06-fetch-client',
    title: 'Fetch JSON Client',
    difficulty: 'easy',
    topics: ['http', 'fetch'],
    goals: ['Use global fetch', 'Handle non-OK responses'],
    description: 'Implement `getJson<T>(url: string): Promise<T>` that fetches JSON and throws if `!response.ok`.',
    requirements: ['Use fetch', 'Parse JSON body', 'Throw with status on errors'],
    starter: `export async function getJson<T>(url: string): Promise<T> {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['await fetch(url)', 'response.ok', 'response.json()'],
    acceptance: ['Returns parsed JSON', 'Throws on 404', 'Sets Accept header optional'],
    solutionApproach: 'fetch → check ok → json().',
    concepts: [
      { term: 'fetch', detail: 'Global HTTP client in Node 18+.' },
      { term: 'response.ok', detail: 'True for status 200–299.' },
    ],
    solution: `export async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!response.ok) {
    throw new Error(\`HTTP \${response.status} for \${url}\`);
  }
  return (await response.json()) as T;
}`,
    walkthrough: 'Await fetch, guard ok, cast JSON result.',
    mistakes: ['Ignoring status codes', 'Assuming JSON always parses'],
  }),
  C({
    slug: '07-http-hello',
    title: 'HTTP Hello Server',
    difficulty: 'easy',
    topics: ['http', 'server'],
    goals: ['Create a tiny HTTP server', 'Return JSON'],
    description:
      'Create `createHelloServer()` using `node:http` that responds to GET `/` with `{ message: "hello" }` and 404 otherwise.',
    requirements: ['Use createServer', 'Content-Type application/json', '404 for other paths'],
    starter: `import { createServer, type Server } from 'node:http';

export function createHelloServer(): Server {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['req.url', 'res.writeHead', 'res.end(JSON.stringify(...))'],
    acceptance: ['GET / returns hello JSON', 'Other paths 404', 'JSON content-type'],
    solutionApproach: 'Route on url path and write JSON responses.',
    concepts: [
      { term: 'node:http', detail: 'Low-level HTTP server without a framework.' },
      { term: 'Status codes', detail: '200 success, 404 not found.' },
    ],
    solution: `import { createServer, type Server } from 'node:http';

export function createHelloServer(): Server {
  return createServer((req, res) => {
    if (req.method === 'GET' && (req.url === '/' || req.url?.startsWith('/?'))) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'hello' }));
      return;
    }
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'not found' }));
  });
}`,
    walkthrough: 'Match GET /, else 404 JSON.',
    mistakes: ['Forgetting Content-Type', 'Not ending the response'],
  }),
  C({
    slug: '08-env-config',
    title: 'Environment Config',
    difficulty: 'easy',
    topics: ['env', 'config'],
    goals: ['Read process.env', 'Apply defaults and required keys'],
    description:
      'Implement `loadEnv(env = process.env)` returning `{ nodeEnv, port }` where port defaults to 3000 and NODE_ENV defaults to development. PORT must be a number if set.',
    requirements: ['Default port 3000', 'Default NODE_ENV development', 'Invalid PORT throws'],
    starter: `export function loadEnv(env: NodeJS.ProcessEnv = process.env): { nodeEnv: string; port: number } {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['env.PORT ?? "3000"', 'Number(...)', 'Number.isFinite'],
    acceptance: ['Defaults work', 'Custom PORT used', 'Bad PORT throws'],
    solutionApproach: 'Read env with fallbacks and validate numeric port.',
    concepts: [
      { term: 'process.env', detail: 'String map of environment variables.' },
      { term: '12-factor config', detail: 'Config via environment, not hard-coded secrets.' },
    ],
    solution: `export function loadEnv(env: NodeJS.ProcessEnv = process.env): { nodeEnv: string; port: number } {
  const nodeEnv = env.NODE_ENV || 'development';
  const port = Number(env.PORT ?? '3000');
  if (!Number.isFinite(port)) throw new Error('PORT must be a number');
  return { nodeEnv, port };
}`,
    walkthrough: 'Fallback strings, coerce PORT, validate.',
    mistakes: ['Comparing PORT as string only', 'Hard-coding secrets'],
  }),
  C({
    slug: '09-vitest-sum',
    title: 'Sum with Vitest',
    difficulty: 'easy',
    topics: ['testing', 'vitest'],
    goals: ['Write a pure function', 'Show a Vitest assertion pattern'],
    description: 'Implement `sum(nums: number[]): number`. Solution should include a sample Vitest test in comments.',
    requirements: ['Empty array returns 0', 'Sums numbers', 'Ignores non-concerns'],
    starter: `export function sum(nums: number[]): number {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['reduce', 'initial 0'],
    acceptance: ['sum([]) === 0', 'sum([1,2,3]) === 6'],
    solutionApproach: 'Reduce with initial value 0.',
    concepts: [
      { term: 'Vitest', detail: 'Vite-native test runner; expect API like Jest.' },
      { term: 'Pure function', detail: 'Easy to unit test without mocks.' },
    ],
    solution: `export function sum(nums: number[]): number {
  return nums.reduce((acc, n) => acc + n, 0);
}

// Example Vitest test:
// import { expect, test } from 'vitest';
// import { sum } from './sum';
// test('sums numbers', () => {
//   expect(sum([1, 2, 3])).toBe(6);
// });`,
    walkthrough: 'reduce accumulates; empty list keeps 0.',
    mistakes: ['Starting reduce without initial value on empty arrays'],
  }),
  C({
    slug: '10-buffer-encoding',
    title: 'Buffer Encoding',
    difficulty: 'easy',
    topics: ['buffer', 'encoding'],
    goals: ['Convert between utf8, base64, hex', 'Use Buffer APIs'],
    description: 'Implement helpers `toBase64(text)`, `fromBase64(b64)`, `toHex(text)` using Buffer.',
    requirements: ['Round-trip utf8 ↔ base64', 'Hex lowercase', 'Invalid base64 throws'],
    starter: `export function toBase64(text: string): string {
  // TODO
  throw new Error('Not implemented');
}
export function fromBase64(b64: string): string {
  throw new Error('Not implemented');
}
export function toHex(text: string): string {
  throw new Error('Not implemented');
}`,
    hints: ['Buffer.from(text, "utf8")', 'buf.toString("base64")'],
    acceptance: ['Round-trip works', 'Hex encodes', 'Bad input handled'],
    solutionApproach: 'Buffer.from + toString with encodings.',
    concepts: [
      { term: 'Buffer', detail: 'Fixed-length raw binary in Node.' },
      { term: 'Encodings', detail: 'utf8, base64, hex are common text representations of bytes.' },
    ],
    solution: `export function toBase64(text: string): string {
  return Buffer.from(text, 'utf8').toString('base64');
}
export function fromBase64(b64: string): string {
  return Buffer.from(b64, 'base64').toString('utf8');
}
export function toHex(text: string): string {
  return Buffer.from(text, 'utf8').toString('hex');
}`,
    walkthrough: 'Create Buffer from string, re-encode with toString.',
    mistakes: ['Treating base64 as utf8', 'Using deprecated new Buffer()'],
  }),
];

// Continue easy 11-20 in part 2 file write - append below
const easyRest = [
  C({
    slug: '11-stream-lines',
    title: 'Stream Lines',
    difficulty: 'easy',
    topics: ['streams', 'readline'],
    goals: ['Read a Readable line by line', 'Collect non-empty lines'],
    description: 'Implement `async function readLines(stream: NodeJS.ReadableStream): Promise<string[]>` using readline.',
    requirements: ['Use node:readline', 'Skip empty lines', 'Resolve when stream ends'],
    starter: `import readline from 'node:readline';

export async function readLines(stream: NodeJS.ReadableStream): Promise<string[]> {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['readline.createInterface', 'for await (const line of rl)'],
    acceptance: ['Collects lines', 'Skips blanks', 'Completes on end'],
    solutionApproach: 'Wrap stream in readline and for-await.',
    concepts: [
      { term: 'readline', detail: 'Splits a stream into lines without loading all at once.' },
      { term: 'Async iteration', detail: 'for await works on readline interfaces.' },
    ],
    solution: `import readline from 'node:readline';

export async function readLines(stream: NodeJS.ReadableStream): Promise<string[]> {
  const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });
  const lines: string[] = [];
  for await (const line of rl) {
    if (line.trim()) lines.push(line);
  }
  return lines;
}`,
    walkthrough: 'createInterface then async-iterate lines.',
    mistakes: ['Buffering entire file as one string for huge inputs'],
  }),
  C({
    slug: '12-retry-helper',
    title: 'Async Retry Helper',
    difficulty: 'easy',
    topics: ['async', 'reliability'],
    goals: ['Retry failed async work', 'Simple backoff'],
    description: 'Implement `retry<T>(fn, { retries, delayMs })` that retries on throw with linear delay.',
    requirements: ['Attempt at least once', 'Wait delayMs between tries', 'Rethrow last error'],
    starter: `export async function retry<T>(
  fn: () => Promise<T>,
  opts: { retries: number; delayMs: number },
): Promise<T> {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['for loop', 'await new Promise(r => setTimeout(r, delayMs))'],
    acceptance: ['Succeeds without retry', 'Retries then succeeds', 'Exhausts and throws'],
    solutionApproach: 'Loop attempts; delay between failures.',
    concepts: [
      { term: 'Backoff', detail: 'Waiting between retries reduces thundering herds.' },
      { term: 'Transient errors', detail: 'Network blips often succeed on retry.' },
    ],
    solution: `export async function retry<T>(
  fn: () => Promise<T>,
  opts: { retries: number; delayMs: number },
): Promise<T> {
  let last: unknown;
  for (let attempt = 0; attempt <= opts.retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      last = err;
      if (attempt === opts.retries) break;
      await new Promise((r) => setTimeout(r, opts.delayMs));
    }
  }
  throw last;
}`,
    walkthrough: 'Try, on failure wait unless out of retries.',
    mistakes: ['Retrying non-idempotent POSTs blindly'],
  }),
  C({
    slug: '13-map-set-unique',
    title: 'Unique by Key',
    difficulty: 'easy',
    topics: ['collections', 'map'],
    goals: ['Dedupe with Map', 'Preserve last-write wins'],
    description: 'Implement `uniqueBy<T>(items: T[], keyFn: (t: T) => string): T[]` keeping the last item per key.',
    requirements: ['Last duplicate wins', 'Stable among unique keys', 'Empty → []'],
    starter: `export function uniqueBy<T>(items: T[], keyFn: (t: T) => string): T[] {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['new Map', 'map.set(key, item)', 'Array.from(map.values())'],
    acceptance: ['Dedupes by key', 'Last wins', 'Empty ok'],
    solutionApproach: 'Map keyed by keyFn; values() at end.',
    concepts: [
      { term: 'Map', detail: 'Ordered key-value store; keys can be any value.' },
      { term: 'Set', detail: 'Unique values only — use Map when you need the object.' },
    ],
    solution: `export function uniqueBy<T>(items: T[], keyFn: (t: T) => string): T[] {
  const map = new Map<string, T>();
  for (const item of items) map.set(keyFn(item), item);
  return Array.from(map.values());
}`,
    walkthrough: 'Overwrite map entries; insertion order preserved for keys.',
    mistakes: ['Using object keys that coerce to strings unexpectedly'],
  }),
  C({
    slug: '14-url-search-params',
    title: 'URL Search Params',
    difficulty: 'easy',
    topics: ['url', 'http'],
    goals: ['Build and parse URLs', 'Use URLSearchParams'],
    description: 'Implement `buildUrl(base, query)` and `getParam(url, key)` using the URL API.',
    requirements: ['Merge query object', 'Encode values', 'getParam returns null if missing'],
    starter: `export function buildUrl(base: string, query: Record<string, string>): string {
  // TODO
  throw new Error('Not implemented');
}
export function getParam(url: string, key: string): string | null {
  throw new Error('Not implemented');
}`,
    hints: ['new URL(base)', 'url.searchParams.set', 'searchParams.get'],
    acceptance: ['Builds query string', 'Reads param', 'Missing → null'],
    solutionApproach: 'URL + searchParams mutations.',
    concepts: [
      { term: 'URL', detail: 'WHATWG URL parser available in Node.' },
      { term: 'URLSearchParams', detail: 'Encodes query pairs safely.' },
    ],
    solution: `export function buildUrl(base: string, query: Record<string, string>): string {
  const url = new URL(base);
  for (const [k, v] of Object.entries(query)) url.searchParams.set(k, v);
  return url.toString();
}
export function getParam(url: string, key: string): string | null {
  return new URL(url).searchParams.get(key);
}`,
    walkthrough: 'Construct URL, set params, serialize.',
    mistakes: ['Manual string concat without encoding'],
  }),
  C({
    slug: '15-simple-logger',
    title: 'Simple Logger',
    difficulty: 'easy',
    topics: ['logging'],
    goals: ['Structured log lines', 'Level filtering'],
    description: 'Create `createLogger(level)` with methods info/warn/error that print JSON lines if level allows.',
    requirements: ['Levels: debug < info < warn < error', 'JSON with level,msg,time', 'Respect min level'],
    starter: `export type Level = 'debug' | 'info' | 'warn' | 'error';

export function createLogger(minLevel: Level) {
  // TODO return { info, warn, error, debug }
  throw new Error('Not implemented');
}`,
    hints: ['Rank levels numerically', 'console.log(JSON.stringify(...))'],
    acceptance: ['Filters debug when min=info', 'Includes timestamp', 'JSON shape'],
    solutionApproach: 'Map levels to ranks; log if rank >= min.',
    concepts: [
      { term: 'Structured logging', detail: 'JSON logs are easier to query than plain text.' },
      { term: 'Log levels', detail: 'Control verbosity in prod vs dev.' },
    ],
    solution: `export type Level = 'debug' | 'info' | 'warn' | 'error';

const RANK: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 };

export function createLogger(minLevel: Level) {
  const min = RANK[minLevel];
  const log = (level: Level, msg: string) => {
    if (RANK[level] < min) return;
    console.log(JSON.stringify({ level, msg, time: new Date().toISOString() }));
  };
  return {
    debug: (msg: string) => log('debug', msg),
    info: (msg: string) => log('info', msg),
    warn: (msg: string) => log('warn', msg),
    error: (msg: string) => log('error', msg),
  };
}`,
    walkthrough: 'Compare ranks before printing JSON.',
    mistakes: ['String-comparing levels alphabetically'],
  }),
  C({
    slug: '16-zod-parse',
    title: 'Schema Parse (Zod-style)',
    difficulty: 'easy',
    topics: ['validation', 'typescript'],
    goals: ['Validate unknown input', 'Return typed result'],
    description:
      'Implement `parseUser(input: unknown): { id: string; age: number }` that validates shape (manual or zod-like). Throw on invalid.',
    requirements: ['id non-empty string', 'age finite number >= 0', 'Throw Error on invalid'],
    starter: `export function parseUser(input: unknown): { id: string; age: number } {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['typeof object checks', 'Array.isArray guard'],
    acceptance: ['Valid user passes', 'Missing id throws', 'Negative age throws'],
    solutionApproach: 'Narrow unknown with typeof checks.',
    concepts: [
      { term: 'Runtime validation', detail: 'Zod/Valibot automate this; learn the pattern first.' },
      { term: 'unknown', detail: 'Safer than any for untrusted input.' },
    ],
    solution: `export function parseUser(input: unknown): { id: string; age: number } {
  if (!input || typeof input !== 'object') throw new Error('object required');
  const rec = input as Record<string, unknown>;
  if (typeof rec.id !== 'string' || !rec.id) throw new Error('id required');
  if (typeof rec.age !== 'number' || !Number.isFinite(rec.age) || rec.age < 0) {
    throw new Error('age invalid');
  }
  return { id: rec.id, age: rec.age };
}`,
    walkthrough: 'Guard object, then each field.',
    mistakes: ['Casting without checks'],
  }),
  C({
    slug: '17-esm-module',
    title: 'ESM Utilities',
    difficulty: 'easy',
    topics: ['modules', 'esm'],
    goals: ['Export named functions', 'Compose imports'],
    description: 'Implement `math.ts` exports `add` and `mul`, and `compute(a,b) = add(a, mul(a,b))` in the same module style.',
    requirements: ['Named exports', 'compute uses add and mul', 'No default export required'],
    starter: `export function add(a: number, b: number): number {
  throw new Error('Not implemented');
}
export function mul(a: number, b: number): number {
  throw new Error('Not implemented');
}
export function compute(a: number, b: number): number {
  throw new Error('Not implemented');
}`,
    hints: ['return a + b', 'compute = add(a, mul(a,b))'],
    acceptance: ['add works', 'mul works', 'compute(2,3) === 8'],
    solutionApproach: 'Simple named ESM exports.',
    concepts: [
      { term: 'ESM', detail: 'import/export is the Node standard with "type": "module".' },
      { term: 'Named exports', detail: 'Prefer named exports for tree-shaking and clarity.' },
    ],
    solution: `export function add(a: number, b: number): number {
  return a + b;
}
export function mul(a: number, b: number): number {
  return a * b;
}
export function compute(a: number, b: number): number {
  return add(a, mul(a, b));
}`,
    walkthrough: 'Export small functions; compose compute.',
    mistakes: ['Mixing require and import without createRequire'],
  }),
  C({
    slug: '18-path-safe',
    title: 'Safe Path Join',
    difficulty: 'easy',
    topics: ['path', 'security'],
    goals: ['Join paths safely', 'Prevent path traversal'],
    description:
      'Implement `safeJoin(root, userPath)` using path that resolves under root or throws if the result escapes root.',
    requirements: ['Use node:path', 'Reject .. escape', 'Return absolute path under root'],
    starter: `import path from 'node:path';

export function safeJoin(root: string, userPath: string): string {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['path.resolve(root, userPath)', 'check resolved.startsWith(rootResolved)'],
    acceptance: ['Joins normal paths', 'Rejects ../escape', 'Absolute result'],
    solutionApproach: 'Resolve then verify prefix with path.sep boundary.',
    concepts: [
      { term: 'Path traversal', detail: 'Attackers use ../ to escape upload roots.' },
      { term: 'path.resolve', detail: 'Normalizes to an absolute path.' },
    ],
    solution: `import path from 'node:path';

export function safeJoin(root: string, userPath: string): string {
  const rootResolved = path.resolve(root);
  const resolved = path.resolve(root, userPath);
  const prefix = rootResolved.endsWith(path.sep) ? rootResolved : rootResolved + path.sep;
  if (resolved !== rootResolved && !resolved.startsWith(prefix)) {
    throw new Error('path escapes root');
  }
  return resolved;
}`,
    walkthrough: 'Resolve both; ensure resolved stays under root prefix.',
    mistakes: ['Only checking includes("..")', 'String prefix without path.sep'],
  }),
  C({
    slug: '19-typescript-util',
    title: 'Typed Pick Utility',
    difficulty: 'easy',
    topics: ['typescript', 'generics'],
    goals: ['Write a generic pick', 'Preserve key types'],
    description: 'Implement `pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>`.',
    requirements: ['Only copies listed keys', 'Type-safe return', 'Ignores missing safely'],
    starter: `export function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['Partial build then cast', 'for...of keys'],
    acceptance: ['Picks keys', 'Types compile', 'Empty keys → {}'],
    solutionApproach: 'Loop keys and assign onto result object.',
    concepts: [
      { term: 'keyof', detail: 'Union of property names of T.' },
      { term: 'Pick', detail: 'Built-in utility type selecting keys.' },
    ],
    solution: `export function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const out = {} as Pick<T, K>;
  for (const key of keys) {
    out[key] = obj[key];
  }
  return out;
}`,
    walkthrough: 'Generic constraints keep keys valid.',
    mistakes: ['Using string instead of keyof T'],
  }),
  C({
    slug: '20-git-checklist',
    title: 'PR Checklist Validator',
    difficulty: 'easy',
    topics: ['git', 'process'],
    goals: ['Encode Git hygiene as validation', 'Return actionable errors'],
    description:
      'Validate a PR checklist object: branch matches feature|fix|chore/*, testsPassed true, description length >= 20.',
    requirements: ['Return { ok: true } or { ok: false, errors: string[] }', 'Collect all errors', 'Branch regex'],
    starter: `export type PrInput = {
  branch: string;
  testsPassed: boolean;
  description: string;
};

export function validatePr(input: PrInput): { ok: true } | { ok: false; errors: string[] } {
  // TODO
  throw new Error('Not implemented');
}`,
    hints: ['/^(feature|fix|chore)\\//', 'errors.push', 'description.trim().length'],
    acceptance: ['Valid PR ok', 'Bad branch errors', 'Multiple errors collected'],
    solutionApproach: 'Accumulate validation errors then return.',
    concepts: [
      { term: 'Branch naming', detail: 'Conventions keep history searchable.' },
      { term: 'PR hygiene', detail: 'Tests + clear description speed reviews.' },
    ],
    solution: `export type PrInput = {
  branch: string;
  testsPassed: boolean;
  description: string;
};

export function validatePr(input: PrInput): { ok: true } | { ok: false; errors: string[] } {
  const errors: string[] = [];
  if (!/^(feature|fix|chore)\\//.test(input.branch)) {
    errors.push('branch must start with feature/, fix/, or chore/');
  }
  if (!input.testsPassed) errors.push('tests must pass');
  if (input.description.trim().length < 20) errors.push('description too short');
  return errors.length ? { ok: false, errors } : { ok: true };
}`,
    walkthrough: 'Push each failed rule; return aggregate.',
    mistakes: ['Returning on first error only when you need all'],
  }),
];

writeChallengeFile('easy.mjs', 'easyChallenges', [...easy, ...easyRest]);

console.log('easy done');
