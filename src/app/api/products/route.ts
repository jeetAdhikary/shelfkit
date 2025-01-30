// lib/shopify.ts
import { ProductRequestVariable, ProductsResponse } from "@/model/product";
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
  const cursor = searchParams.get("cursor");
  const direction: string | null = searchParams.get("direction");

  try {
    const query = `
            query GetProducts($first: Int, $last:Int $query: String, $beforeCursor: String, $afterCursor: String) {
              products(first: $first, last: $last, query:$query, sortKey: UPDATED_AT, reverse:true, after:$afterCursor, before:$beforeCursor) {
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
                          inventoryQuantity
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
                  hasNextPage
                  startCursor
                  endCursor
                  hasPreviousPage
                }
              }
            }
          `;
    const variables: ProductRequestVariable = {};

    if (searchTerm) {
      variables.query = `sku:${searchTerm} OR barcode:${searchTerm} AND status:ACTIVE`;
      variables.first = 10;
    } else {
      variables.query = "status:ACTIVE";
      if (direction === "NEXT" && cursor) {
        variables.afterCursor = cursor;
        variables.first = 10;
      } else if (direction === "PREV" && cursor) {
        variables.beforeCursor = cursor;
        variables.last = 10;
      } else {
        variables.first = 10;
      }
    }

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
