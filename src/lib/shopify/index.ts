import { shopifyApi, LATEST_API_VERSION, } from "@shopify/shopify-api";
import "@shopify/shopify-api/adapters/node";

export const shopify = shopifyApi({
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

export const client = new shopify.clients.Graphql({
    session,
  });
