# 03_implement — Code + tests

## Inputs

- `agents/01_define/outputs/<slug>/brief.md` (approved, and every open question on it has a response per `agents/_shared/stage-gates.md`)
- `agents/02_design/outputs/<slug>/contract.md` and `test-plan.md` (approved, and every open question on them has a response; if `<slug>` is omitted and multiple designs exist, list them and ask which to advance)
- Shared rules: `typescript.md`, `graphql.md`, `twilio.md`, `testing.md`, `mcp.md`, `stage-gates.md`
- Product trees: `client/`, `server/` (see `code-map.md`)

## What it does

Implement the approved contract and the tests the plan requires. Stay inside the contract. New scope → go back to `01_define` / `02_design`.

Typical order:

1. Server SDL in `server/graphql/` → **`cd server && yarn codegen`**
2. Resolvers / models / Twilio utils as needed (Twilio/webhook work: follow `agents/_shared/twilio.md`)
3. Client operations in `client/src/graphql/` → **`cd client && yarn codegen`**
4. Feature UI under `client/src/features/<domain>/` or pages under `client/src/pages/`
5. Unit tests (Vitest), Storybook stories when UI is user-facing
6. MSW handlers if client tests need GraphQL fixtures

Use the matching server in `agents/_shared/mcp.md` while writing Stripe or Mantine code, when comparing local documents to a Mongoose model, and when the running UI is part of finishing the change (`playwright`, `chrome-devtools`).

Record open questions with a response (`agents/_shared/stage-gates.md`). A response shows the question was read and not ignored. Brief and design questions already have responses before this stage starts.

### Codegen discipline (required)

Whenever SDL or client operations change in this stage:

1. `cd server && yarn codegen`
2. Then `cd client && yarn codegen`

Never hand-edit `server/generated/` or `client/src/generated/`. Committing stale generated files is a common failure mode — regenerate before smoke checks.

### Twilio / webhook

If inbound SMS/MMS, signature verification, or `/twilio/sms` changes: follow `agents/_shared/twilio.md` (subaccount signature verify; never log tokens). Local fixture checks land in `04_verify`.

## Outputs

- Code + tests in `client/` and/or `server/` (the product)
- Write under `agents/03_implement/outputs/<slug>/` (gitignored, local only — create the folder if needed, matching the `<slug>` from `02_design`):

| File            | Purpose                                                                                                              |
| --------------- | -------------------------------------------------------------------------------------------------------------------- |
| `change-log.md` | Short bullet list of what landed (paths + behavior), plus open questions with responses                              |
| `deviations.md` | Only if implementation differs from contract — why. When the file exists, it includes open questions with responses. |

Do **not** commit stage `outputs/`. Do **not** put briefs or contracts into product trees.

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
- [ ] Codegen run in `server/` then `client/` when SDL/operations changed; generated trees not hand-edited
- [ ] New behavior covered per `test-plan.md` (at least unit level here)
- [ ] No secrets committed; `.env` patterns respected
- [ ] Twilio changes respect signature verification and token logging rules
- [ ] Matching MCP used for Stripe, Mantine, local documents, or the running UI when the change touches them (`agents/_shared/mcp.md`)
- [ ] Every open question for this slug has a response (`agents/_shared/stage-gates.md`). A response shows the question was read and not ignored. Brief and design questions already have responses.

### Gate (hard stop)

1. Finish smoke commands and write `change-log.md` (+ `deviations.md` if needed).
2. Present the diff summary and `change-log.md` to the human.
3. Walk the checklist.
4. Confirm every open question for this slug has a response (`agents/_shared/stage-gates.md`), including questions already recorded on the brief, contract, and test plan. A missing response fails the gate. **proceed** applies after those responses are already written.
5. **Stop.** Do not open `04_verify` until the human says **proceed**.

Pass → `agents/04_verify/`. Fail → fix in this stage.

## Shared refs

- `agents/_shared/typescript.md`
- `agents/_shared/graphql.md`
- `agents/_shared/twilio.md`
- `agents/_shared/testing.md`
- `agents/_shared/code-map.md`
- `agents/_shared/mcp.md`
- `agents/_shared/stage-gates.md`
