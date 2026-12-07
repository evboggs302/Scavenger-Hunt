# 04_verify — Lint, types, Storybook, local Twilio

## Inputs

- `agents/03_implement/outputs/change-log.md` (+ `deviations.md` if any)
- `agents/02_design/outputs/test-plan.md`
- `agents/01_define/outputs/brief.md` acceptance criteria
- Shared: `testing.md`, `deploy.md`, `twilio.md`

## What it does

Prove the change is safe to review/merge. Run automated checks; exercise Storybook and Twilio locally when the change touches those surfaces.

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

- Confirm signature verification path still used (`verifyTwilioWebhookSignature`)
- Replay or inspect fixtures under `server/controllers/rawTwilioResponses/`
- Hit local `/twilio/sms` only with safe test credentials; never log subaccount auth tokens
- See `agents/_shared/twilio.md`

### Before merge / deploy notes

- PR body from `.github/pull_request_template.md` (slim About / Concerns)
- CircleCI PR jobs: client/server `tsc-check`, UI unit tests
- Deploy is `master`-only via Render webhooks — see `deploy.md`

## Outputs

Write under `agents/04_verify/outputs/` (gitignored, local only — create the folder if needed):

| File | Purpose |
| --- | --- |
| `verify-report.md` | Commands run, pass/fail, Storybook/Twilio notes, residual risk |

## How it is checked

**Human review** of `verify-report.md` + CI on the PR:

- [ ] All “Always” commands passed (or failures explained and fixed)
- [ ] Acceptance criteria from the brief each marked done / not done
- [ ] Storybook checked if UI changed
- [ ] Twilio local notes present if messaging/webhook changed
- [ ] Concerns captured for the PR template

Pass → ready for PR review / merge. Fail → return to `03_implement` (or earlier if the contract was wrong).

## Shared refs

- `agents/_shared/testing.md`
- `agents/_shared/deploy.md`
- `agents/_shared/twilio.md`
