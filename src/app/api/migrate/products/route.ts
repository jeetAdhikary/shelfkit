import { sdk } from "@/lib/medusa";
import { AdminCreateProduct } from "@medusajs/types";
import { client } from "@/lib/shopify";
import { ShopifyProductsResponse } from "@/model";
import { NextResponse } from "next/server";
import { GET_PRODUCTS } from "@/modules/migration/product/gql/products";
import { transformProduct } from "@/modules/migration/product/transformers/product";
export async function POST(request: Request) {
  const response = await client.request<ShopifyProductsResponse>(GET_PRODUCTS, {
    variables: {
      limit: 10,
    },
  });

  if (response.data?.products?.edges) {
    const allProducts: AdminCreateProduct[] = [];
    try {
      for (const product of response.data?.products.edges) {
        const transformedProduct = transformProduct(product.node);
        allProducts.push(transformedProduct);
        // Save to file for debugging
        // await fs.writeFile(
        //   path.join(LOGS_DIR, `product-${product.handle}.json`),
        //   JSON.stringify(transformedProduct, null, 2)
        // );
      }
      const medusaResponse = await sdk.admin.product.batch({
        create: allProducts,
      });
      return NextResponse.json(medusaResponse, { status: 200 });
    } catch (error) {
    return  NextResponse.json({ error: error }, { status: 500 });
    }
  } else {
  return  NextResponse.json({ msg: "No Product Found" }, { status: 200 });
  }
}
