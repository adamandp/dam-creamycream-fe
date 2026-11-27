import { http, delay } from "msw";
import { apiPath } from "../config";
import { mocksProducts } from "../data/products/products";
import { categoryOf, invalid, notFound, paged, pagination } from "./shared";

export const productsHandlers = [
  http.get(apiPath("/products/catalog"), async ({ request }) => {
    await delay(500);
    const params = new URL(request.url).searchParams;
    const paging = pagination(request);
    const q = params.get("q");
    const sort = params.get("sort") ?? "default";
    const cat = params.get("cat");
    const min = params.has("min") ? Number(params.get("min")) : undefined;
    const max = params.has("max") ? Number(params.get("max")) : undefined;
    if (!paging || !["asc", "desc", "default"].includes(sort) ||
      [...params.keys()].some(key => !["q","sort","cat","min","max","page","limit"].includes(key)) ||
      (q !== null && (q.length < 1 || q.length > 100)) ||
      (cat !== null && (cat.length < 1 || cat.length > 100)) ||
      [min, max].some(n => n !== undefined && (!Number.isFinite(n) || n < 0 || n > 1000000))) return invalid();
    const products = mocksProducts.filter(p =>
      (!q || (p.name + " " + p.description).toLowerCase().includes(q.toLowerCase())) &&
      (!cat || cat.split(",").includes(categoryOf(p)?.id ?? "")) &&
      (min === undefined || p.price >= min) && (max === undefined || p.price <= max)
    );
    if (sort === "asc") products.sort((a,b) => a.price - b.price);
    if (sort === "desc") products.sort((a,b) => b.price - a.price);
    if (!products.length && paging.page === 1) return notFound("Product");
    return paged(products, paging.page, paging.limit, "Product");
  }),
];
