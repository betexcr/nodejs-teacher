# CLI Design

## Built-in parseArgs

```typescript
import { parseArgs } from 'node:util';

const { values, positionals } = parseArgs({
  options: { verbose: { type: 'boolean', short: 'v' } },
  allowPositionals: true,
});
```

## Libraries

- **commander** — subcommands, help text
- **yargs** — interactive prompts

## UX

- Meaningful exit codes (0 success, 1 error)
- Print errors to stderr
- Support `--help` and env var overrides
- Shebang `#!/usr/bin/env node` for bins in package.json
