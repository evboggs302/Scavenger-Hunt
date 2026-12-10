---
name: sdlc-status
description: Report the status of every ICM workstream slug, or one named slug, from whichever stage folder or git worktree holds its artifacts. Use when the user runs /sdlc-status or asks where a slug stands.
disable-model-invocation: true
---

# sdlc-status

Show the status of workstream slugs without committing stage outputs and without opening the next stage.

## Where it runs

Run this on the human's computer, in the checkout they have open. Follow `agents/_shared/local-disk.md`. If this session is a cloud agent, stop. Do not run the script and do not read `agents/*/outputs` here. Tell the human to run `/sdlc-status` in the local IDE.

## Invocation

- `/sdlc-status` — every slug on this machine.
- `/sdlc-status <slug>` — that slug only.

## What to do

1. From the repo root, run `yarn sdlc-status` or `yarn sdlc-status <slug>` when a slug was named.
2. The script searches every git worktree of this repo. Inside each checkout it reads `agents/01_define/outputs/<slug>/`, `agents/02_design/outputs/<slug>/`, `agents/03_implement/outputs/<slug>/`, and `agents/04_verify/outputs/<slug>/`. A slug can sit in any of those folders, or in more than one checkout. The table has one row per slug. The checkout list under it names each place.
3. Relay the script output as markdown so the summary table renders. Do not wrap it in a code block, and do not expand it back into a per-file list. The checkout list under the table has the absolute paths.
4. Do not commit stage outputs, copy them into the repo, or edit them. Do not open the next stage.

An empty report means this checkout has no `agents/*/outputs/<slug>/` files. Create them by running the stage skill here. A cloud agent does not hold the workstream.
