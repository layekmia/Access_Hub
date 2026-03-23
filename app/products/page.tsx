import { Suspense } from "react";
import ProductsClient from "./ProductsPage";
import { ProductLoader } from "@/components/ProductLoader";

interface PageProps {
  searchParams:
    | Promise<{ [key: string]: string | string[] | undefined }>
    | { [key: string]: string | string[] | undefined };
}

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const category = params?.category as string;

  return (
    <Suspense fallback={<ProductLoader />}>
      <ProductsClient category={category} />
    </Suspense>
  );
}
