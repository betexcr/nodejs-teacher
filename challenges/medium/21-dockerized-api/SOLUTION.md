# Solution: Docker Compose API Stack

## Approach

Minimal compose YAML as export for review.

## Key concepts

- **Service DNS**: Compose service name is hostname.
- **Healthcheck**: Wait for redis before traffic.


## Solution code

```python
export const composeSnippet = `services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      REDIS_URL: redis://redis:6379
    depends_on:
      - redis
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
`;
```

## Walkthrough

API depends on redis; env points to service name.

## Common mistakes

- localhost inside container
- No volume for redis data

## Stretch goals

- healthcheck condition
- Multi-stage Dockerfile
