"use client";

import CatalogState from "@/components/catalog-state";
import { useQuery } from "@tanstack/react-query";
import Carousel from "../carousel/carousel";
import CardProduct from "../product-card";
import CardProductSkeleton from "../product-card-skeleton";
import { getRecomendations } from "@/services/recomendations-api";

export default function RelatedProduct({ id }: { id: string }) {
  const { data: relatedProducts, isLoading, isError, refetch } = useQuery({
    queryKey: ["related-recomendations", id],
    queryFn: () => getRecomendations.related(id),
  });

  return (
    <div className="grid gap-c-10 place-items-center overflow-hidden ">
      <section className="grid gap-c-5 text-center">
        <h1 className="title-text">
          Related <span>Products</span>
        </h1>
        <h2 className="desc-text">
          Explore similar products that match your interests and preferences.
        </h2>
      </section>
      <section className="grid place-items-center">
        {isError ? (
          <CatalogState message="Unable to load this section." retry={() => void refetch()} />
        ) : !isLoading && !relatedProducts?.length ? (
          <CatalogState message="Nothing to display yet." />
        ) : isLoading ? (
          <Carousel
            options={{ loop: true }}
            size={280}
            spacing={20}
            visibleSlides={5}
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <article className="mx-2 lg:mx-auto" key={index}>
                <CardProductSkeleton />
              </article>
            ))}
          </Carousel>
        ) : (
          <Carousel
            options={{ loop: true }}
            size={280}
            spacing={20}
            visibleSlides={relatedProducts?.length}
          >
            {relatedProducts?.map((item) => (
              <article className="mx-2 lg:mx-auto" key={item.id}>
                <CardProduct {...item} />
              </article>
            ))}
          </Carousel>
        )}
      </section>
    </div>
  );
}
