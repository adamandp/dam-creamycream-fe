import { http, HttpResponse, delay } from "msw";
import { apiPath } from "../config";
import { mocksProducts } from "../data/products/products";
import { mocksCategories } from "../data/categories/categories";
import { mocksRecomendationsClassic } from "../data/recomendations/recomendations-classic";
import { mocksOffersRecomendations } from "../data/recomendations/recomendations-offers";
import { categoryOf, findProduct, getMessage, invalid, notFound, validId } from "./shared";

export const recomendationsHandlers = [
  http.get(apiPath("/recommendations/classic"), async () => {
    await delay(500);
    return HttpResponse.json({ message: getMessage("Classic Recommendations"), data: mocksRecomendationsClassic });
  }),
  http.get(apiPath("/recommendations/categories"), async () => {
    await delay(500);
    const data = mocksCategories.flatMap(category => {
      const product = mocksProducts.find(p => categoryOf(p)?.id === category.id);
      return product ? [{ id: product.id, imageUrl: product.imageUrl, category: category.name, categoryId: category.id }] : [];
    });
    return HttpResponse.json({ message: getMessage("Categories Recommendations"), data });
  }),
  http.get(apiPath("/recommendations/offers"), async () => {
    await delay(500);
    return HttpResponse.json({ message: getMessage("Offer Recommendations"), data: mocksOffersRecomendations });
  }),
  http.get(apiPath("/recommendations/related/:id"), async ({ params }) => {
    await delay(500);
    const id = String(params.id);
    if (!validId(id)) return invalid();
    const target = findProduct(id);
    if (!target) return notFound("Related Recommendations");
    const rest = mocksProducts.filter(p => p.id !== id).sort((a,b) => b.rate - a.rate);
    const same = rest.filter(p => categoryOf(p)?.id === categoryOf(target)?.id);
    const data = [...same, ...rest.filter(p => !same.includes(p))].slice(0,5);
    return HttpResponse.json({ message: getMessage("Related Recommendations"), data });
  }),
];
