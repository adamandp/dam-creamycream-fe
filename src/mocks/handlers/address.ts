import { http, HttpResponse, delay } from "msw";
import { apiPath } from "../config";
import { mocksAddress } from "../data/address/address";
import { getMessage, unauthorized } from "./shared";
export const addressHandlers = [
  http.get(apiPath("/addresses/user"), async ({ request }) => {
    await delay(500);
    return unauthorized(request) ?? HttpResponse.json({ message: getMessage("User Address"), data: mocksAddress });
  }),
];
