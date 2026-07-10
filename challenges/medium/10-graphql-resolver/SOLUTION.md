# Solution: GraphQL Resolver

## Approach

Closure over data loader; field resolver on User.posts.

## Key concepts

- **Field resolver**: Resolves a property on a GraphQL type.
- **N+1**: Batch loaders avoid per-row queries.

## Code highlights

- `return {` — **return** — Returns the computed result to the caller. Inject loader; posts resolver delegates to parent.id.

## Solution code

```python
export type User = { id: string; name: string };
export type Post = { id: string; userId: string; title: string };

export function createUserResolvers(postsByUserId: (userId: string) => Promise<Post[]>) {
  return {
    User: {
      posts: (parent: User) => postsByUserId(parent.id),
    },
  };
}
```

## Walkthrough

Inject loader; posts resolver delegates to parent.id.

## Common mistakes

- Hard-coding DB in resolver
- Sync return of Promise

## Stretch goals

- DataLoader batching
- Error masking
