# Production Dockerfile

**Difficulty:** hard  
**Topics:** docker

## Learning goals

- Multi-stage build
- Non-root runtime user

## Challenge

Export `dockerfile` string constant: multi-stage Node 20 alpine, npm ci, build, production stage copies dist + node_modules, USER node, CMD node dist/main.js, HEALTHCHECK curl.

## Requirements

1. Two stages
2. NODE_ENV production
3. Non-root USER

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/hard/production-dockerfile/`. Reference write-ups in this repo live under `challenges/hard/production-dockerfile/` (not loaded by the app).

```python
export const dockerfile = `
# TODO multi-stage Dockerfile
`;
```

## Hints

1. FROM node:20-alpine AS build
2. npm ci --omit=dev in final

## Acceptance criteria

- [ ] **Build stage present**
  Check that: Build stage present

- [ ] **USER node**
  Check that: USER node

- [ ] **HEALTHCHECK or EXPOSE**
  Check that: HEALTHCHECK or EXPOSE

## Resources

- [docker – docs](https://docs.docker.com/get-started/)
