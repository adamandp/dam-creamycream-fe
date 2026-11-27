import { http, HttpResponse, delay } from "msw";
import { apiPath } from "../config";
import { mocksShipmentMethod } from "../data/shipment/shipment-method";
import { invalid, readBody, unauthorized } from "./shared";

export const shipmentHandlers = [
  http.post(apiPath("/shipments/cost"), async ({ request }) => {
    await delay(500);
    const auth = unauthorized(request);
    if (auth) return auth;
    const body = await readBody(request);
    if (!body || Object.keys(body).some(key => !["origin", "destination", "weight"].includes(key)) ||
      !["origin", "destination", "weight"].every(key => typeof body[key] === "number" && Number.isFinite(body[key]))) return invalid();
    return HttpResponse.json({ message: "Success", status: 200, data: mocksShipmentMethod }, { status: 201 });
  }),
];
