// Shopify GraphQL API Types

// Common Types
export type ShopifyPageInfo = {
    hasNextPage: boolean;
    endCursor: string | null;
  };
  
  export type ShopifyEdge<T> = {
    node: T;
  };
  
  export type ShopifyConnection<T> = {
    pageInfo: ShopifyPageInfo;
    edges: ShopifyEdge<T>[];
  };
  
  // Product Types
  export type ShopifyProductOption = {
    id: string;
    name: string;
    position: number;
    values: string[];
  };
  
  export type ShopifySelectedOption = {
    name: string;
    value: string;
  };
  
  export type ShopifyVariantImage = {
    originalSrc: string;
  };
  
  export type ShopifyProductVariant = {
    id: string;
    title: string;
    sku: string;
    price: string;
    compareAtPrice: string | null;
    inventoryQuantity: number;
    weight: number | null;
    weightUnit: string;
    requiresShipping: boolean;
    taxable: boolean;
    barcode: string;
    selectedOptions: ShopifySelectedOption[];
    image: ShopifyVariantImage | null;
  };
  
  export type ShopifyProductImage = {
    id: string;
    originalSrc: string;
    altText: string | null;
  };
  
  export type ShopifyProductCollection = {
    id: string;
    title: string;
  };
  
  export type ShopifyProduct = {
    id: string;
    title: string;
    handle: string;
    description: string | null;
    descriptionHtml: string | null;
    productType: string;
    tags: string;
    vendor: string;
    status: 'ACTIVE' | 'ARCHIVED' | 'DRAFT';
    createdAt: string;
    updatedAt: string;
    publishedAt: string | null;
    options: ShopifyProductOption[];
    variants: ShopifyConnection<ShopifyProductVariant>;
    images: ShopifyConnection<ShopifyProductImage>;
    collections: ShopifyConnection<ShopifyProductCollection>;
  };
  
  // Collection Types
  export type ShopifyCollectionImage = {
    originalSrc: string;
    altText: string | null;
  };
  
  export type ShopifyCollection = {
    id: string;
    title: string;
    handle: string;
    description: string | null;
    descriptionHtml: string | null;
    updatedAt: string;
    image: ShopifyCollectionImage | null;
  };
  
  // Customer Types
  export type ShopifyAddress = {
    address1: string;
    address2: string | null;
    city: string;
    province: string | null;
    country: string;
    zip: string;
    phone: string | null;
    company: string | null;
  };
  
  export type ShopifyCustomer = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
    createdAt: string;
    updatedAt: string;
    defaultAddress: ShopifyAddress | null;
    addresses: ShopifyAddress[];
  };
  
  // API Response Types
  export type ShopifyProductsResponse = {
    products: ShopifyConnection<ShopifyProduct>;
  };
  
  export type ShopifyCollectionsResponse = {
    collections: ShopifyConnection<ShopifyCollection>;
  };
  
  export type ShopifyCustomersResponse = {
    customers: ShopifyConnection<ShopifyCustomer>;
  };
  
  // Query Variables Types
  export type ShopifyPaginationVariables = {
    cursor: string | null;
    limit: number;
  };
  
  // Medusa Transformed Types
  
  // Product Types
  export type MedusaProductOption = {
    title: string;
    values: string[];
  };
  
  export type MedusaVariantOption = {
    option_id: string | null;
    value: string;
  };
  
  export type MedusaMoneyAmount = {
    amount: number;
    currency_code: string;
  };
  
  export type MedusaProductVariant = {
    title: string;
    sku: string | null;
    barcode: string | null;
    ean: string | null;
    upc: string | null;
    inventory_quantity: number;
    allow_backorder: boolean;
    manage_inventory: boolean;
    hs_code: string | null;
    origin_country: string | null;
    mid_code: string | null;
    material: string | null;
    weight: number | null;
    length: number | null;
    height: number | null;
    width: number | null;
    options: MedusaVariantOption[];
    prices: MedusaMoneyAmount[];
    metadata: {
      shopify_id: string;
      shopify_product_id: string;
    };
  };
  
  export type MedusaProductImage = {
    url: string;
    metadata: {
      shopify_id: string;
    };
  };
  
  export type MedusaProductType = {
    value: string;
  };
  
  export type MedusaProduct = {
    title: string;
    subtitle: string | null;
    description: string;
    handle: string;
    is_giftcard: boolean;
    status: string;
    thumbnail: string | null;
    options: MedusaProductOption[];
    variants: MedusaProductVariant[];
    images: MedusaProductImage[];
    tags: string[];
    type: MedusaProductType;
    collection_id: string | null;
    metadata: {
      shopify_id: string;
    };
  };
  
  // Collection Types
  export type MedusaCollection = {
    title: string;
    handle: string;
    metadata: {
      shopify_id: string;
    };
  };
  
  // Customer Types
  export type MedusaAddress = {
    first_name: string;
    last_name: string;
    address_1: string;
    address_2: string;
    city: string;
    country_code: string;
    province: string;
    postal_code: string;
    phone: string | null;
    company: string;
    metadata: Record<string, string>;
  };
  
  export type MedusaCustomer = {
    email: string;
    first_name: string;
    last_name: string;
    phone: string | null;
    has_account: boolean;
    addresses: MedusaAddress[];
    metadata: {
      shopify_id: string;
    };
  };
  
  // API Response Types
  export type MedusaApiResponse<T> = {
    [key: string]: T;
  };
  
  // Import Results Types
  export type ImportResults = {
    success: number;
    failed: number;
    idMap?: Record<string, string>;
  };