# Twilio patterns

## Roles

- **Parent account client:** `server/utils/twilioClient.ts` (env `TWILIO_ACCT_SID` / `TWILIO_AUTH_TOKEN`).
- **Per-user subaccounts:** create/delete/fetch under `server/utils/twilioActions/`.
- **Per-hunt numbers:** provision on activate (`fetchNewNumber`), deprovision on complete (`deprovisionNumber`).
- **Outbound SMS:** hunt activation clues, hints (`sendHint`), mark-correct follow-ups — via `twilioClient.messages.create`.
- **Inbound SMS/MMS:** webhook on GraphQL server `POST /twilio/sms` → signature verify → `findActiveTeamByDevice` → `saveSMS` / `saveMMS`.

## Security invariants

- Hunt numbers sit on **subaccounts**. Validate `X-Twilio-Signature` with the **subaccount** auth token (`verifyTwilioWebhookSignature`). Parent token alone is wrong for those numbers.
- Signed URL is the configured webhook (`SERVER_TWILIO_WEBHOOK_URL`), which may differ from Express `req.originalUrl`.
- **Never** log, persist, or return subaccount auth tokens.
- Reject requests missing signature or resolvable hunt/subaccount.

## Local / test aids

- Raw payload samples: `server/controllers/rawTwilioResponses/{sms,mms}.json`
- Unit coverage exists for signature verification (`server/test/__tests__/verifyTwilioWebhookSignature.test.ts`).
- Balance/cost accounting touches SMS vs MMS rates in response flows — call out billing impact in design when message volume changes.

## When changing Twilio behavior

Document in `02_design` contract: direction (in/out), media (SMS/MMS), hunt lifecycle hook, and verify steps for `04_verify`.

`04_verify` must exercise local fixtures under `server/controllers/rawTwilioResponses/` (and signature unit coverage when that path changes). Do not skip the Twilio section of the verify checklist when messaging or `/twilio/sms` is in the diff.
