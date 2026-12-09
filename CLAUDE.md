# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Internal tools for a Shopify store (Next.js 15 App Router, React 19, TypeScript). Two features:

1. **Barcode label printing** (the UI at `/`): lists active Shopify product variants and generates 60×40mm barcode label PDFs.
2. **Shopify → Medusa product migration** (`POST /api/migrate/products`): still in progress. It pulls products from Shopify and batch-creates them in a Medusa v2 backend. There's no UI for it.

## Commands

```bash
npm run dev     # dev server with Turbopack on :3000
npm run build   # production build (also runs the type check)
npm run lint    # next lint (ESLint 9 flat config, next/core-web-vitals + typescript)
```

There's no test suite. Pushing to `main` deploys to Vercel production through `.github/workflows/prod-deploy.yml`.

## Environment

`.env.local` needs `SHOPIFY_ACCESS_TOKEN`, `SHOPIFY_API_SECRET`, `SHOPIFY_SHOP_NAME` (the subdomain only, without `.myshopify.com`), `MEDUSA_STORE_BASE_URL` and `MEDUSA_ADMIN_API_KEY`.

## Architecture

- **Server-only API clients** live in `src/lib/`:
  - `lib/shopify` exports a GraphQL Admin `client`, set up as a custom-store-app session.
  - `lib/medusa` exports the Medusa JS `sdk`.
  - Only import these from route handlers in `src/app/api/`, never from client components.
- **GraphQL queries** are plain strings tagged with `gql` (which is just `String.raw`, from `lib/gql`). There's no codegen, so response types are written by hand and must be kept in sync with each query:
  - `src/lib/gql/products.ts` holds the label-UI query. Its types are in `src/model/product.ts`.
  - `src/modules/migration/product/gql/products.ts` holds the migration query. Its types are in `src/model/index.ts`, which also has Shopify and Medusa types for collections and customers.
- **Label flow**:
  1. `components/product-list.tsx` uses React Query to call `GET /api/products?search=&cursor=&direction=NEXT|PREV`.
  2. The route builds the Shopify search query (always filtered to `status:ACTIVE`) and pages with cursors, 10 products per page.
  3. The client flattens the products into one table row per variant and shows them with `components/product-table` (TanStack Table).
  4. `label-dialog.tsx` renders `label.tsx` (a JsBarcode barcode) and exports it with `react-to-pdf`.
- **Migration flow**: `modules/migration/product/transformers/product.ts` maps a `ShopifyProduct` to Medusa's `AdminCreateProduct`. Things to know about it:
  - It creates products as `draft`.
  - Prices are in `inr`.
  - The sales-channel IDs are hardcoded.
  - The numeric Shopify IDs are stored in `metadata.shopify_id`.
  - Several fields are still commented out: variant options, tags, type and collection.
  - The route currently migrates only the first 10 products, with no pagination.
- **UI**: shadcn/ui components are in `src/components/ui` (see `components.json`) and styled with Tailwind. Use `cn()` from `src/lib/utils.ts` to merge class names. The `@/*` path alias maps to `src/*`.
