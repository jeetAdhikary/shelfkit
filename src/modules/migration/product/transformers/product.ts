import { ShopifyProduct } from "@/model";
import { AdminCreateProduct, AdminCreateProductVariant } from "@medusajs/types";

export function transformProduct(
  shopifyProduct: ShopifyProduct
): AdminCreateProduct {
  // Extract the numeric ID from the Shopify GraphQL ID
  const shopifyId = shopifyProduct.id.split("/").pop() as string;

  // Transform variants
  const variants: AdminCreateProductVariant[] =
    shopifyProduct.variants.edges.map((edge) => {
      const variant = edge.node;
      const variantId = variant.id.split("/").pop() as string;

      // Transform options
      const options = variant.selectedOptions.map((option) => ({
        // option_id: null, // Will be set after options are created in Medusa
        value: option.value,
      }));

      return {
        title: variant.title || 'TEST TITLE',
        sku: variant.sku || undefined,
        barcode: variant.barcode,
        manage_inventory: true,
        allow_backorder: false,
        // options,
        prices: [
          {
            amount: parseInt((parseFloat(variant.price)).toString()),
            currency_code: "inr",
          },
        ],
        metadata: {
          shopify_id: variantId,
          shopify_product_id: shopifyId,
        },
      };
    });

  // Transform options
  const options = shopifyProduct.options.map((option) => ({
    title: option.name,
    values: option.values,
  }));

  // Transform images
  const images = shopifyProduct.images.edges.map((edge) => ({
    url: edge.node.originalSrc,
    metadata: {
      shopify_id: edge.node.id.split("/").pop() as string,
    },
  }));

  // Transform collections
  const collections = shopifyProduct.collections.edges.map(
    (edge) => edge.node.id.split("/").pop() as string
  );

  return {
    title: shopifyProduct.title,
    //   subtitle: null,
    description: shopifyProduct.description || "",
    handle: shopifyProduct.handle,
    is_giftcard: false,
    sales_channels: [
      { id: "sc_01JN1EY53Q1T4HHJFTQ084TQND" },
      { id: "sc_01JP2KY8S1Y786SQTWEG9A81Z5" },
    ],
    //   status: shopifyProduct.status.toLowerCase(),
    status: "draft",
    //   thumbnail: images.length > 0 ? images[0].url : null,
    options,
    variants,
    images,
    //   tags: shopifyProduct.tags.split(',').map(tag => tag.trim()).filter(Boolean),
    // type: {
    //   value: shopifyProduct.productType,
    // },
    //   collection_id: collections.length > 0 ? collections[0] : null,
    metadata: {
      shopify_id: shopifyId,
    },
  };
}
