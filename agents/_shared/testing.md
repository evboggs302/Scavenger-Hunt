# Testing expectations

## Client (`client/`)

| Kind             | Command           | Notes                                                 |
| ---------------- | ----------------- | ----------------------------------------------------- |
| Unit / component | `yarn test`       | Vitest + Testing Library; setup in `src/test/`        |
| Watch            | `yarn test:watch` |                                                       |
| E2E              | `yarn e2e-test`   | Playwright (`playwright/`); heavier, optional locally |
| Storybook        | `yarn storybook`  | Stories colocated under `features/*/stories`          |
| Types            | `yarn tsc-check`  |                                                       |

- Prefer testing behavior through features with MSW (`client/msw/handlers`) over mocking Apollo internals.
- Add/update stories for new interactive UI.
- Snapshots exist in places — update deliberately, do not delete to silence failures.

## Server (`server/`)

| Kind  | Command          | Notes                                 |
| ----- | ---------------- | ------------------------------------- |
| Unit  | `yarn test`      | Vitest under `server/test/__tests__/` |
| Types | `yarn tsc-check` |                                       |

- Cover authz, transforms, Twilio signature, and pure analytics helpers when touched.
- Prefer focused unit tests over full HTTP harness unless the change is middleware/routing.

## Root gates (also CI-ish)

```bash
yarn prettier-check
yarn lint
yarn tsc-check-client
yarn tsc-check-server
```

CircleCI `pr-checks`: client/server typecheck + UI unit tests. E2E is not required on every PR today. Read job status and logs with the CircleCI MCP (`agents/_shared/mcp.md`).

## Connected tools

When the servers in `agents/_shared/mcp.md` are available:

- `playwright` clicks through a running UI. `yarn e2e-test` remains the committed suite.
- `chrome-devtools` inspects console, network, and DOM on a live Chrome window.
- `mongodb` reads the local `scavenger` database when a test or acceptance check depends on stored documents. It is read-only.

## Stage mapping

- **03_implement:** write the tests named in `test-plan.md`
- **04_verify:** run the suite and record results in `verify-report.md`; include Twilio fixture / signature checks when messaging or `/twilio/sms` changed
- Stage checklists are hard stops: show artifacts and wait for human **proceed** before the next stage. Every open question for the slug needs a response first (`agents/_shared/stage-gates.md`). A response shows the question was read and not ignored.
