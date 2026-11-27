"use client";

import { productsApi } from "@/services/products-api";
import { useQuery } from "@tanstack/react-query";
import CardProduct from "../product-card";
import CardProductSkeleton from "../product-card-skeleton";
import { catalogFilters } from "@/utils/catalog-filters";
import CatalogState from "@/components/catalog-state";
import { useSearchParams,useRouter,usePathname } from "next/navigation";

export default function ProductCatalog() {
  const searchParams = useSearchParams();
  const router=useRouter(),pathname=usePathname();

  const filters = catalogFilters(key => searchParams.get(key));

  const { data: result, isLoading, isError, refetch } = useQuery({
    queryKey: ["catalog", filters],
    queryFn: () => productsApi.getCatalog(filters),
  });

  const products=result?.data??[];
  const page=result?.paging?.currentPage??filters.page??1;
  const total=result?.paging?.totalPages??1;
  function navigate(next:number){const p=new URLSearchParams(searchParams.toString());p.set("page",String(next));router.push(pathname+"?"+p.toString());}
  if (isError) return <CatalogState message="Unable to load products." retry={() => void refetch()} />;

  return (
    <div className="w-full grid gap-5"><div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-c-4 justify-center w-full lg:grid-cols-3 xl:grid-cols-4">
      {isLoading
        ? Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="w-full">
              <CardProductSkeleton className="w-full" />
            </div>
          ))
        : products?.map((item) => (
            <div key={item.id} className="w-full">
              <CardProduct {...item} className="w-full" />
            </div>
          ))}

      {!isLoading && products?.length === 0 && (
        <div className="col-span-full py-20 text-center text-gray-500">
          No products found. Try adjusting your filters!
        </div>
      )}
    </div>{total>1&&<div className="flex justify-center items-center gap-4"><button type="button" disabled={page<=1} onClick={()=>navigate(page-1)} className="border rounded-lg px-4 py-2 disabled:opacity-40">Previous</button><span>Page {page} of {total}</span><button type="button" disabled={page>=total} onClick={()=>navigate(page+1)} className="border rounded-lg px-4 py-2 disabled:opacity-40">Next</button></div>}</div>
  );
}
