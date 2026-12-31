# Roofer Lead-to-Job Bridge (v1)

## Purpose

Connect MidSizeAI lead capture and single-recipient distribution to the roofer's existing sales workflow. GoHighLevel is the follow-up and visibility layer; the roofer's CRM remains the job-management system.

This first contract covers the handoff and outcome loop. It does not yet connect to a vendor account or send homeowner data to a roofer.

## Current repo foundation

- `POST /api/homeowner-lead` validates homeowner requests and sends them to direct GHL or the configured Make webhook.
- The direct GHL path is intentionally marked `pending-midsize-review`; it does not assign a roofer.
- `docs/integration-account-reference.md` says there are no roofers connected yet and that MidSizeAI must ask the homeowner before sharing details.
- The GHL live connection could not be reached during this setup pass, so no live location, workflow, or pipeline was changed.

## Operating rules

1. A homeowner request remains in MidSizeAI review until a roofer is selected and the homeowner has explicitly agreed to share their details with that roofer.
2. Send each lead to one roofer at a time. Routing uses the configured highest-bid or round-robin policy. Never fan out the same lead to multiple roofers.
3. Keep permission to share with a roofer distinct from permission to send marketing email, calls, or SMS. Only use the channels the homeowner chose.
4. Preserve the original consent wording, version, and timestamp with the lead. Do not infer consent from a generic web-form submission.
5. Keep API credentials server-side. Send only the minimum fields the destination needs.
6. Use `lead_id` and `event_id` for idempotency and audit. Repeated delivery callbacks must not create duplicate CRM records or status events.

## Event contract

The machine-readable contract is [roofer-lead-event.v1.schema.json](./roofer-lead-event.v1.schema.json).

Event types:

- `lead.created`: accepted by MidSizeAI intake; remains under review.
- `lead.assigned`: one eligible roofer selected.
- `lead.delivered`: details delivered after sharing permission exists; store a delivery reference.
- `lead.status_changed`: CRM or roofer reports a sales outcome.
- `lead.returned`: the assigned roofer returned the lead; only then can routing assign another roofer.

Every delivery must record the recipient, method, time, and destination reference. A return must record a reason. A failed or uncertain delivery must be checked before retrying.

## GHL pipeline and workflow

Create this pipeline in the MidSize AI Roofing location after confirming access:

1. New request (internal review)
2. Permission needed
3. Ready to route
4. Assigned / delivered
5. Contacted
6. Appointment booked
7. Estimate sent
8. Won
9. Lost / invalid / returned

Recommended workflows:

- **New request:** create/update contact and opportunity; store lead ID and source; notify Mark for internal review. Do not contact the homeowner automatically.
- **Permission recorded:** require the consent text/version, timestamp, sharing choice, and allowed contact channels; then mark ready to route.
- **Delivery confirmed:** record exactly one roofer recipient and notify the roofer through the agreed channel.
- **No outcome update:** create an internal task for the roofer or MidSizeAI to request a status update. Do not send automated homeowner messages without channel-specific consent.
- **Outcome received:** update the same opportunity from the lead ID, track appointment/estimate/won/lost, and stop lead-delivery follow-up when closed.
- **Return:** record reason, close that recipient assignment, then allow a new single-recipient routing decision.

Use opportunity-level fields for lead ID, assigned roofer ID, routing method, delivery timestamp, consent version, and outcome. Avoid placing roofing job details in generic contact fields when several requests may belong to the same homeowner.

## CRM connector rollout

### First connector: JobNimbus

JobNimbus documents a platform API using scoped account API keys. Start with a server-side, one-way lead create/upsert into a designated lead pipeline; then add status callbacks after the contractor confirms its workflow and field names. Store the key only in the production secret store. Confirm the roofer's API permissions and destination pipeline before enabling a live connection.

### Additional systems

- **AccuLynx:** API keys and webhook notifications are available through its AppConnections add-on; confirm the roofer has enabled it.
- **Roofr, CompanyCam, EagleView, HOVER, QuickBooks:** do not claim automatic compatibility until the specific account, API scope, data mapping, and event behavior have been verified. Measurements and job-site files should attach to the correct job rather than be copied into a lead record.

## Build sequence

1. Review this event schema against the current GHL intake payload.
2. Create the GHL pipeline and internal-only workflows; verify the location, fields, and duplicate handling.
3. Add the JobNimbus adapter behind server-side configuration, initially disabled.
4. Test with synthetic contacts and confirm contact, opportunity, event, and callback status.
5. Enable for a single roofer only after account authorization, homeowner sharing consent, and duplicate-safe delivery are verified.
6. Add each other CRM only after repeating the account-specific mapping and acceptance checks.

## Open activation inputs

- Confirm which roofing CRM the first pilot roofer actually uses.
- Roofer's account and API access for that CRM.
- GHL location access for the MidSize AI Roofing sub-account.
- Approved consent copy for sharing a specific homeowner request with one named roofer.
- Lead routing configuration: highest bid or round-robin, eligible ZIP/service area, and return rules.
