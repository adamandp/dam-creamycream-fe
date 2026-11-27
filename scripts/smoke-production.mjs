import assert from "node:assert/strict";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { cp } from "node:fs/promises";
import { once } from "node:events";
import { setTimeout as sleep } from "node:timers/promises";

const id = "f3b1c411-b33a-4af2-9db4-63ef8f8d5b91";
const categoryId = "d9c23722-ac46-4f52-a0e3-312a65d9fd9d";
const product = {
  id, name: "Smoke Test Vanilla", imageUrl: "", description: "Test fixture only",
  rate: 4, price: 25000, discountPrice: null, discountType: null, discountValue: null,
};
const requests = [];
const fixture = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  requests.push({ path: url.pathname, method: req.method, authorization: req.headers.authorization });
  const send = (status, data) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(status === 200 ? { data } : { statusCode: status, message: "Not Found" }));
  };
  if (url.pathname === "/sessions/refresh" && req.method === "POST") return send(401);
  if (req.method !== "GET" || req.headers.authorization) return send(403);
  if (url.pathname === "/products/catalog") {
    if (url.searchParams.get("q") === "missing") return send(404);
    if (url.searchParams.get("q") === "broken") return send(500);
    return send(200, [product]);
  }
  if (url.pathname === "/categories") return send(200, [{ id: categoryId, name: "Classic", description: null, isActive: true }]);
  if (url.pathname === "/recommendations/categories") return send(200, [{ id, imageUrl: "", category: "Classic", categoryId }]);
  if (["/recommendations/classic", "/recommendations/offers"].includes(url.pathname)) return send(200, [product]);
  if (url.pathname === "/product/" + id) return send(200, { ...product, category: "Classic", sales: 10 });
  if (url.pathname === "/product/information/" + id) return send(200, { information: "Vanilla information" });
  if (url.pathname === "/reviews/product/" + id) return send(404);
  if (url.pathname === "/recommendations/related/" + id) return send(200, []);
  return send(404);
});
const listen = async server => { server.listen(0, "127.0.0.1"); await once(server, "listening"); return server.address().port; };
const apiPort = await listen(fixture);
const probe = createServer();
const port = await listen(probe);
await new Promise(resolve => probe.close(resolve));
const env = { ...process.env, CORE_SERVICE_URL: "http://127.0.0.1:" + apiPort, ACCOUNTS_API_URL: "http://127.0.0.1:" + apiPort, NEXT_PUBLIC_API_MOCKING: "enabled", VERCEL: "", HOSTNAME: "127.0.0.1", PORT: String(port), NEXT_TELEMETRY_DISABLED: "1" };
let server;
try {
  const build = spawn("npm", ["run", "build"], { env, stdio: "inherit" });
  const [code] = await once(build, "exit");
  assert.equal(code, 0, "production build failed");
  await cp("public", ".next/standalone/public", { recursive: true, force: true });
  await cp(".next/static", ".next/standalone/.next/static", { recursive: true, force: true });
  server = spawn(process.execPath, [".next/standalone/server.js"], { env, stdio: "inherit" });
  const base = "http://127.0.0.1:" + port;
  let ready = false;
  for (let i = 0; i < 50; i++) {
    try { await fetch(base); ready = true; break; } catch { await sleep(200); }
  }
  assert.ok(ready, "standalone server never started");
  const proxy = await fetch(base + "/core-service/products/catalog");
  assert.equal(proxy.status, 200);
  assert.match(await proxy.text(), /Smoke Test Vanilla/);
  console.log("PASS same-origin core-service rewrite");
  for (const route of ["/", "/shop", "/offers", "/products/" + id]) {
    const response = await fetch(base + route);
    assert.equal(response.status, 200, route);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.equal(response.headers.get("x-frame-options"), "DENY");
    assert.match(await response.text(), /Smoke Test Vanilla/, route);
    console.log("PASS", route);
  }
  for (const route of ["/login", "/carts", "/checkout", "/notifications", "/account", "/orders"]) {
    assert.equal((await fetch(base + route)).status, 200, route);
    console.log("PASS customer route", route);
  }
  const redirect = await fetch(base + "/checkout/thankyou", { redirect: "manual" });
  assert.equal(redirect.status, 307);
  assert.equal(redirect.headers.get("location"), "/orders");
  const refresh = await fetch(base + "/api/store-auth/sessions/refresh", { method: "POST", headers: { "X-Store-CSRF": "1" } });
  assert.equal(refresh.status, 401, "anonymous refresh must remain unauthorized");
  const csrf = await fetch(base + "/api/store-auth/sessions/refresh", { method: "POST" });
  assert.equal(csrf.status, 403, "CSRF guard");
  for (const route of ["/products/not-a-uuid", "/products/805b9f81-bf7d-410f-9dc5-199c82466501"]) {
    assert.equal((await fetch(base + route)).status, 404, route);
    console.log("PASS blocked/missing", route);
  }
  const empty = await fetch(base + "/shop?q=missing");
  assert.equal(empty.status, 200);
  assert.match(await empty.text(), /No products found/);
  assert.ok(requests.every(r => !r.authorization && ((r.method === "GET" && !r.path.startsWith("/auth") && !r.path.startsWith("/carts")) || (r.method === "POST" && r.path === "/sessions/refresh"))));
  console.log("PASS empty catalog, anonymous read-only requests");
} finally {
  if (server && server.exitCode === null) { server.kill("SIGTERM"); await once(server, "exit"); }
  await new Promise(resolve => fixture.close(resolve));
}
