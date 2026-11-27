import { http, HttpResponse, delay } from "msw";
import { apiPath } from "../config";
import { mocksProduct } from "../data/product/product";
import { mocksProductInformation } from "../data/product/product-information";
import { categoryOf, findProduct, getMessage, invalid, notFound, validId } from "./shared";

export const productHandlers = [
  http.get(apiPath("/product/:id"), async ({ params }) => {
    await delay(500);
    const id = String(params.id);
    if (!validId(id)) return invalid();
    const product = findProduct(id);
    if (!product) return notFound("Product");
    return HttpResponse.json({ message: getMessage("Product"), data: { ...product, category: categoryOf(product)?.name ?? "", sales: id === mocksProduct.id ? mocksProduct.sales : 0 } });
  }),
  http.get(apiPath("/product/information/:id"), async ({ params }) => {
    await delay(500);
    const id = String(params.id);
    if (!validId(id)) return invalid();
    const product = findProduct(id);
    if (!product) return notFound("Product");
    return HttpResponse.json({ message: getMessage("Product"), data: id === mocksProduct.id ? mocksProductInformation : { information: product.description } });
  }),
];
