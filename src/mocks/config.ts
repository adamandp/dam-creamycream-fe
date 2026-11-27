import { apiBaseUrl } from "@/utils/api-config";

export const apiPath = (path: string) => apiBaseUrl + path;

export function onUnhandledRequest(request: Request, print: { error(): void }) {
  if (new URL(request.url).origin === new URL(apiBaseUrl, typeof window !== "undefined" ? window.location.origin : undefined).origin) print.error();
}
