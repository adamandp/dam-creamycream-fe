export const isMocking = process.env.NEXT_PUBLIC_API_MOCKING === "enabled";

// Browser uses the same-origin rewrite; SSR calls the absolute upstream.
export const apiBaseUrl = typeof window === "undefined"
  ? (process.env.CORE_SERVICE_URL || "http://localhost:3001").replace(/\/$/, "")
  : "/core-service";
export const mockAccessToken = "msw-local-customer";
