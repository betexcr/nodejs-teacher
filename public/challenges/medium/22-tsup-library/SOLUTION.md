# Solution: tsup Library Build

## Approach

Conditional exports map for dual package.

## Key concepts

- **tsup**: esbuild-powered bundler for libraries.
- **conditional exports**: Node resolves import vs require.


## Solution code

```python
export const packageExports = {
  '.': {
    import: './dist/index.mjs',
    require: './dist/index.cjs',
    types: './dist/index.d.ts',
  },
};
```

## Walkthrough

Single entry with import/require/types.

## Common mistakes

- Only ESM without types
- Publishing src/

## Stretch goals

- subpath exports
- sideEffects: false
