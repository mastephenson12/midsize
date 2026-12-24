# Roofing lead pilot — December 17, 2026

## Business direction

Pay-per-lead is the primary contractor entry offer. Lead supply can be purchased independently. AI receptionist, CRM and estimate follow-up, reviews, website and campaign management remain optional services with separate scopes. This implementation is not a claim that it reproduces Sam Carlson's UpHex teaching; incorporate specific lessons as Mark supplies them.

## First pilot scope — proposed, not active

Start with one roofing partner, one agreed service area, one project type and a capped test. Proposed starting discussion: Phoenix metro residential replacement inquiries. Confirm the actual partner's ZIP codes, licenses, project preferences, response coverage and capacity before selecting geography or buying traffic. No price, budget or launch date has been agreed.

## Partner intake

The website links to the existing inquiry application, tagged roofing_lead_pilot. It asks visitors to identify their request in their message; a dedicated structured pilot application is not implemented. Collect company/contact, service ZIP codes, repair/replacement preference, projects per week, response owner and hours, CRM/delivery preference, and budget for discussion. Do not treat sending the application as accepting pilot terms or authorizing charges.

## Written agreement required before launch

- Source and permitted homeowner contact/share details.
- Valid/billable inquiry: required contact fields, property/service-area fit, project type and verification method.
- Price per accepted inquiry, billing timing, maximum spend and pause process.
- Exclusivity and recipient routing; do not promise a delivery mechanism before it exists.
- Duplicate lookback window, invalid inquiry criteria, credit submission window and resolution owner.
- Delivery channel, response owner, fallback and escalation if acknowledgement fails.
- Campaign, CRM and optional service responsibilities; review/end date.

## Delivery acceptance — not yet performed live

Use fictional data with all external sending disabled or a separately authorized test destination. Test intake → validation → one intended recipient → acknowledgement → appointment/estimate/outcome record. Check duplicate, invalid, failed delivery and pause cases. Never mark an inquiry delivered based only on a form submission. PR #105 is the existing delivery schema/workflow proposal; coordinate with it rather than creating another pipeline.

## Measurements

Track spend, raw inquiries, accepted/billable inquiries, invalids/credits, successful delivery, contact attempts, reached homeowners, inspections, estimates and sold jobs. Calculate cost per valid lead and acquisition cost using actual records. Keep unknown outcomes unknown. Review margin after advertising, credits and delivery costs before scaling.

## This implementation

Main and roofer homepage messaging now lead with a pilot discussion and share one pilot overview component. Services remain linked, metadata reflects the change, and the existing application path is reused. No paid ads, pricing changes, CRM activation or external messages are part of this update. Production build and 64 existing tests passed locally; rendered HTML checked on both homepages. Mobile/browser acceptance, application submission and live delivery remain unverified.
