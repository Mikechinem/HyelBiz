# HYELBIZ

HYELBIZ is a health-niche online store. The project is being prepared for a multi-product storefront, with a Soursop herbal tea product page planned as the first product experience. This repository currently contains only the application foundation and implementation notes; it does not contain a finished store, product claims, ordering, payments, or tracking integrations.

## Stack

- Next.js App Router with React and TypeScript
- Tailwind CSS v4 for future styling
- Provider-neutral TypeScript contracts for product data, order routing, and analytics

This follows the Next.js + TypeScript + Tailwind stack already used by sibling projects in the workspace. The framework version is pinned in `package.json`; dependencies are not installed by this scaffold task.

## Local setup

1. Install Node.js and npm.
2. From the project root, run `npm install`.
3. Copy `.env.example` to `.env.local` only when you are ready to configure approved integrations. Leave placeholder values unchanged until then.
4. Run `npm run dev` and open the local URL printed by Next.js.

The current routes are intentionally plain scaffold placeholders. No order submission endpoint or analytics pixel is active.

## Project structure

```text
app/                 App Router pages and global styles
components/          Shared UI components (future)
docs/                Architecture, product intake, guardrails, and phases
lib/analytics/       Provider-neutral analytics event types and stub
lib/orders/          Provider-neutral order types and stub
lib/products/        Product types and TODO product data
```

## Future phases

See [docs/IMPLEMENTATION_PLAN.md](docs/IMPLEMENTATION_PLAN.md) for the staged plan:

1. Project foundation (this phase)
2. Soursop product information and ordering page
3. Multi-product storefront and catalog
4. Spreadsheet order routing
5. TikTok Pixel and Meta Pixel setup

The landing-page format (listicle, advertorial/story, or preference-based quiz) remains undecided. No copy, product imagery, pricing, claims, or format has been created here.

## Brand palette

The supplied palette is recorded in `docs/ARCHITECTURE.md` for future implementation. The current scaffold does not apply a visual design.
