import { getQueryClient } from "@/utils/get-query-client";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import Classic from "@/components/home/classic";
import Banner from "@/components/home/banner";
import Relive from "@/components/home/relive";
import Categories from "@/components/home/categories";
import Special from "@/components/home/special";
import { customerFeaturesEnabled } from "@/utils/api-config";
import Signup from "@/components/sign-up-section";
import FollowUs from "@/components/home/follow-us";
import { getRecomendations } from "@/services/recomendations-api";

export const dynamic = "force-dynamic";

export default async function Home() {
  const queryClient = getQueryClient();

  await Promise.all([queryClient.prefetchQuery({
    queryKey: ["classic-recommendations"],
    queryFn: getRecomendations.classic,
  }), queryClient.prefetchQuery({
    queryKey: ["categories-recomendations"],
    queryFn: getRecomendations.categories,
  })]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <main className="overflow-hidden">
        <Banner />
        <Relive />
        <Classic />
        <Categories />
        <Special />
        {customerFeaturesEnabled && <Signup />}
        <FollowUs />
      </main>
    </HydrationBoundary>
  );
}
