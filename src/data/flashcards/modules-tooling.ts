import type { FlashcardDeck } from './types';

export const modulesToolingDeck: FlashcardDeck = {
  "id": "modules-tooling",
  "slug": "modules-tooling",
  "title": "Package Management & Tooling",
  "cards": [
    {
      "question": "package.json scripts?",
      "explanation": "npm run invokes scripts; pre/post hooks; npx runs local bins."
    },
    {
      "question": "package-lock vs pnpm-lock?",
      "explanation": "Lockfiles pin the dependency graph for reproducible installs."
    },
    {
      "question": "peerDependencies?",
      "explanation": "Package expects host to provide a dependency (e.g. react, plugins)."
    },
    {
      "question": "npm vs pnpm vs yarn vs bun?",
      "explanation": "pnpm content-addressable store; bun all-in-one runtime/pm; npm default."
    },
    {
      "question": "semver ranges?",
      "explanation": "^ allows minor; ~ patch; exact pins. Understand breaking changes."
    },
    {
      "question": "\"type\": \"module\"?",
      "explanation": "Treat .js as ESM in the package."
    },
    {
      "question": "exports field?",
      "explanation": "Conditional export map controlling public entrypoints."
    },
    {
      "question": "tsup/esbuild?",
      "explanation": "Extremely fast bundlers for libraries and tools."
    },
    {
      "question": "Vite role for Node libs?",
      "explanation": "Often frontend; for Node libs prefer tsup/unbuild/tsdown."
    },
    {
      "question": "engines field?",
      "explanation": "Declare supported Node versions; optional enforcement via engines-strict."
    },
    {
      "question": "bin field?",
      "explanation": "Expose CLI commands when package is installed."
    },
    {
      "question": "workspaces?",
      "explanation": "Monorepo multi-package management with npm/pnpm/yarn."
    },
    {
      "question": "npx use cases?",
      "explanation": "Run one-off CLIs without global install."
    },
    {
      "question": "corepack?",
      "explanation": "Node ships package-manager shims for yarn/pnpm versions."
    },
    {
      "question": "publishing checklist?",
      "explanation": "files field, exports, types, semver, changelog, no secrets."
    }
  ]
};
