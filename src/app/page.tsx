"use client";

import Header from "@/components/header";
import { ProductList } from "@/components/product-list";
import { ProductSearch } from "@/components/product-search";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  return (
    <>
      <Header />
      <div className="container mx-auto py-5 px-2">
        {/* <Tabs defaultValue="list">
          <div className="flex w-full justify-center">
            <TabsList>
              <TabsTrigger value="list">Product List</TabsTrigger>
              <TabsTrigger value="search">Product Search</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="list">
            <ProductList />
          </TabsContent>
          <TabsContent value="search">
            <ProductSearch />
          </TabsContent>
        </Tabs> */}
        <ProductList />
      </div>
    </>
  );
}
