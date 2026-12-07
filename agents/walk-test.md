# Walk-test — fresh agent orientation

**Date:** 2026-12-07  
**Method:** Read-only pass as if no prior memory. Only `AGENTS.md` and stage `CONTEXT.md` files (plus linked `_shared/` when a stage names them).

## Steps exercised

1. Open `AGENTS.md` → know this is client + server + Twilio + Render, and that work runs through `agents/01`–`04`.
2. Pick “new feature” → routed to `agents/01_define/CONTEXT.md`.
3. From 01 outputs, 02 lists contract inputs and `_shared/graphql.md` / `twilio.md`.
4. 03 points at real product paths and check commands without restating TS/Twilio rules.
5. 04 lists verify commands, Storybook, Twilio, and CI/deploy pointers.
6. `agents/_shared/code-map.md` answers “where does X live?” without moving code.

## Result

**Pass.** A new agent can:

- Orient on repo layout from the root router
- Know the next folder to open for feature work
- Find stable rules once (in `_shared/`) instead of hunting README/CI ad hoc
- See where stage artifacts must be written (`outputs/`)
- Distinguish catalog/contract/factory/product without rearranging `client/` or `server/`

## Gaps noted (non-blocking)

- Stage `outputs/` are gitignored and local-only; create the folder when writing artifacts.
- README remains the human install guide; agents should not treat it as the workflow router.
- No automated script enforces stage order; human review checklists in each `CONTEXT.md` are the gate.
- Shipping stays in `04_verify` (plus PR rules); there is no separate `05_ship` stage.

## Recommended first real run

Use a small, cross-cutting feature (schema + UI + optional SMS) so all four stages get exercised end-to-end. See PR / summary for the concrete recommendation.
