# Solution: Production Dockerfile

## Approach

Document Dockerfile as export for review.

## Key concepts

- **Multi-stage**: Smaller images without build tooling.
- **Distroless**: Alternative minimal runtime images.


## Solution code

```python
export const dockerfile = `FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY package.json ./
USER node
EXPOSE 3000
HEALTHCHECK CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node", "dist/main.js"]
`;
```

## Walkthrough

Build then slim runtime with non-root user.

## Common mistakes

- Running as root
- Copying devDependencies

## Stretch goals

- dumb-init for signals
- OCI labels
