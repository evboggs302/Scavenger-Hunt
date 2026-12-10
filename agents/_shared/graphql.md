# GraphQL practices

## Source of truth

- **Server SDL:** `server/graphql/*.graphql` (domain files: Auth, Users, Hunts, Clues, Teams, Responses, Results, Account, BaseTypes).
- Schema assembly: `server/schema.ts` loads `./graphql/**/*.graphql` and merges `**/*.resolver.ts`.
- **Client operations:** `client/src/graphql/{queries,mutations,fragments,subscriptions}/**/*.graphql`.
- Introspection dumps: `server/graphql.schema.json`, `client/graphql.schema.json` (codegen/CI oriented).

## Workflow

1. Edit server SDL first for schema changes.
2. `cd server && yarn codegen`
3. Add/update client `.graphql` documents.
4. `cd client && yarn codegen`
5. Use generated hooks/types in features — avoid raw untyped strings.

## Conventions

- Extend root `Query` / `Mutation` / `Subscription` in domain files.
- Resolver files live under `server/resolvers/<domain>/` and end with `.resolver.ts` so `loadFilesSync` picks them up.
- Hunt-scoped work must respect authz helpers (e.g. `assertHuntAccess`).
- Subscriptions: responses use pubsub (`server/utils/pubSub.ts`); keep publish sites aligned with schema fields.
- Client ESLint GraphQL rules use `server/graphql.schema.json` — regenerate when SDL changes if lint complains.
- When a schema change depends on documents already stored locally, read them with the MongoDB MCP (`agents/_shared/mcp.md`) before naming new fields.

## Do not

- Duplicate type definitions across client and server by hand.
- Commit partial codegen (SDL changed but generated files stale).
- Hand-edit `server/generated/` or `client/src/generated/` — change SDL/operations and re-run codegen (`server/` then `client/`).
