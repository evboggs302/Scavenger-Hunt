# Scavenger Hunt [![CircleCI](https://dl.circleci.com/status-badge/img/circleci/KaPY5DRacCDokmFK4eGLRe/TaQGeiEsqhUYuNcoDGRjDZ/tree/master.svg?style=svg)](https://dl.circleci.com/status-badge/redirect/circleci/KaPY5DRacCDokmFK4eGLRe/TaQGeiEsqhUYuNcoDGRjDZ/tree/master)

This repo will eventually hold a scavenger hunt app that will utilize the Twilio texting service.

### Production Links

Application: https://digital-scavenger-ui.onrender.com/

Storybook: https://digital-scavenger-storybook.onrender.com/

### System Overview

![sysytem-overview](system-diagram.png)
_\*Created via [eraser.io](https://www.eraser.io/)._

### Agentic SDLC Workflow

Feature and bug work follows a four-stage, human-gated SDLC defined in `AGENTS.md` and `agents/`:

| Stage        | Slash Skill                     | Folder                 | Outputs (`outputs/<slug>/`)                                                            |
| ------------ | ------------------------------- | ---------------------- | -------------------------------------------------------------------------------------- |
| 1. Define    | `/sdlc-define [slug] <request>` | `agents/01_define/`    | `brief.md` (optional `notes.md`)                                                       |
| 2. Design    | `/sdlc-design [slug]`           | `agents/02_design/`    | `contract.md`, `test-plan.md`                                                          |
| 3. Implement | `/sdlc-implement [slug]`        | `agents/03_implement/` | Product code in `client/` & `server/`, plus `change-log.md` (optional `deviations.md`) |
| 4. Verify    | `/sdlc-verify [slug]`           | `agents/04_verify/`    | `verify-report.md`                                                                     |

#### How it works

1. **Workstream slugs:** Each feature or bug gets a concise kebab-case `<slug>` (e.g. `twilio-inbound-server`). Stage artifacts are written to `agents/<stage>/outputs/<slug>/` (gitignored, local only), allowing multiple workstreams to coexist without clobbering each other.
2. **Slash skills (`.cursor/skills/sdlc-*/`):** each skill activates the matching subagent in `.cursor/agents/sdlc-*.md`. That agent runs the stage in its own context and stops at the human gate.
   - Start with `/sdlc-define <request>` (or `/sdlc-define <slug> <request>` to pick or revise a specific slug).
   - Advance with `/sdlc-design <slug>`, `/sdlc-implement <slug>`, and `/sdlc-verify <slug>`.
   - If you omit `<slug>` on design, implement, or verify, the agent inspects the prior stage's `outputs/` — auto-selecting when only one workstream exists, or listing all available slugs and asking which one to advance when multiple exist.
3. **Hard gates between stages:** Stages advance forward only (`01_define` → `02_design` → `03_implement` → `04_verify`). At the end of each stage, the agent presents its artifacts, walks the stage checklist, and stops. The next stage starts after a human reviews the outputs, explicitly says **proceed**, and every open question for that slug already has a response. A response shows the question was read and not ignored. The rule is `agents/_shared/stage-gates.md`.
4. **Shared rules:** Cross-cutting conventions (TypeScript, GraphQL/codegen, Twilio webhook security, testing, deploy, MCP servers, stage gates, and code map) live once in `agents/_shared/` and are referenced by each stage rather than duplicated. Which MCP to use is `agents/_shared/mcp.md`; the server list is `.cursor/mcp.json`. Stage gates are `agents/_shared/stage-gates.md`.

### Local Development - Getting Started

- Install root dependencies

      yarn install

- Configure pre-commit checks

  _\*This only has to be run once after cloning the repo._

      yarn prepare

### Local Development - `/client`

- Install client dependencies

      yarn install

- To start the storybook server locally:

      yarn storybook

- To run the app in the development mode:<br />

      yarn start

  _Open [http://localhost:3000](http://localhost:3000) to view it in the browser.
  The page will reload with edits. You will also see any lint errors in the console._

- To start the test suite:

      yarn test

### Local Development - `/server`

From the terminal in your local project:

1.  Make sure the `MONGO_URI` value in your .env file is accurate, then install dependencies

         yarn install

2.  Go to the `/server/` dir, run this command:

         yarn dev

After the server is running, do the following from inside Postman:

1. Create a collection. This will allow you to store and use collection variables
2. make sure the below variables are set:

   - `baseURL` -- I have 2 of these I toggle between. One for `localhost` and one for my deployed server in prod
   - `authToken` -- This will start out as empty

3. Create a new query in the collection
4. In the query input field, simply put `{{baseURL}}`
5. On the "Authorization" tab for that query, make the below selections:

   - Type: `Bearer Token`
   - Token: `{{authToken}}`

6. You must run the `login` mutation first. Copy the token value from the response object.
7. Go back to your collection's variables. Paste the copied token value into the field for the `authToken` variable.
8. Run any query or mutation as you please!!!

### Example `.env` content

```txt
TWILIO_ACCT_SID=< provided by Twilio >
TWILIO_AUTH_TOKEN=< provided by Twilio >

# FOR LOCAL DEV ONLY - PROD VALUES SET VIA CI PIPELINE
CLIENT_URL=http://localhost:< port >
SERVER_URL_GQL=http://localhost:< port >/graphql
MONGO_URI=< constructed with MongoDB details >

SESSION_SECRET=< randomly button smash a long value >
PORT=< 5 digit number >

ACCESS_TOKEN_SECRET=< randomly button smash a long value >
ACCESS_TOKEN_DURATION=1d
```
