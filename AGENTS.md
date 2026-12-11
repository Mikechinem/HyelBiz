# HYELBIZ project guidance

## Scope

- This repository is a scaffold for a future multi-product HYELBIZ storefront.
- Do not treat placeholder routes, product fields, order contracts, or analytics events as completed features.
- Use the spelling **Soursop** consistently.
- Do not invent product ingredients, plant part, price, pack size, images, instructions, benefits, approved indications, registration, or compliance status. Keep unknowns as TODOs until confirmed.
- Preserve the staged boundaries in `docs/IMPLEMENTATION_PLAN.md`. Do not build later phases without the corresponding request.

## Development

- Follow the Next.js App Router and TypeScript conventions already established in this repository.
- Keep product records separate from page components.
- Keep order destinations behind an adapter/interface; do not couple storefront UI to a spreadsheet vendor.
- Keep analytics behind a provider-neutral event layer. Do not add pixel IDs or initialize providers without supplied configuration and approval.
- Do not commit secrets. Use `.env.example` for names and placeholders only.
- Preserve the supplied brand palette when visual design is requested; see `docs/ARCHITECTURE.md`.
- Before adding code that depends on a library, framework, SDK, API, CLI, or cloud service, fetch current documentation with Context7 as described in the workspace instructions.
- Do not add or run tests unless the user asks for testing or verification.

## Health and regulatory content

- Read `docs/CLAIMS_AND_COMPLIANCE.md` before creating public product or advertising content.
- Do not make medical, therapeutic, prevention, cure, safety, or efficacy claims without confirmed evidence and appropriate regulatory review/approval.
- Confirm how the product is classified and what registrations, labeling, and advertising approvals apply before publishing or selling.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
