# Local disk

SDLC slash skills run in the checkout open on the human's computer. Stage outputs are gitignored. A cloud agent has a different disk, so files it writes never show up in the local IDE.

## Cloud agent

This session is a cloud agent when either of these is true:

- `CURSOR_WORKLOAD_CGROUP` contains `/pod-`
- The workspace path is `/agent` or a directory under `/agent/`

## What to do

Stop. Do not launch an SDLC subagent. Do not create, edit, or treat `agents/*/outputs/<slug>/` on this machine as the workstream. Tell the human to run the same slash command in the local IDE.

`yarn sdlc-status` uses the same check and exits before it prints cloud-only artifacts.
