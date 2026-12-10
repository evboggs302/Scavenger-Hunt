---
name: sdlc-verify
description: Activate the sdlc-verify subagent to run the ICM 04_verify stage for a workstream slug. Use when the user runs /sdlc-verify or asks to verify lint, types, tests, Storybook, or Twilio after 03_implement.
disable-model-invocation: true
---

# sdlc-verify

This skill activates the `sdlc-verify` subagent (`.cursor/agents/sdlc-verify.md`). That agent writes the verify report and stops for human review.

## Where it runs

Run this on the human's computer, in the checkout they have open. Follow `agents/_shared/local-disk.md`. If this session is a cloud agent, stop. Do not launch a subagent and do not write `agents/*/outputs`. Tell the human to run `/sdlc-verify` in the local IDE.

## Invocation

- `/sdlc-verify <slug>` — verify that workstream.
- `/sdlc-verify` — the agent discovers workstreams under `agents/03_implement/outputs/`.

## If you are already the sdlc-verify subagent

Follow `.cursor/agents/sdlc-verify.md` and `agents/_shared/mcp.md`. Do not launch another subagent.

## Otherwise

Launch exactly one `sdlc-verify` subagent with the Task tool:

- `subagent_type`: `sdlc-verify`
- `run_in_background`: false
- `description`: `SDLC verify`
- `prompt`: the user's full message, the workspace root absolute path, and this line: "You are already the sdlc-verify agent. Do this stage yourself. Do not launch another subagent. Follow agents/\_shared/mcp.md and use the matching MCP when the work touches that system."

Do not run the verify commands yourself before the subagent returns.

If `sdlc-verify` is not an available subagent type, read `.cursor/agents/sdlc-verify.md` and follow it in this conversation.

When the stage finishes, relay its gate summary (slug, report path, each open question and its response, checklist) and stop. Do not claim the change is ready to merge. A question with no response means the gate has not passed. A response shows the question was read and not ignored.
