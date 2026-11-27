import type { CatalogDto } from "@/types/products-interface";

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function catalogFilters(get: (key: string) => string | null | undefined): CatalogDto {
  const number = (key: string, min: number, max: number, integer = false) => {
    const raw = get(key);
    if (!raw?.trim()) return undefined;
    const n = Number(raw);
    return Number.isFinite(n) && n >= min && n <= max && (!integer || Number.isInteger(n)) ? n : undefined;
  };
  const q = get("q")?.trim().slice(0, 100) || undefined;
  const sort = get("sort");
  const categories = get("cat")?.split(",").filter(id => uuid.test(id)).slice(0, 2);
  const min = number("min", 0, 1000000);
  const max = number("max", 0, 1000000);
  return {
    q,
    sort: sort === "asc" || sort === "desc" || sort === "default" ? sort : undefined,
    cat: categories?.length ? categories : undefined,
    min: min !== undefined && max !== undefined && min > max ? max : min,
    max: min !== undefined && max !== undefined && min > max ? min : max,
    page: number("page", 1, 100, true),
    limit: number("limit", 1, 100, true),
  };
}
