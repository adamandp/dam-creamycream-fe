import { onUnhandledRequest } from "./config";

let startup: Promise<unknown> | undefined;

export function initMocks() {
  return startup ??= import("./browser").then(({ worker }) =>
    worker.start({ onUnhandledRequest, serviceWorker: { url: "/mockServiceWorker.js" } }),
  );
}
