# GraphQL Resolver

**Difficulty:** medium  
**Topics:** graphql

## Learning goals

- Map parent fields to resolvers
- Batch related loads

## Challenge

Given a `User` type and `postsByUserId(userId)`, implement `createUserResolvers(postsByUserId)` where `User.posts` resolves posts for the parent user.

## Requirements

1. Resolver receives parent with id
2. Returns array of posts
3. Pure resolver factory

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/10-graphql-resolver/`. Reference write-ups in this repo live under `challenges/medium/10-graphql-resolver/` (not loaded by the app).

```python
export type User = { id: string; name: string };
export type Post = { id: string; userId: string; title: string };

export function createUserResolvers(
  postsByUserId: (userId: string) => Promise<Post[]>,
) {
  return {
    User: {
      posts: async (parent: User) => {
        throw new Error('Not implemented');
      },
    },
  };
}
```

## Hints

1. parent.id is the foreign key
2. Return await postsByUserId(parent.id)

## Acceptance criteria

- [ ] **Posts match user**
  Check that: Posts match user

- [ ] **Async resolver works**
  Check that: Async resolver works

- [ ] **Factory is reusable**
  Check that: Factory is reusable

## Resources

- [graphql – docs](https://graphql.org/learn/)
