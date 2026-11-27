export function catalogImage(value?: string | null): string {
  if (!value) return "/logo.svg";
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return value;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && url.hostname === "res.cloudinary.com" &&
        !url.username && !url.password && !url.port) return value;
  } catch { /* Invalid or unsupported image. */ }
  return "/logo.svg";
}
