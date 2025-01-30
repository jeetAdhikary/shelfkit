"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { currency } from "@/lib/utils";
import { Products } from "@/model/product";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { LabelData, LabelDialog } from "./label-dialog";
import { Button } from "./ui/button";
import { Tag } from "lucide-react";

export function ProductSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [labelData, setLabelData] = useState<LabelData[]>([]);

  const [isLabelDrawerOpen, setIsLabelDrawerOpen] = useState(false);

  const { data, isLoading } = useQuery<Products>({
    queryKey: ["products", searchTerm],
    queryFn: () =>
      fetch(`/api/products?search=${encodeURIComponent(searchTerm)}`).then(
        (res) => res.json()
      ),
    enabled: !!searchTerm,
  });

  const onOpenLabel = (barcode: string, sku: string, price: string) => {
    setIsLabelDrawerOpen(true);
    setLabelData([
      {
        barcode,
        sku,
        price,
      },
    ]);
  };

  const onOpenChange = (value: boolean) => {
    setIsLabelDrawerOpen(value);
    if (!value) {
      setLabelData([]);
    }
  };

  return (
    <div className="space-y-4 mx-auto my-10 flex flex-col items-center max-w-3xl">
      <Input
        type="text"
        placeholder="Search by SKU or Barcode..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="max-w-sm"
      />
      <div className="my-2 text-sm text-center font-semibold ">
        Note: Please Generate Barcode from shopify admin before printing labels
      </div>

      {isLoading ? (
        <div>Searching...</div>
      ) : data ? (
        <div className="w-full">
          {data.edges.map((product) =>
            product.node.variants.edges.map((variant) => (
              <Card
                key={variant.node.id}
                className="hover:shadow-lg transition-shadow mb-3"
              >
                <CardHeader>
                  <CardTitle className="text-lg">
                    {product.node.title}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    {variant.node.selectedOptions.find(
                      (opt) => opt.name === "Color"
                    )?.value && (
                      <Badge variant="secondary">
                        {
                          variant.node.selectedOptions.find(
                            (opt) => opt.name === "Color"
                          )?.value
                        }
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">SKU</span>
                    <span className="font-medium">{variant.node.sku}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Price</span>
                    <span className="font-medium text-green-600">
                      {currency.format(parseFloat(variant.node.price))}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      Stock Quantity
                    </span>
                    <span className="font-medium">
                      {variant.node.inventoryQuantity}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Barcode</span>
                    <span className="font-mono text-sm">
                      {variant.node.barcode}
                    </span>
                  </div>
                </CardContent>
                <CardFooter className="justify-end">
                  <Button
                    onClick={() =>
                      onOpenLabel(
                        variant.node.barcode,
                        variant.node.sku,
                        variant.node.price
                      )
                    }
                    disabled={!variant.node.barcode}
                  >
                    <Tag /> Print Label
                  </Button>
                </CardFooter>
              </Card>
            ))
          )}
        </div>
      ) : null}
      <LabelDialog
        labels={labelData}
        isOpen={isLabelDrawerOpen}
        onOpenChange={onOpenChange}
      />
    </div>
  );
}
