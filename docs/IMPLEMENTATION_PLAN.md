# Implementation plan

## Phase 1 — Project setup (current)

- [x] Establish the Next.js App Router, React, TypeScript, and Tailwind CSS foundation.
- [x] Add plain route placeholders for the home page, catalog, and Soursop product route.
- [x] Add product, order, and analytics contracts with no active providers.
- [x] Document product intake, architecture, and compliance requirements.
- [ ] Install dependencies and run the app when implementation work is requested.

## Phase 2 — First Soursop product page

- [x] Create a letter-style draft page and reusable order form with the user-supplied offer prices.
- [x] Add the supplied images and keep the draft out of search indexing.
- [ ] Add testimonials only after the user supplies them and they are approved for use.
- [ ] Confirm product facts, legal classification, registrations, applicable approvals, and approved claims before publication.
- Do not infer price, pack size, ingredients, directions, benefits, indications, or status.

## Phase 3 — Multi-product storefront (separate request)

- Confirm catalog scope and product data management approach.
- Implement reusable catalog cards and a product-detail route based on product records.
- Add products only from confirmed source data and approved images/copy.

## Phase 4 — Spreadsheet order routing

- [x] Define the order form fields, readiness confirmation, contact notice, server-side validation, and failure states.
- [x] Add a provider-neutral order-router seam and a server-side Google Apps Script receiver adapter.
- [ ] Configure the Google Sheet receiver URL and shared secret in the hosting environment.
- [ ] Confirm retention, access control, retry, and duplicate-submission requirements before launch.
- The form does not report success until the configured receiver confirms that the row was appended.

## Phase 5 — TikTok Pixel and Meta Pixel (separate request)

- Obtain approved TikTok and Meta pixel identifiers and confirm any required consent/privacy approach.
- Define event names, triggers, deduplication, and whether events are browser-side, server-side, or both.
- Add provider adapters and test in the providers' approved diagnostics before launch.
- This scaffold currently initializes neither pixel and sends no analytics events.
