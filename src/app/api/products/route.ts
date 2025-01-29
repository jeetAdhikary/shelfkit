// lib/shopify.ts
import { ProductsResponse } from "@/model/product";
import { shopifyApi, LATEST_API_VERSION } from "@shopify/shopify-api";
import "@shopify/shopify-api/adapters/node";
import { NextResponse } from "next/server";

const shopify = shopifyApi({
  apiKey: process.env.SHOPIFY_ACCESS_TOKEN!,
  apiSecretKey: process.env.SHOPIFY_API_SECRET!,
  scopes: ["read_products"],
  adminApiAccessToken: process.env.SHOPIFY_ACCESS_TOKEN,
  hostName: `${process.env.SHOPIFY_SHOP_NAME}.myshopify.com`,
  apiVersion: LATEST_API_VERSION,
  isEmbeddedApp: false,
  isCustomStoreApp: true,
});

const session = shopify.session.customAppSession(
  `${process.env.SHOPIFY_SHOP_NAME}.myshopify.com`
);

const client = new shopify.clients.Graphql({
  session,
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const searchTerm = searchParams.get("search");
  const first = searchParams.get("first") || "50";

  try {
    const query = searchTerm
      ? `
            query SearchProducts($query: String!) {
              products(first: 10, query: $query) {
                edges {
                  node {
                    id
                    title
                    variants(first: 10) {
                      edges {
                        node {
                          id
                          sku
                          barcode
                          price
                          selectedOptions {
                            name
                            value
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          `
      : `
            query GetProducts($first: Int!) {
              products(first: $first) {
                edges {
                  node {
                    id
                    title
                    variants(first: 10) {
                      edges {
                        node {
                          id
                          sku
                          barcode
                          price
                          selectedOptions {
                            name
                            value
                          }
                        }
                      }
                    }
                  }
                }
                pageInfo {
                  hasNextPage,
                  startCursor
                  endCursor
                }
              }
            }
          `;

    const variables = searchTerm
      ? { query: `sku:${searchTerm} OR barcode:${searchTerm}` }
      : { first: parseInt(first) };

    const response = await client.request<ProductsResponse>(query, {
      variables,
    });

    if (!response?.data?.products?.edges) {
      throw new Error("Invalid response from Shopify API");
    }

    return NextResponse.json(response.data.products);
  } catch (error) {
    console.error("Shopify API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
