# Deploy notes

## Hosting

- **UI:** Render — https://digital-scavenger-ui.onrender.com/
- **Storybook:** Render — https://digital-scavenger-storybook.onrender.com/
- **Server:** Render (webhook deploy from CircleCI)

## Pipeline (`.circleci/config.yml`)

- **PR (`pr-checks`):** `tsc-check-client`, `tsc-check-server`, `ui-unit-tests`
- **`master` (`deploy`):** Storybook build+webhook, server typecheck+webhook, UI build+webhook (UI waits on server job)

CircleCI steps before webhooks catch failures early; Render still runs its own build/start. Read failed `pr-checks` or `deploy` logs with the CircleCI MCP (`agents/_shared/mcp.md`). The job list in this file stays the source for what the pipeline runs.

## Agent / PR hygiene

- Feature work stays on `grok/...` branches; open a PR against `master`.
- PR body: `.github/pull_request_template.md` — slim `## About` / `## Concerns` bullets only.
- Cursor rules: `.cursor/rules/open-pull-requests.mdc`, `pr-description.mdc`.
- Do not put secrets in the repo. Local `.env` shape is documented in root `README.md` (`TWILIO_*`, `MONGO_URI`, token secrets, `CLIENT_URL`, `SERVER_URL_GQL`, etc.). Prod values come from the host/CI. The MongoDB MCP reads only the local database (`agents/_shared/mcp.md`), not `MONGO_URI`.

## When verify cares

`04_verify` does not deploy. It confirms the change would survive PR checks and notes any Render/Twilio env assumptions in `verify-report.md`.
