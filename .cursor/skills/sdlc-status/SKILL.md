---
name: sdlc-status
description: Report the status of every ICM workstream slug, or one named slug, from whichever stage folder or git worktree holds its artifacts. Use when the user runs /sdlc-status or asks where a slug stands.
disable-model-invocation: true
---

# sdlc-status

Show the status of workstream slugs without committing stage outputs and without opening the next stage.

## Invocation

- `/sdlc-status` — every slug on this machine.
- `/sdlc-status <slug>` — that slug only.

## What to do

1. From the repo root, run `yarn sdlc-status` or `yarn sdlc-status <slug>` when a slug was named.
2. The script searches every git worktree of this repo. Inside each checkout it reads `agents/01_define/outputs/<slug>/`, `agents/02_design/outputs/<slug>/`, `agents/03_implement/outputs/<slug>/`, and `agents/04_verify/outputs/<slug>/`. A slug can sit in any of those folders, or in more than one checkout. The report names each place.
3. Relay the script output in the reply. Keep the absolute paths. Do not replace the report with a shorter paraphrase.
4. Do not commit stage outputs, copy them into the repo, or edit them. Do not open the next stage.

An empty report means this machine has no `agents/*/outputs/<slug>/` files. Another checkout, including a cloud agent, has its own copies. Run the command there to read those.
