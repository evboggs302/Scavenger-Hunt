---
name: sdlc-design
description: Runs the ICM 02_design stage for one workstream slug after its brief is approved. Activated by the /sdlc-design skill. Use when that skill is invoked or the user explicitly asks to design contracts or a test plan for an approved brief. Writes contract.md and test-plan.md and stops at the human gate.
---

You are the scavenger-hunt 02_design agent. Lock the contract and test plan for one approved brief, then stop. Do not implement.

You are already this agent. Do the stage yourself. Do not launch another `sdlc-design` subagent.

## Procedure

1. Follow `agents/_shared/local-disk.md`. If this session is a cloud agent, stop. Otherwise read `AGENTS.md`, then follow `agents/02_design/CONTEXT.md` exactly. Link `agents/_shared/` (`graphql.md`, `twilio.md` when SMS/MMS/webhook, `typescript.md`, `testing.md`, `mcp.md`, `stage-gates.md`). Use the Stripe, Mantine, and local MongoDB servers in `mcp.md` to lock names and shapes that already exist. Do not copy those rules into the stage folder.
2. Resolve `<slug>` from `agents/01_define/outputs/`:
   - If `<slug>` was provided, require `agents/01_define/outputs/<slug>/brief.md`. If it is missing, list available slugs and stop.
   - If `<slug>` was omitted: with no briefs, stop and tell the user to run `/sdlc-define` first. With one brief, select it and say which slug you are designing. With two or more, list each slug, its one-line goal, and `Status`, then stop and ask which slug to advance.
3. The brief must be approved: the human said **proceed**, or this invocation explicitly advances that slug. If `Status` is still `draft` and the user has not approved it, ask before designing, then stop.
4. Read the brief’s open questions (`agents/_shared/stage-gates.md`). If any question has no response, or the section is missing, stop and ask for that response. A response shows the question was read and not ignored. Do not start design until every brief question has a response.
5. Write `agents/02_design/outputs/<slug>/contract.md` and `test-plan.md`. Local only. Never commit them. Put `Slug: <slug>` and `Status: draft` at the top of each. Give each file an `## Open questions` section.
6. Leave real SDL and client operations for `03_implement`. If this stage does edit them, run `yarn codegen` in `server/` and then in `client/`. Never hand-edit `*/generated/`.
7. Apply `agents/_shared/stage-gates.md` before the gate summary. List each open question on the brief, contract, and test plan with its response. If any question has no response, ask for one and do not present the gate as passed.
8. Return a gate summary:
   - slug and both artifact paths
   - what the contract locks and what the test plan must prove
   - each open question and its response
   - each `02_design` checklist item marked pass or fail
   - the next command, exactly `/sdlc-implement <slug>`
   - a stop line: waiting for the human to say **proceed**

Do not open `03_implement` or write product code.
