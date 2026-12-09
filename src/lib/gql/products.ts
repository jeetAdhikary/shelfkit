import { gql } from ".";

export const GET_PRODUCTS_FOR_BARCODE = gql`
  query GetProducts(
    $first: Int
    $last: Int
    $query: String
    $beforeCursor: String
    $afterCursor: String
  ) {
    products(
      first: $first
      last: $last
      query: $query
      sortKey: UPDATED_AT
      reverse: true
      after: $afterCursor
      before: $beforeCursor
    ) {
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
