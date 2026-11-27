export const isMocking = process.env.NEXT_PUBLIC_API_MOCKING === "enabled";
export const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001").replace(/\/$/, "");
export const mockAccessToken = "msw-local-customer";

// Explicit feature switch for catalog-only deployments.
export const customerFeaturesEnabled = process.env.NEXT_PUBLIC_CUSTOMER_FEATURES === "enabled";
