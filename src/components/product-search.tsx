"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { currency } from "@/lib/utils";
import { Products } from "@/model/product";

export function ProductSearch() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data, isLoading } = useQuery<Products>({
    queryKey: ["products", searchTerm],
    queryFn: () =>
      fetch(`/api/products?search=${encodeURIComponent(searchTerm)}`).then(
        (res) => res.json()
      ),
    enabled: !!searchTerm,
  });

  return (
    <div className="space-y-4">
      <Input
        type="text"
        placeholder="Search by SKU or Barcode..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="max-w-sm"
      />

      {isLoading ? (
        <div>Searching...</div>
      ) : data ? (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead>Color</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Barcode</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.edges.map((product) =>
                product.node.variants.edges.map((variant) => (
                  <TableRow key={variant.node.id}>
                    <TableCell>{product.node.title}</TableCell>
                    <TableCell>
                      {variant.node.selectedOptions.find(
                        (opt) => opt.name === "Color"
                      )?.value || "-"}
                    </TableCell>
                    <TableCell>{variant.node.sku}</TableCell>
                    <TableCell>
                      {currency.format(parseFloat(variant.node.price))}
                    </TableCell>
                    <TableCell>{variant.node.barcode}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      ) : null}
    </div>
  );
}
