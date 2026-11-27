import { apiBaseUrl } from "@/utils/api-config";

export const apiPath = (path: string) => apiBaseUrl + path;

export function onUnhandledRequest(request: Request, print: { error(): void }) {
  const url = new URL(request.url);
  const base = new URL(apiBaseUrl, typeof window !== "undefined" ? window.location.origin : undefined);
  const prefix = base.pathname.replace(/\/$/, "");
  if (url.origin === base.origin && (!prefix || url.pathname === prefix || url.pathname.startsWith(prefix + "/"))) print.error();
}
