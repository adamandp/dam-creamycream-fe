import ProductDescriptionSection from "@/components/products/products-description-section";
import RelatedProduct from "@/components/products/products-related";
import TabsProduct from "@/components/products/products-tabs-section";
import { productApi } from "@/services/product-api";
import { getQueryClient } from "@/utils/get-query-client";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { notFound } from "next/navigation";

interface PageProps { params: Promise<{ slug: string }> }

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(slug)) notFound();
  const queryClient = getQueryClient();
  const product = await queryClient.fetchQuery({ queryKey: ["product", slug], queryFn: () => productApi.getProduct(slug), retry: false });
  if (!product) notFound();

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="content-container py-c-10 w-full">
        <ProductDescriptionSection slug={slug} />
        <TabsProduct slug={slug} />
        <RelatedProduct id={slug} />
      </div>
    </HydrationBoundary>
  );
}
