import type { NextConfig } from "next";

const productionBuild = process.env.NODE_ENV === "production";
const apiMocking = productionBuild ? "disabled" : (process.env.API_MOCKING ?? "disabled");
const customerFeatures = process.env.NEXT_PUBLIC_CUSTOMER_FEATURES ?? "disabled";

if (productionBuild) {
  if (customerFeatures === "enabled" && !process.env.ACCOUNTS_API_URL) throw new Error("ACCOUNTS_API_URL is required for customer authentication.");
  const raw = process.env.NEXT_PUBLIC_API_URL;
  if (!raw) throw new Error("NEXT_PUBLIC_API_URL is required in production.");
  const api = new URL(raw);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(api.hostname);
  if ((api.protocol !== "https:" && !(local && api.protocol === "http:" && !process.env.VERCEL)) ||
      api.username || api.password || api.search || api.hash) {
    throw new Error("Use an absolute HTTPS API URL without credentials, query or fragment.");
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
        { source: "/accounts-service/api/:path*", destination: "https://creamycream-as.vercel.app/:path*" },
        { source: "/accounts-service/dashboard/:path*", destination: "https://creamycream-as-dashboard.vercel.app/accounts-service/dashboard/:path*" },
        { source: "/core-service/api/:path*", destination: "https://creamycream-cs.vercel.app/:path*" },
        { source: "/payment-service/api/:path*", destination: "https://creamycream-ps.vercel.app/:path*" },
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
