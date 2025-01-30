// components/columns.tsx
"use client";
import { ColumnDef, RowData } from "@tanstack/react-table";
import { TagIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "../ui/checkbox";
import { currency } from "@/lib/utils";

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface TableMeta<TData extends RowData> {
    labelAction: (data: Product) => void;
  }
}

export type Product = {
  id: string;
  title: string;
  color: string;
  sku: string;
  price: string;
  barcode: string;
};

export const columns: ColumnDef<Product>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        disabled={!row.getValue("barcode")}
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "title",
    header: "Product Name",
  },
  {
    accessorKey: "color",
    header: "Color",
  },
  {
    accessorKey: "inventoryQuantity",
    header: "Stock",
  },
  {
    accessorKey: "sku",
    header: "SKU",
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"));
      return <div>{currency.format(price)}</div>;
    },
  },
  {
    accessorKey: "barcode",
    header: "Barcode",
  },
  {
    id: "actions",
    cell: ({ table, row }) => {
      const product = row.original;

      return (
        <Button
          size="icon"
          variant="ghost"
          disabled={!row.getValue("barcode")}
          onClick={() => table.options.meta?.labelAction(product)}
        >
          <TagIcon />
        </Button>
      );
    },
  },
];
