# Architecture

## Current foundation

The app uses Next.js App Router with TypeScript. Route files are thin and intentionally show scaffold messages only. Product, order, and analytics contracts live in `lib/` so later integrations can be changed without rewriting page structure.

```text
app/
  page.tsx                         Scaffold home
  products/page.tsx                Future catalog placeholder
  products/soursop/page.tsx        Future Soursop page placeholder
lib/
  products/                        Product model and TODO record
  orders/                           Order model and adapter seam
  analytics/                        Event model and provider seam
```

## Future storefront

- `/products` will render a catalog from product records, with an image, price, short description, and product-detail link for each available product.
- Catalog content should come from a product data source, not be duplicated across page components.
- The product model should allow future products without product-specific conditionals in the catalog.

## Future product pages

- `/products/[slug]` is the intended reusable product-detail route; `/products/soursop` is scaffolded as the first planned product route.
- A product page may eventually use a listicle, genuine advertorial/story, or preference-based quiz. The format is undecided and must be selected before page implementation.
- Ordering UI and product information will only be added after product facts, legal classification, claims, and fulfillment requirements are confirmed.

## Current order flow (draft configuration)

1. The reusable `ProductOrderForm` is configured by product data, offer prices, field labels, confirmation copy, endpoint, and WhatsApp business number.
2. `POST /api/orders` validates the submitted product, offer, customer details, readiness confirmation, and contact consent. The server derives the order price from the product configuration.
3. The `OrderRouter` interface sends the validated order to the Google Apps Script adapter. Its URL and shared secret are read only from server environment variables.
4. The route reports success only after the Sheet receiver confirms that it appended the matching order reference. Otherwise the customer sees a failure state.
5. After recording, the customer may open a prefilled WhatsApp message and choose whether to send it.

The Google Sheet destination and WhatsApp number are not configured in this scaffold. See `docs/GOOGLE_SHEETS_SETUP.md`. There is no payment collection. Confirm retention, access control, retry, and duplicate-submission requirements before launch. The Soursop route is marked no-index and includes a review notice until product classification, approved label facts, and advertising approvals are confirmed.

## Future analytics integration points

- Product view, catalog view, and order intent/completion events can be emitted through `lib/analytics` after event semantics and consent requirements are agreed.
- TikTok Pixel and Meta Pixel should be separate adapters behind the event interface. IDs and provider code must remain unconfigured until the user supplies approved identifiers and confirms setup.
- Do not report an order as completed until the order destination confirms successful acceptance. Document deduplication and consent behavior before enabling browser or server events.

## Brand palette supplied by HYELBIZ

| Color | Hex | Intended use |
|---|---|---|
| Deep forest green | `#104000` | Main brand color |
| Rich green | `#205000` | Packaging and headings |
| Leaf green | `#508E0F` | Bright accent |
| Soft sage | `#C0D0B0` | Light background accent |
| Gold | `#C1980C` | Trim and highlight |
| Logo red | `#CC252C` | Small accent |
| Warm off-white | `#F4F2EE` | Page background |

This is a reference only; no designed storefront theme has been applied.
