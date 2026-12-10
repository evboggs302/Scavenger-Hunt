# Code map — catalog / contract / factory / product

Orientation only. **Product code stays in `client/` and `server/`.** This file classifies important paths so agents know what kind of thing they are touching. No runtime imports depend on this map.

## Legend

| Kind         | Meaning                                                                                       |
| ------------ | --------------------------------------------------------------------------------------------- |
| **catalog**  | Stable reference knowledge: domain list, fixtures, diagrams, agent docs                       |
| **contract** | Interfaces others implement against: GraphQL SDL, client operations, REST webhook shapes      |
| **factory**  | Generators / scaffolds that emit code or artifacts: codegen configs, CI, Storybook/Vite build |
| **product**  | Running application behavior: UI, resolvers, models, Twilio/Stripe actions                    |

---

## Catalog

| Path                                           | Notes                                                    |
| ---------------------------------------------- | -------------------------------------------------------- |
| `AGENTS.md`                                    | Root agent router                                        |
| `agents/_shared/mcp.md`                        | When to use each MCP server                              |
| `.cursor/mcp.json`                             | Project MCP server list                                  |
| `agents/**`                                    | ICM stages, shared rules, walk-test                      |
| `.cursor/skills/sdlc-*`                        | Slash commands that activate `.cursor/agents/sdlc-*`     |
| `.cursor/agents/sdlc-*`                        | One subagent per ICM stage; each stops at its human gate |
| `README.md`                                    | Human local-dev guide                                    |
| `system-diagram.png`                           | Architecture overview                                    |
| `server/controllers/rawTwilioResponses/`       | Sample Twilio SMS/MMS payloads                           |
| `client/ui-test-results/TEST_RESULS_README.md` | Test result notes                                        |
| `.github/pull_request_template.md`             | PR contract for humans                                   |
| `.cursor/rules/`                               | PR hygiene and MCP usage rules                           |

## Contract

| Path                                      | Notes                                |
| ----------------------------------------- | ------------------------------------ |
| `server/graphql/*.graphql`                | Canonical GraphQL SDL                |
| `server/graphql.schema.json`              | Introspection / lint schema          |
| `client/graphql.schema.json`              | Client-side schema artifact          |
| `client/src/graphql/**/*.graphql`         | Typed operations + fragments         |
| `server/types/ApolloServerContextType.ts` | Resolver context typing              |
| `apollo.config.json`                      | Apollo tooling pointers              |
| Twilio webhook: `POST /twilio/sms`        | Inbound messaging contract (Express) |

## Factory

| Path                                          | Notes                            |
| --------------------------------------------- | -------------------------------- |
| `server/codegen.ts` / `client/codegen.ts`     | GraphQL Code Generator           |
| `server/generated/` / `client/src/generated/` | **Generated** — do not hand-edit |
| `client/.storybook/`                          | Storybook factory/config         |
| `client/vite` config + plugins                | App/Storybook bundling           |
| `.circleci/config.yml`                        | CI + Render deploy triggers      |
| Root `eslint.config.js`, Prettier, Husky      | Quality factories                |
| `client/msw/`                                 | Test double factory for GraphQL  |

## Product

| Path                                       | Notes                                                              |
| ------------------------------------------ | ------------------------------------------------------------------ |
| `client/src/features/*`                    | Domain UI (auth, hunts, clues, teams, responses, results, account) |
| `client/src/pages/*`                       | Route-level screens                                                |
| `client/src/routes/`                       | React Router objects                                               |
| `client/src/lib/`                          | Shared UI primitives                                               |
| `client/src/apolloClient/`                 | Apollo links/client                                                |
| `client/playwright/`                       | E2E product checks                                                 |
| `server/server_gql.ts`                     | Apollo HTTP/WS + Twilio route                                      |
| `server/server_rest.ts`                    | Legacy/alternate REST surface                                      |
| `server/resolvers/**`                      | GraphQL resolvers                                                  |
| `server/models/**`                         | Mongoose models                                                    |
| `server/controllers/responseController.ts` | Inbound SMS/MMS persistence                                        |
| `server/utils/twilioActions/**`            | Twilio side effects                                                |
| `server/utils/stripeActions/**`            | Stripe side effects                                                |
| `server/utils/authz/**`                    | Authorization helpers                                              |

When unsure: if it ships user-visible or API behavior → **product**; if it defines shape → **contract**; if it generates or gates → **factory**; if it only teaches/orients → **catalog**.
