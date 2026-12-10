---
name: sdlc-implement
description: Activate the sdlc-implement subagent to run the ICM 03_implement stage for a workstream slug after its contract is approved. Use when the user runs /sdlc-implement or asks to implement against an approved 02_design contract.
disable-model-invocation: true
---

# sdlc-implement

This skill activates the `sdlc-implement` subagent (`.cursor/agents/sdlc-implement.md`). That agent lands code and tests and stops at the human gate.

## Where it runs

Run this on the human's computer, in the checkout they have open. Follow `agents/_shared/local-disk.md`. If this session is a cloud agent, stop. Do not launch a subagent and do not write `agents/*/outputs`. Tell the human to run `/sdlc-implement` in the local IDE.

## Invocation

- `/sdlc-implement <slug>` — implement that workstream.
- `/sdlc-implement` — the agent discovers workstreams under `agents/02_design/outputs/`.

## If you are already the sdlc-implement subagent

Follow `.cursor/agents/sdlc-implement.md` and `agents/_shared/mcp.md`. Do not launch another subagent.

## Otherwise

Launch exactly one `sdlc-implement` subagent with the Task tool:

- `subagent_type`: `sdlc-implement`
- `run_in_background`: false
- `description`: `SDLC implement`
- `prompt`: the user's full message, the workspace root absolute path, and this line: "You are already the sdlc-implement agent. Do this stage yourself. Do not launch another subagent. Follow agents/\_shared/mcp.md and use the matching MCP when the work touches that system."

Do not edit product code yourself before the subagent returns.

If `sdlc-implement` is not an available subagent type, read `.cursor/agents/sdlc-implement.md` and follow it in this conversation.

When the stage finishes, relay its gate summary (slug, diff summary, change log, each open question and its response, smoke results, checklist, next command) and stop. Do not open `04_verify`. A question with no response means the gate has not passed. A response shows the question was read and not ignored.
