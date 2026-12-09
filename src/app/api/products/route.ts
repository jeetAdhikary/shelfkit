// lib/shopify.ts
import { GET_PRODUCTS_FOR_BARCODE } from "@/lib/gql/products";
import { client } from "@/lib/shopify";
import { ProductRequestVariable, ProductsResponse } from "@/model/product";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const searchTerm = searchParams.get("search");
  const searchBy = searchParams.get("by");
  const cursor = searchParams.get("cursor");
  const direction: string | null = searchParams.get("direction");
  try {
    const variables: ProductRequestVariable = {};
    variables.query = "status:ACTIVE";
    if (searchTerm) {
      variables.query = `title:${searchTerm} OR sku:${searchTerm} AND status:ACTIVE`;
    }
    if (direction === "NEXT" && cursor) {
      variables.afterCursor = cursor;
      variables.first = 10;
    } else if (direction === "PREV" && cursor) {
      variables.beforeCursor = cursor;
      variables.last = 10;
    } else {
      variables.first = 10;
    }

    const response = await client.request<ProductsResponse>(GET_PRODUCTS_FOR_BARCODE, {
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
