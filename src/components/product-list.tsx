"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { LabelDialog } from "./label-dialog";
import { DataTable } from "./product-table/table";
import { columns, Product } from "./product-table/column";
import { Products } from "@/model/product";

interface LabelData {
  barcode: string;
  sku: string;
  price: string;
}

export function ProductList() {
  const { data, isLoading, error } = useQuery<Products>({
    queryKey: ["products"],
    queryFn: () => fetch("/api/products").then((res) => res.json()),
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
        }))
      )
      .flat() || [];

  return (
    <div>
      <DataTable
        isLoading={isLoading}
        columns={columns}
        data={products}
        actions={{ labelAction: onOpenLabel, bulkLabelAction: onBulkLabel }}
      />
      <LabelDialog
        labels={labelData}
        isOpen={isLabelDrawerOpen}
        onOpenChange={onOpenChange}
      />
    </div>
  );
}
