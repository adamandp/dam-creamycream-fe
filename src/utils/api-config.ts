export const isMocking = process.env.NEXT_PUBLIC_API_MOCKING === "enabled";
const publicApiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001").replace(/\/$/, "");
// Browser uses the same-origin rewrite; Node.js needs an absolute upstream for SSR.
export const apiBaseUrl = typeof window === "undefined" && publicApiUrl.startsWith("/")
  ? (process.env.CORE_SERVICE_URL || "http://localhost:3001").replace(/\/$/, "")
  : publicApiUrl;
export const mockAccessToken = "msw-local-customer";

// Explicit feature switch for catalog-only deployments.
export const customerFeaturesEnabled = process.env.NEXT_PUBLIC_CUSTOMER_FEATURES === "enabled";
