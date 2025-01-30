export interface Products {
  edges: Array<{
    node: {
      id: string;
      title: string;
      variants: {
        edges: Array<{
          node: {
            id: string;
            sku: string;
            barcode: string;
            price: string;
            inventoryQuantity: number;
            selectedOptions: Array<{
              name: string;
              value: string;
            }>;
          };
        }>;
      };
    };
  }>;
  pageInfo: PageInfo;
}

interface PageInfo {
  hasNextPage: boolean;
  startCursor?: string;
  endCursor?: string;
  hasPreviousPage: boolean;
}

export interface ProductsResponse {
  products: Products;
}

export interface ProductRequestVariable {
  first?: number
  last?: number
  afterCursor?: string
  beforeCursor?: string
  query?: string;
}
