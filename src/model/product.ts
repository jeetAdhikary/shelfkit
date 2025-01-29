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
            selectedOptions: Array<{
              name: string;
              value: string;
            }>;
          };
        }>;
      };
    };
  }>;
}

export interface ProductsResponse {
  products: Products;
}
