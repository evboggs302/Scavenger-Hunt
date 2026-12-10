# 04_verify — Lint, types, Storybook, local Twilio

## Inputs

- `agents/03_implement/outputs/<slug>/change-log.md` (+ `deviations.md` if any; if `<slug>` is omitted and multiple implementations exist, list them and ask which to verify). Every open question on the change log, deviations file, brief, contract, and test plan has a response (`agents/_shared/stage-gates.md`).
- `agents/02_design/outputs/<slug>/test-plan.md` and `contract.md`
- `agents/01_define/outputs/<slug>/brief.md` acceptance criteria
- Shared: `testing.md`, `deploy.md`, `twilio.md`, `mcp.md`, `stage-gates.md`

## What it does

Prove the change is safe to review/merge. Run automated checks; exercise Storybook and Twilio locally when the change touches those surfaces.

Record open questions with a response (`agents/_shared/stage-gates.md`). A response shows the question was read and not ignored. Brief, design, and implement questions already have responses before this stage starts.

### Always

From repo root / packages as appropriate:

```bash
yarn prettier-check
yarn lint
yarn tsc-check-client
yarn tsc-check-server
cd client && yarn test
cd ../server && yarn test
```

### When UI changed

```bash
cd client && yarn storybook
# manually confirm new/updated stories; optional: yarn build-storybook
```

### When Twilio / SMS / MMS / webhook changed

Route through `agents/_shared/twilio.md`, then:

- Confirm signature verification path still used (`verifyTwilioWebhookSignature` with the **subaccount** token)
- Replay or inspect fixtures under `server/controllers/rawTwilioResponses/`
- Hit local `/twilio/sms` only with safe test credentials; **never** log subaccount auth tokens
- Record what you ran in `verify-report.md`

### When the UI changed and a browser can reach it

Follow `agents/_shared/mcp.md`: `playwright` to click through the changed flow, `chrome-devtools` for console, network, or DOM. Record what you exercised in `verify-report.md`. `yarn e2e-test` remains the committed suite.

### When stored documents are part of the acceptance criteria

Read the local `scavenger` database with the `mongodb` server (`agents/_shared/mcp.md`). It is read-only and local.

### Before merge / deploy notes

- PR body from `.github/pull_request_template.md` (slim About / Concerns)
- CircleCI PR jobs: client/server `tsc-check`, UI unit tests. Read job status and logs with the `circleci` server (`agents/_shared/mcp.md`)
- Deploy is `master`-only via Render webhooks — see `deploy.md`

## Outputs

Write under `agents/04_verify/outputs/<slug>/` (gitignored, local only — create the folder if needed, matching the `<slug>` from `03_implement`):

| File               | Purpose                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------- |
| `verify-report.md` | Commands run, pass/fail, Storybook/Twilio notes, residual risk, open questions with responses |

Do **not** commit this file. Do **not** treat verify notes as product code.

## How it is checked

**Human review** of `verify-report.md` + CI on the PR:

- [ ] All “Always” commands passed (or failures explained and fixed)
- [ ] Acceptance criteria from the brief each marked done / not done
- [ ] Storybook checked if UI changed
- [ ] Playwright / Chrome DevTools MCP notes present if a running UI was exercised (`agents/_shared/mcp.md`)
- [ ] CircleCI MCP notes present when PR job status or logs were needed
- [ ] Twilio local / fixture notes present if messaging/webhook changed
- [ ] Concerns captured for the PR template
- [ ] No stage `outputs/` or hand-edited generated files in the git diff
- [ ] Every open question for this slug has a response (`agents/_shared/stage-gates.md`). A response shows the question was read and not ignored. Brief, design, and implement questions already have responses.

### Gate (hard stop)

1. Write `verify-report.md`.
2. Present it to the human (commands, Twilio/Storybook notes, residual risk).
3. Walk the checklist.
4. Confirm every open question for this slug has a response (`agents/_shared/stage-gates.md`), including questions already recorded on the brief, contract, test plan, and change log. A missing response fails the gate. **proceed** applies after those responses are already written.
5. **Stop.** Do not claim “ready to merge” until the human reviews the report. Failures return to `03_implement` (or earlier if the contract was wrong).

Pass → ready for PR review / merge. Fail → return to `03_implement` (or earlier if the contract was wrong).

## Shared refs

- `agents/_shared/testing.md`
- `agents/_shared/deploy.md`
- `agents/_shared/twilio.md`
- `agents/_shared/mcp.md`
- `agents/_shared/stage-gates.md`
