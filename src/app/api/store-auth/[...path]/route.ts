import { NextRequest } from "next/server";

const allowed = new Set(["POST auth/login/customer", "POST auth/register", "POST auth/logout", "POST sessions/refresh", "GET users/me", "PATCH users/me", "PUT users/me/password"]);
async function proxy(req: NextRequest, context: { params: Promise<{path: string[]}> }) {
  const path = (await context.params).path.join("/");
  if (!allowed.has(req.method + " " + path)) return new Response(null, {status: 404});
  if (req.method !== "GET" && (req.headers.get("x-store-csrf") !== "1" || req.headers.get("sec-fetch-site") === "cross-site")) return new Response(null, {status: 403});
  const base = process.env.ACCOUNTS_API_URL;
  if (!base) return Response.json({errors:"Accounts API is not configured"},{status:503});
  const headers = new Headers({Accept:"application/json","X-Accounts-CSRF":"1"});
  const authorization = req.headers.get("authorization");
  if (authorization) headers.set("authorization",authorization);
  const refresh = req.cookies.get("storefrontRefreshToken")?.value;
  if (refresh) headers.set("cookie","refreshToken="+refresh);
  if (req.method !== "GET") headers.set("content-type","application/json");
  try {
    const upstream = await fetch(base.replace(/\/$/,"")+"/"+path,{method:req.method,headers,body:req.method==="GET"?undefined:await req.text()||undefined,cache:"no-store",redirect:"manual",signal:AbortSignal.timeout(15000)});
    const outgoing = new Headers({"Content-Type":upstream.headers.get("content-type")||"application/json","Cache-Control":"no-store"});
    for (const cookie of upstream.headers.getSetCookie()) {
      if (cookie.startsWith("refreshToken=")) outgoing.append("Set-Cookie",cookie.replace(/^refreshToken=/,"storefrontRefreshToken=").replace(/;\s*Path=[^;]*/i,"; Path=/api/store-auth").replace(/;\s*Domain=[^;]*/i,""));
    }
    return new Response(upstream.body,{status:upstream.status,headers:outgoing});
  } catch { return Response.json({errors:"Accounts service unavailable"},{status:502}); }
}
export {proxy as GET,proxy as POST,proxy as PATCH,proxy as PUT};
