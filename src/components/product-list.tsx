"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { LabelDialog } from "./label-dialog";
import { DataTable } from "./product-table/table";
import { columns, Product } from "./product-table/column";
import { Products } from "@/model/product";

export interface LabelData {
  barcode: string;
  sku: string;
  price: string;
}

export function ProductList() {
  const [pageParam, setPageParam] = useState<{
    cursor?: string;
    direction?: "NEXT" | "PREV";
  }>({
    cursor: undefined,
    direction: undefined,
  });
  const [searchText, setSearchText] = useState<string>('');
  const { data, isFetching, error } = useQuery<Products>({
    queryKey: ["products", pageParam.direction, pageParam.cursor, searchText],
    queryFn: () => {
      const filteredParams = Object.fromEntries(
        Object.entries(pageParam).filter(([_, value]) => value !== undefined)
      );
      if (searchText) {
        filteredParams.search = searchText;
      }
      const queryParam = new URLSearchParams(filteredParams).toString();
      return fetch(`/api/products?${queryParam}`).then((res) => res.json());
    },
    placeholderData: keepPreviousData,
  });

  const [labelData, setLabelData] = useState<LabelData[]>([]);

  const [isLabelDrawerOpen, setIsLabelDrawerOpen] = useState(false);

  if (error) return <div>Error loading products</div>;

  const onOpenLabel = (product: Product) => {
    const { barcode, sku, price } = product;
    setIsLabelDrawerOpen(true);
    setLabelData([
      {
        barcode,
        sku,
        price,
      },
    ]);
  };
  const onBulkLabel = (products: Product[]) => {
    setIsLabelDrawerOpen(true);
    setLabelData(
      products.map((item) => ({
        barcode: item.barcode,
        sku: item.sku,
        price: item.price,
      }))
    );
  };

  const onOpenChange = (value: boolean) => {
    setIsLabelDrawerOpen(value);
    if (!value) {
      setLabelData([]);
    }
  };

  const products =
    data?.edges
      ?.map((product) =>
        product.node.variants.edges.map((variant) => ({
          id: variant.node.id,
          title: product.node.title,
          color:
            variant.node.selectedOptions.find((opt) => opt.name === "Color")
              ?.value || "-",
          sku: variant.node.sku,
          price: variant.node.price,
          barcode: variant.node.barcode,
          inventoryQuantity: variant.node.inventoryQuantity,
        }))
      )
      .flat() || [];

  const onPaginationChange = (direction: "NEXT" | "PREV") => {
    const cursor =
      direction === "NEXT"
        ? data?.pageInfo.endCursor
        : data?.pageInfo.startCursor;
    setPageParam({
      cursor,
      direction: direction,
    });
  };

  return (
    <div>
      <DataTable
        isLoading={isFetching}
        columns={columns}
        data={products}
        searchText={searchText}
        actions={{
          labelAction: onOpenLabel,
          bulkLabelAction: onBulkLabel,
          onPageChange: onPaginationChange,
          updateSearchText: (value) => {
            setSearchText(value);
            console.log('called')
            setPageParam({ cursor: undefined, direction: undefined });
          },
        }}
        paginationData={{
          hasNextPage: data?.pageInfo.hasNextPage,
          hasPreviousPage: data?.pageInfo.hasPreviousPage,
        }}
      />
      <div className="my-2 text-sm font-semibold ">
        Note: Please Generate Barcode from shopify admin before printing labels
      </div>
      <LabelDialog
        labels={labelData}
        isOpen={isLabelDrawerOpen}
        onOpenChange={onOpenChange}
      />
    </div>
  );
}
