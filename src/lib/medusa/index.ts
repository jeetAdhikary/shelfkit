import Medusa from "@medusajs/js-sdk";

export const sdk = new Medusa({
  baseUrl: process.env.MEDUSA_STORE_BASE_URL!,
  debug: process.env.NODE_ENV === "development",
  apiKey: process.env.MEDUSA_ADMIN_API_KEY,
});
