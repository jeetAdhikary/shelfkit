import { gql } from "@/lib/gql";

export const GET_PRODUCTS = gql`
  query GetProducts($cursor: String, $limit: Int!, $query: String) {
    products(first: $limit, after: $cursor, query: $query) {
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        node {
          id
          title
          handle
          description
          descriptionHtml
          productType
          tags
          vendor
          status
          createdAt
          updatedAt
          publishedAt
          options {
            id
            name
            position
            values
          }
          variants(first: 250) {
            edges {
              node {
                id
                title
                sku
                price
                compareAtPrice
                inventoryQuantity
                taxable
                barcode
                selectedOptions {
                  name
                  value
                }
                image {
                  originalSrc
                }
              }
            }
          }
          images(first: 20) {
            edges {
              node {
                id
                originalSrc
                altText
              }
            }
          }
          collections(first: 20) {
            edges {
              node {
                id
                title
              }
            }
          }
        }
      }
    }
  }
`;
