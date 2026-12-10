# Scavenger Hunt — Agent routing

Short map only. Do not dump long rules here. Follow numbered stages; read `_shared/` when a stage points at it.

## Where we are

Full-stack TypeScript scavenger-hunt app:

| Area           | Path         | Role                                                   |
| -------------- | ------------ | ------------------------------------------------------ |
| React/Vite UI  | `client/`    | Hunt dashboard, auth, Storybook, Vitest, Playwright    |
| Apollo + Mongo | `server/`    | GraphQL schema/resolvers, Twilio SMS/MMS, Stripe       |
| CI / deploy    | `.circleci/` | PR typecheck + unit tests; `master` deploys to Render  |
| Agent workflow | `agents/`    | ICM stages + shared rules (this file routes you there) |

Prod: UI + Storybook on Render. Local setup: root `README.md`.

## Where everything lives

- **Product code (do not rearrange):** `client/src/`, `server/`
- **GraphQL contracts:** `server/graphql/*.graphql` → codegen → `*/generated/`
- **Client operations:** `client/src/graphql/{queries,mutations,fragments,subscriptions}/`
- **Twilio ingress:** `server/server_gql.ts` (`/twilio/sms`), `server/controllers/responseController.ts`, `server/utils/twilioActions/`
- **Stable agent rules:** `agents/_shared/`
- **Code orientation map:** `agents/_shared/code-map.md` (catalog / contract / factory / product)
- **MCP usage:** `agents/_shared/mcp.md` (servers in `.cursor/mcp.json`)
- **Stage gates:** `agents/_shared/stage-gates.md` (human **proceed**, plus a response on every open question)
- **Local disk:** `agents/_shared/local-disk.md` (SDLC slash skills run in the human's checkout, not on a cloud agent)
- **Slash entry points:** `.cursor/skills/sdlc-{define,design,implement,verify}/` activate `.cursor/agents/sdlc-{define,design,implement,verify}.md`, which follow the matching stage `CONTEXT.md`
- **Slug status:** `/sdlc-status` or `yarn sdlc-status` reads every worktree’s `agents/*/outputs/<slug>/` and prints status. It does not commit those files or advance a stage.

## Where to go for a given task

| Task                                        | Start here                                        |
| ------------------------------------------- | ------------------------------------------------- |
| New feature or bug                          | `agents/01_define/` then advance stages in order  |
| API / schema / UI contract only             | `agents/02_design/` (requires `01_define` brief)  |
| Implementation + tests                      | `agents/03_implement/`                            |
| Lint, types, Storybook, Twilio checks       | `agents/04_verify/`                               |
| Conventions (TS, GQL, Twilio, test, deploy) | `agents/_shared/` — never copy into stage folders |
| Stripe, Mantine, browser, CircleCI, Mongo   | `agents/_shared/mcp.md`                           |
| “What is this file?”                        | `agents/_shared/code-map.md`                      |
| Human orientation check                     | `agents/walk-test.md`                             |
| Status of a workstream slug                 | `/sdlc-status` (`yarn sdlc-status`)               |

## How to use the stages

1. **One job per folder.** Stay in the current stage until its outputs exist and pass its check.
2. **Read then write.** Each `CONTEXT.md` lists inputs → work → outputs → how it is checked.
3. **Write artifacts into that stage’s `outputs/<slug>/`** (gitignored, on the human's computer; one kebab-case `<slug>` per workstream so multiple defines/workstreams can coexist). Create the folder if missing. Run the SDLC slash skills in that local checkout (`agents/_shared/local-disk.md`). A cloud agent does not write those outputs. Product code lands only in `client/` and `server/` (or a new service approved in `02_design`). Never commit stage outputs or hand-edit `*/generated/`.
4. **Advance only forward:** `01_define` → `02_design` → `03_implement` → `04_verify`. Never skip define/design to “just build.”
5. **Gates are real.** When a stage’s checklist is done, stop, show the artifacts, and wait for an explicit human “proceed” before opening the next stage. Proceed only after every open question for that slug has a response (`agents/_shared/stage-gates.md`). A response shows the question was read and not ignored.
6. **Point at `_shared/`; do not duplicate it.** If a rule changes, edit `_shared/` once.
7. **Keep root thin.** Update this file only when paths or stage names change.

Fresh agent checklist: read this file → open the matching stage `CONTEXT.md` → follow its inputs/outputs → consult `_shared/` when linked → stop at the gate.
