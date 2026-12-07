# 03_implement — Code + tests

## Inputs

- `agents/01_define/outputs/brief.md`
- `agents/02_design/outputs/contract.md` and `test-plan.md`
- Shared rules: `typescript.md`, `graphql.md`, `twilio.md`, `testing.md`
- Product trees: `client/`, `server/` (see `code-map.md`)

## What it does

Implement the approved contract and the tests the plan requires.

Typical order:

1. Server SDL in `server/graphql/` → `yarn codegen` in `server/`
2. Resolvers / models / Twilio utils as needed
3. Client operations in `client/src/graphql/` → `yarn codegen` in `client/`
4. Feature UI under `client/src/features/<domain>/` or pages under `client/src/pages/`
5. Unit tests (Vitest), Storybook stories when UI is user-facing
6. MSW handlers if client tests need GraphQL fixtures

Stay inside the contract. New scope → go back to `01_define` / `02_design`.

## Outputs

- Code + tests in `client/` and/or `server/` (the product)
- Write under `agents/03_implement/outputs/` (gitignored, local only — create the folder if needed):

| File | Purpose |
| --- | --- |
| `change-log.md` | Short bullet list of what landed (paths + behavior) |
| `deviations.md` | Only if implementation differs from contract — why |

## How it is checked

**Human review** of the diff + `change-log.md`, plus smoke commands:

```bash
# from repo root
yarn prettier-check
yarn lint
yarn tsc-check-client
yarn tsc-check-server
cd client && yarn test
cd ../server && yarn test
```

- [ ] Diff matches `contract.md` (or documented in `deviations.md`)
- [ ] Codegen artifacts regenerated when SDL/operations changed
- [ ] New behavior covered per `test-plan.md` (at least unit level here)
- [ ] No secrets committed; `.env` patterns respected

Pass → `agents/04_verify/`. Fail → fix in this stage.

## Shared refs

- `agents/_shared/typescript.md`
- `agents/_shared/graphql.md`
- `agents/_shared/twilio.md`
- `agents/_shared/testing.md`
- `agents/_shared/code-map.md`
