import type { NextConfig } from "next";

const productionBuild = process.env.NODE_ENV === "production";
const apiMocking = productionBuild ? "disabled" : (process.env.API_MOCKING ?? "disabled");
const customerFeatures = process.env.NEXT_PUBLIC_CUSTOMER_FEATURES ?? "disabled";

const coreServiceUrl = (process.env.CORE_SERVICE_URL || "https://dam-creamycream-cs.vercel.app").replace(/\/$/, "");
const accountsServiceUrl = (process.env.ACCOUNTS_API_URL || "https://dam-creamycream-as.vercel.app").replace(/\/$/, "");
const paymentServiceUrl = "https://dam-creamycream-ps.vercel.app";
const accountsDashboardUrl = "https://dam-creamycream-as-dashbaord.vercel.app";

function validateApiUrl(raw: string, name: string) {
  const api = new URL(raw);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(api.hostname);
  if ((api.protocol !== "https:" && !(local && api.protocol === "http:" && !process.env.VERCEL)) ||
      api.username || api.password || api.search || api.hash) {
    throw new Error(name + " must be an absolute HTTPS URL without credentials, query or fragment.");
  }
}

if (productionBuild) {
  if (customerFeatures === "enabled") {
    if (!process.env.ACCOUNTS_API_URL) throw new Error("ACCOUNTS_API_URL is required for customer authentication.");
    validateApiUrl(accountsServiceUrl, "ACCOUNTS_API_URL");
  }
  const raw = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
  if (!raw) throw new Error("NEXT_PUBLIC_API_URL is required in production.");
  if (raw === "/core-service" || raw === "/core-service/api") {
    if (!process.env.CORE_SERVICE_URL) throw new Error("CORE_SERVICE_URL is required for server-side commerce requests.");
    validateApiUrl(coreServiceUrl, "CORE_SERVICE_URL");
  } else {
    validateApiUrl(raw, "NEXT_PUBLIC_API_URL");
  }
}

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  env: { NEXT_PUBLIC_API_MOCKING: apiMocking },
  serverExternalPackages: ["msw"],
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/accounts-service/dashboard/:path*", destination: accountsDashboardUrl + "/accounts-service/dashboard/:path*" },
        { source: "/accounts-service/api/:path*", destination: accountsServiceUrl + "/:path*" },
        { source: "/accounts-service/:path*", destination: accountsServiceUrl + "/:path*" },
        { source: "/core-service/api/:path*", destination: coreServiceUrl + "/:path*" },
        { source: "/core-service/:path*", destination: coreServiceUrl + "/:path*" },
        { source: "/payment-service/api/:path*", destination: paymentServiceUrl + "/:path*" },
        { source: "/payment-service/:path*", destination: paymentServiceUrl + "/:path*" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
};

export default nextConfig;
