# 02_design — API / schema / UI contracts

## Inputs

- `agents/01_define/outputs/brief.md` (required)
- Current GraphQL SDL: `server/graphql/*.graphql`
- Related client operations under `client/src/graphql/`
- Shared rules: `agents/_shared/graphql.md`, `twilio.md` (if SMS/MMS), `typescript.md`

## What it does

Lock the contract before code. Prefer editing or proposing SDL / operation shapes over inventing parallel docs.

Decide and write down:

- GraphQL types, fields, inputs, mutations/queries/subscriptions touched
- REST/Twilio webhook behavior if relevant (`/twilio/sms` pipeline)
- UI surfaces (page/feature/Storybook story) and user-visible states
- Data model notes (Mongoose collections) when schema shape changes
- Error / authz expectations
- Test plan sketch (unit / Storybook / e2e / Twilio local)

Do **not** implement resolvers or React components here unless a tiny contract file is the deliverable (e.g. new `.graphql` stub agreed in review).

## Outputs

Write under `agents/02_design/outputs/` (gitignored, local only — create the folder if needed):

| File | Purpose |
| --- | --- |
| `contract.md` | Schema/API/UI contract + authz + errors |
| `test-plan.md` | What `03`/`04` must prove |

Optional: draft `.graphql` snippets pasted into `contract.md` (landed for real in `03_implement`).

## How it is checked

**Human review** of `contract.md` + `test-plan.md`:

- [ ] Every acceptance criterion from the brief maps to a contract item
- [ ] GraphQL names match repo conventions (`agents/_shared/graphql.md`)
- [ ] Twilio/billing side effects called out when messages are sent
- [ ] UI states listed (loading / empty / error / success) where UI changes
- [ ] Test plan is runnable with existing scripts

Pass → `agents/03_implement/`. Fail → revise contract; do not code yet.

## Shared refs

- `agents/_shared/graphql.md`
- `agents/_shared/twilio.md`
- `agents/_shared/typescript.md`
- `agents/_shared/testing.md`
