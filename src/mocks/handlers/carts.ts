import { http, HttpResponse, delay } from "msw";
import { apiPath } from "../config";
import { mocksCarts } from "../data/carts/carts";
import { CartItemRes } from "@/types/carts-interface";
import { categoryOf, createMessage, deleteMessage, findProduct, invalid, notFound, paged, pagination, readBody, unauthorized, validId } from "./shared";

const cart = new Map<string, CartItemRes>(mocksCarts.map(item => [item.id, { ...item }]));

export const cartsHandlers = [
  http.get(apiPath("/carts/user"), async ({ request }) => {
    await delay(500);
    const auth = unauthorized(request);
    if (auth) return auth;
    const paging = pagination(request);
    return paging ? paged([...cart.values()], paging.page, paging.limit, cart.size ? "User Cart" : "Cart") : invalid();
  }),
  ...(["add", "remove"] as const).map(action => http.post(apiPath("/carts/user/" + action), async ({ request }) => {
    await delay(500);
    const auth = unauthorized(request);
    if (auth) return auth;
    const body = await readBody(request);
    if (!body || typeof body.productId !== "string" || !validId(body.productId) || typeof body.quantity !== "number" || !Number.isInteger(body.quantity) || body.quantity < 1 || body.quantity > 100) return invalid();
    const product = findProduct(body.productId);
    if (!product) return notFound("Product");
    const previous = cart.get(product.id);
    if (action === "add") {
      cart.set(product.id, { id: product.id, name: product.name, imageUrl: product.imageUrl, category: categoryOf(product)?.name ?? "", price: product.price, discountPrice: product.discountPrice ?? null, qty: (previous?.qty ?? 0) + body.quantity });
    } else {
      if (!previous) return notFound("Cart Item");
      if (previous.qty <= body.quantity) cart.delete(product.id);
      else cart.set(product.id, { ...previous, qty: previous.qty - body.quantity });
    }
    return HttpResponse.json({ message: action === "add" ? createMessage("Cart") : deleteMessage("Cart") }, { status: 201 });
  })),
];
