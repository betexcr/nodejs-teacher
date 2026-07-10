# Docker Compose API Stack

**Difficulty:** medium  
**Topics:** docker

## Learning goals

- Document compose services
- Wire API to Redis host

## Challenge

Provide `composeSnippet` string constant for `api` + `redis` services: api builds from `.`, exposes 3000, depends_on redis, sets `REDIS_URL=redis://redis:6379`.

## Requirements

1. Two services
2. depends_on redis
3. REDIS_URL env set

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/21-dockerized-api/`. Reference write-ups in this repo live under `challenges/medium/21-dockerized-api/` (not loaded by the app).

```python
export const composeSnippet = `
# TODO: docker-compose fragment for api + redis
`;
```

## Hints

1. services.api.depends_on
2. image redis:7-alpine

## Acceptance criteria

- [ ] **api and redis defined**
  Check that: api and redis defined

- [ ] **Port 3000 published**
  Check that: Port 3000 published

- [ ] **REDIS_URL present**
  Check that: REDIS_URL present

## Resources

- [docker – docs](https://docs.docker.com/get-started/)
