import { HttpResponse } from "msw";
import { mocksProducts } from "../data/products/products";
import { mocksCategories } from "../data/categories/categories";
import { CatalogRes } from "@/types/products-interface";
import { mockAccessToken } from "@/utils/api-config";

export const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export const categoryOf = (product: CatalogRes) => {
  const name = product.imageUrl.split("/").pop()?.replace(/\d+\.png$/, "");
  const map: Record<string, string> = { cake: "Cake", classic: "Classic", cornetto: "Cornetto", "fruit-based": "Fruit-based", gelato: "Gelato", "low-calorie": "Low-calorie", milshake: "Milkshake", vegan: "Vegan" };
  return mocksCategories.find(c => c.name === map[name ?? ""]);
};
export const findProduct = (id: string) => mocksProducts.find(p => p.id === id);
export const getMessage = (name: string) => `📦 ${name} retrieved successfully! Smooth sailing! 😎`;
export const createMessage = (name: string) => `🎉 ${name} created successfully! Welcome aboard! 🚀`;
export const deleteMessage = (name: string) => `🗑️ ${name} deleted successfully! Sayonara! 👋`;
export const fail = (status: number, message: string) => HttpResponse.json({ statusCode: status, message }, { status });
export const notFound = (name: string) => fail(404, `🔍 ${name} not found. Maybe it teleported to another dimension? 🛸`);
export const invalid = () => HttpResponse.json({ statusCode: 400, message: "Validation failed" }, { status: 400 });
export const unauthorized = (request: Request) => request.headers.get("authorization") !== `Bearer ${mockAccessToken}` ? fail(401, "Unauthorized") : null;
export const validId = (id: string) => uuidPattern.test(id);
export function pagination(request: Request) {
  const query = new URL(request.url).searchParams;
  const page = Number(query.get("page") ?? 1);
  const limit = Number(query.get("limit") ?? 10);
  return Number.isInteger(page) && Number.isInteger(limit) && page >= 1 && page <= 100 && limit >= 1 && limit <= 100 ? { page, limit } : null;
}
export function paged<T>(items: T[], page: number, limit: number, name: string) {
  return HttpResponse.json({ message: getMessage(name), data: items.slice((page - 1) * limit, page * limit), paging: { currentPage: page, pageSize: limit, totalItems: items.length, totalPages: Math.ceil(items.length / limit) } });
}
export async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await request.json();
    return body && typeof body === "object" && !Array.isArray(body) ? body as Record<string, unknown> : null;
  } catch { return null; }
}
