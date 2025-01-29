"use client";

import { ProductList } from "@/components/product-list";
import { ProductSearch } from "@/components/product-search";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  return (
    <div className="container mx-auto py-10">
      <Tabs defaultValue="list" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="list">Product List</TabsTrigger>
          <TabsTrigger value="search">Product Search</TabsTrigger>
        </TabsList>
        <TabsContent value="list">
          <ProductList />
        </TabsContent>
        <TabsContent value="search">
          <ProductSearch />
        </TabsContent>
      </Tabs>
    </div>
  )
}
