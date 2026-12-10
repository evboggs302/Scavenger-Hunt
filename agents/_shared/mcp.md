# MCP servers

Servers are configured in `.cursor/mcp.json`. When a task touches one of these systems and that server is connected, use it. Look up the API, component, job, or local documents instead of recalling them.

If a server still needs sign-in, say so and continue from the repo. Do not put tokens or connection strings in stage outputs.

| Server            | Use it when                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `stripe`          | Billing, Checkout, customers, webhooks, or `server/utils/stripeActions`. Sign in with Stripe OAuth the first time.                               |
| `mantine`         | A task that uses Mantine components. Look up docs, props, and examples. Existing client UI is MUI — follow `typescript.md` for those features.   |
| `chrome-devtools` | You need the console, network, or DOM of a live Chrome window.                                                                                   |
| `playwright`      | You need to click through a running UI the way a user would. The committed suite stays `yarn e2e-test` in `client/playwright/`.                  |
| `circleci`        | You need this project's job status or logs. What the pipeline runs is still `.circleci/config.yml` and `deploy.md`. Sign in with CircleCI OAuth. |
| `mongodb`         | You need to read the local `scavenger` database at `127.0.0.1:27017`. The server is read-only. Schema changes still go through Mongoose models.  |

`mongodb` talks only to that local server. It does not use Atlas or `MONGO_URI`.

## By stage

- **01_define:** Use a server to name a real surface or constraint (a Stripe object, a Mantine component, a local collection, a failed job). The brief still has no API shapes or implementation plans.
- **02_design:** Use `stripe`, `mantine`, and `mongodb` to lock names and shapes that already exist. The contract still follows `graphql.md`.
- **03_implement:** Use `stripe` and `mantine` while writing that code. Use `mongodb` to compare local documents with the model. Use `playwright` or `chrome-devtools` when the running UI is part of finishing the change.
- **04_verify:** Use `playwright` and `chrome-devtools` on changed UI. Use `circleci` for PR job results. Use `mongodb` when an acceptance criterion depends on stored documents. Record what you ran in `verify-report.md`.

Chrome DevTools and Playwright need a current Chrome install. The first `npx` start needs a network fetch.
