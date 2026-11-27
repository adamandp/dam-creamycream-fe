export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.NEXT_PUBLIC_API_MOCKING === "enabled") {
    const { server } = await import("./mocks/server");
    const { onUnhandledRequest } = await import("./mocks/config");
    server.listen({ onUnhandledRequest });
  }
}
