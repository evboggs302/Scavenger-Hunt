---
name: sdlc-design
description: Activate the sdlc-design subagent to run the ICM 02_design stage for a workstream slug after its brief is approved. Use when the user runs /sdlc-design or asks to design contracts or a test plan after 01_define.
disable-model-invocation: true
---

# sdlc-design

This skill activates the `sdlc-design` subagent (`.cursor/agents/sdlc-design.md`). That agent writes the contract and test plan and stops at the human gate.

## Where it runs

Run this on the human's computer, in the checkout they have open. Follow `agents/_shared/local-disk.md`. If this session is a cloud agent, stop. Do not launch a subagent and do not write `agents/*/outputs`. Tell the human to run `/sdlc-design` in the local IDE.

## Invocation

- `/sdlc-design <slug>` — design that workstream.
- `/sdlc-design` — the agent discovers workstreams under `agents/01_define/outputs/`.

## If you are already the sdlc-design subagent

Follow `.cursor/agents/sdlc-design.md` and `agents/_shared/mcp.md`. Do not launch another subagent.

## Otherwise

Launch exactly one `sdlc-design` subagent with the Task tool:

- `subagent_type`: `sdlc-design`
- `run_in_background`: false
- `description`: `SDLC design`
- `prompt`: the user's full message, the workspace root absolute path, and this line: "You are already the sdlc-design agent. Do this stage yourself. Do not launch another subagent. Follow agents/\_shared/mcp.md and use the matching MCP when the work touches that system."

Do not write `contract.md` yourself before the subagent returns.

If `sdlc-design` is not an available subagent type, read `.cursor/agents/sdlc-design.md` and follow it in this conversation.

When the stage finishes, relay its gate summary (slug, artifact paths, each open question and its response, checklist, next command) and stop. Do not open `03_implement`. A question with no response means the gate has not passed. A response shows the question was read and not ignored.
