# 02_design — API / schema / UI contracts

## Inputs

- `agents/01_define/outputs/<slug>/brief.md` (required; must already be human-approved, and every open question on it has a response per `agents/_shared/stage-gates.md`; if `<slug>` is omitted and multiple briefs exist, list them and ask which to advance)
- Current GraphQL SDL: `server/graphql/*.graphql`
- Related client operations under `client/src/graphql/`
- Shared rules: `agents/_shared/graphql.md`, `twilio.md` (if SMS/MMS/webhook), `typescript.md`, `mcp.md`, `stage-gates.md`

## What it does

Lock the contract before code. Prefer editing or proposing SDL / operation shapes over inventing parallel docs.

Decide and write down:

- GraphQL types, fields, inputs, mutations/queries/subscriptions touched
- REST/Twilio webhook behavior if relevant (`/twilio/sms` pipeline) — read `agents/_shared/twilio.md` first
- UI surfaces (page/feature/Storybook story) and user-visible states
- Data model notes (Mongoose collections) when schema shape changes. Read local documents with the `mongodb` server in `agents/_shared/mcp.md` (local, read-only).
- Stripe or Mantine names and shapes, looked up with the matching server in `agents/_shared/mcp.md`
- Error / authz expectations
- Test plan sketch (unit / Storybook / e2e / Twilio local fixtures)
- Open questions, each with a response (`agents/_shared/stage-gates.md`). A response shows the question was read and not ignored. The brief’s questions already have responses before this stage starts.

Do **not** implement resolvers or React components here unless a tiny contract file is the deliverable (e.g. new `.graphql` stub agreed in review).

Do **not** paste long `_shared/` rules into this folder — link them.

### Codegen discipline (contract stage)

If this stage lands or edits real SDL / client operations (rare; usually deferred to `03`):

1. `cd server && yarn codegen`
2. Then `cd client && yarn codegen`

Never hand-edit `server/generated/` or `client/src/generated/`. Stale generated files are a common failure mode — full regeneration belongs with implementation in `03` whenever SDL or operations change.

## Outputs

Write under `agents/02_design/outputs/<slug>/` (gitignored, local only — create the folder if needed, matching the `<slug>` from `01_define`):

| File           | Purpose                                                                 |
| -------------- | ----------------------------------------------------------------------- |
| `contract.md`  | Schema/API/UI contract + authz + errors + open questions with responses |
| `test-plan.md` | What `03`/`04` must prove, plus open questions with responses           |

Optional: draft `.graphql` snippets pasted into `contract.md` (landed for real in `03_implement`).

Do **not** commit these files. Product code still lands only in `client/` / `server/` during `03`.

## How it is checked

**Human review** of `contract.md` + `test-plan.md`:

- [ ] Every acceptance criterion from the brief maps to a contract item
- [ ] GraphQL names match repo conventions (`agents/_shared/graphql.md`)
- [ ] Twilio/billing side effects called out when messages or `/twilio/sms` behavior change (signature verify + never log tokens)
- [ ] UI states listed (loading / empty / error / success) where UI changes
- [ ] Test plan is runnable with existing scripts (include Twilio fixture checks when messaging changes)
- [ ] No implementation digression (algorithms, component trees, copy-pasted shared rules)
- [ ] Stripe, Mantine, and local MongoDB shapes looked up with the matching MCP when the contract touches them (`agents/_shared/mcp.md`)
- [ ] Every open question for this slug has a response (`agents/_shared/stage-gates.md`). A response shows the question was read and not ignored. The brief’s questions already have responses.

### Gate (hard stop)

1. Write the outputs above.
2. Present `contract.md` and `test-plan.md` to the human.
3. Walk the checklist.
4. Confirm every open question for this slug has a response (`agents/_shared/stage-gates.md`), including questions already recorded on the brief. A missing response fails the gate. **proceed** applies after those responses are already written.
5. **Stop.** Do not open `03_implement` or write product code until the human says **proceed**.

Pass → `agents/03_implement/`. Fail → revise contract; do not code yet.

## Shared refs

- `agents/_shared/graphql.md`
- `agents/_shared/twilio.md`
- `agents/_shared/typescript.md`
- `agents/_shared/testing.md`
- `agents/_shared/mcp.md`
- `agents/_shared/stage-gates.md`
