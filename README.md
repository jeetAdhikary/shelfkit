# tls-tools

Internal tools for The Lilac Sky Shopify store, built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

## Features

### Barcode label printing (`/`)

- Lists the store's **active** products from the Shopify Admin GraphQL API, one table row per variant.
- Search by product title or SKU. Results come 10 products per page, with cursor-based next/previous paging.
- Generates a 60×40mm label PDF for a variant. The label has a CODE128 barcode (JsBarcode) and the MRP in INR.

### Shopify → Medusa product migration (`POST /api/migrate/products`), work in progress

- Fetches products from Shopify, converts them to Medusa v2 `AdminCreateProduct` payloads and batch-creates them through the Medusa JS SDK.
- Products are created as `draft`, with prices in `inr`. The Shopify ID is stored in `metadata.shopify_id`.
- Current limits: it migrates only the first 10 products (no pagination yet), the sales-channel IDs are hardcoded, and variant options, tags, type and collection are not mapped yet.
- There is no UI. Trigger it with a request:

  ```bash
  curl -X POST http://localhost:3000/api/migrate/products
  ```

## Getting started

### Prerequisites

- Node.js 20+
- A Shopify custom app with the `read_products` scope
- A Medusa v2 backend and an admin API key (needed only for the migration)

### Environment

Create `.env.local` in the project root:

```bash
SHOPIFY_CLIENT_ID=            # Shopify app client ID
SHOPIFY_CLIENT_SECRET=        # Shopify app client secret
SHOPIFY_SHOP_NAME=            # e.g. your-store.myshopify.com
MEDUSA_STORE_BASE_URL=        # Medusa backend URL
MEDUSA_ADMIN_API_KEY=         # Medusa admin API key
```

The Shopify client signs in with the client-credentials flow, which issues a temporary offline session. You don't need a long-lived access token.

### Run

```bash
npm install
npm run dev      # dev server with Turbopack at http://localhost:3000
```

### Other scripts

```bash
npm run build    # production build (also runs the type check)
npm run start    # serve the production build
npm run lint     # ESLint
```

There is no test suite.

## Project structure

```
src/
├── app/
│   ├── page.tsx                      # label printing UI
│   └── api/
│       ├── products/route.ts         # GET: search/paginate active Shopify products
│       └── migrate/products/route.ts # POST: Shopify → Medusa migration
├── components/
│   ├── product-list.tsx              # React Query data fetching + paging
│   ├── product-table/                # TanStack Table columns and table
│   ├── label-dialog.tsx              # label preview + PDF export (react-to-pdf)
│   ├── label.tsx                     # barcode label
│   └── ui/                           # shadcn/ui components
├── lib/
│   ├── shopify/                      # Shopify GraphQL Admin client (server-only)
│   ├── medusa/                       # Medusa JS SDK (server-only)
│   └── gql/                          # `gql` tag and label-UI queries
├── model/                            # hand-written Shopify/Medusa response types
└── modules/migration/product/        # migration query and Shopify → Medusa transformer
```

### Notes

- `lib/shopify` and `lib/medusa` hold secrets. Import them only from route handlers in `src/app/api/`, never from client components.
- GraphQL queries are plain strings with no codegen. When you change a query, update the matching types in `src/model/` by hand.
- `@/*` is an alias for `src/*`.

## Deployment

The app is deployed on Vercel; the project is linked in `.vercel/`.
