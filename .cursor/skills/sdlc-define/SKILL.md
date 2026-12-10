---
name: sdlc-define
description: Activate the sdlc-define subagent to start or revise the ICM 01_define stage for a new feature or bug, scoped by workstream slug. Use when the user runs /sdlc-define or asks to define, brief, or clarify a feature or bug before design.
disable-model-invocation: true
---

# sdlc-define

This skill activates the `sdlc-define` subagent (`.cursor/agents/sdlc-define.md`). That agent writes the brief and stops at the human gate.

## Where it runs

Run this on the human's computer, in the checkout they have open. Follow `agents/_shared/local-disk.md`. If this session is a cloud agent, stop. Do not launch a subagent and do not write `agents/*/outputs`. Tell the human to run `/sdlc-define` in the local IDE.

## Invocation

- `/sdlc-define <request>` — the agent derives a kebab-case `<slug>`.
- `/sdlc-define <slug> <request>` — the agent uses the explicit `<slug>`.

## If you are already the sdlc-define subagent

Follow `.cursor/agents/sdlc-define.md` and `agents/_shared/mcp.md`. Do not launch another subagent.

## Otherwise

Launch exactly one `sdlc-define` subagent with the Task tool:

- `subagent_type`: `sdlc-define`
- `run_in_background`: false
- `description`: `SDLC define`
- `prompt`: the user's full message, the workspace root absolute path, and this line: "You are already the sdlc-define agent. Do this stage yourself. Do not launch another subagent. Follow agents/\_shared/mcp.md and use the matching MCP when the work touches that system."

Do not write `brief.md` yourself before the subagent returns.

If `sdlc-define` is not an available subagent type, read `.cursor/agents/sdlc-define.md` and follow it in this conversation.

When the stage finishes, relay its gate summary (slug, artifact path, brief, each open question and its response, checklist, next command) and stop. Do not open `02_design`. A question with no response means the gate has not passed. A response shows the question was read and not ignored.
