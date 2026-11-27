import { http, delay } from "msw";
import { apiPath } from "../config";
import { mocksCategories } from "../data/categories/categories";
import { invalid, paged, pagination } from "./shared";

export const categoriesHandlers = [
  http.get(apiPath("/categories"), async ({ request }) => {
    await delay(500);
    const paging = pagination(request);
    return paging ? paged(mocksCategories, paging.page, paging.limit, "category") : invalid();
  }),
];
