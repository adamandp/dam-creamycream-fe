import { http, HttpResponse, delay } from "msw";
import { apiPath } from "../config";
import { mocksProductReview } from "../data/review/product-review";
import { mocksProduct } from "../data/product/product";
import { ReviewRes } from "@/types/review-interface";
import { createMessage, findProduct, invalid, notFound, paged, pagination, readBody, unauthorized, validId } from "./shared";

const reviews = new Map<string, ReviewRes[]>([[mocksProduct.id, mocksProductReview.map(review => ({ ...review }))]]);

export const reviewHandlers = [
  http.post(apiPath("/reviews"), async ({ request }) => {
    await delay(500);
    const auth = unauthorized(request);
    if (auth) return auth;
    const body = await readBody(request);
    if (!body || typeof body.productId !== "string" || !validId(body.productId) || typeof body.rating !== "number" || body.rating < 1 || body.rating > 5 ||
      (body.comment != null && (typeof body.comment !== "string" || body.comment.length < 1 || body.comment.length > 255))) return invalid();
    if (!findProduct(body.productId)) return notFound("Product");
    const existing = reviews.get(body.productId) ?? [];
    reviews.set(body.productId, [{ id: crypto.randomUUID(), name: "Customer", imageUrl: null, rate: body.rating, comment: typeof body.comment === "string" ? body.comment : null, createdAt: new Date().toISOString() }, ...existing]);
    return HttpResponse.json({ message: createMessage("Review") }, { status: 201 });
  }),
  http.get(apiPath("/reviews/product/:id"), async ({ params, request }) => {
    await delay(500);
    const id = String(params.id);
    const paging = pagination(request);
    if (!validId(id) || !paging) return invalid();
    if (!findProduct(id)) return notFound("Product");
    const data = reviews.get(id) ?? [];
    if (!data.length) return notFound("Review");
    return paged(data, paging.page, paging.limit, "Review");
  }),
];
