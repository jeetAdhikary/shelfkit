import { shopifyApi, ApiVersion } from "@shopify/shopify-api";
import "@shopify/shopify-api/adapters/node";

export const shopify = shopifyApi({
  apiKey: process.env.SHOPIFY_CLIENT_ID!,
  apiSecretKey: process.env.SHOPIFY_CLIENT_SECRET!,
  scopes: ["read_products"],
  hostName: "localhost:3000",
  apiVersion: ApiVersion.October26,
  isEmbeddedApp: false,
});

async function getAdminClient(shopDomain: string) {
  // Exchanges Client ID + Secret for a temporary (24-hour) offline session
  const { session } = await shopify.auth.clientCredentials({
    shop: shopify.utils.sanitizeShop(shopDomain, true)!,
  });
  return new shopify.clients.Graphql({ session });
}
export const client = await getAdminClient(process.env.SHOPIFY_SHOP_NAME!);
