import "@/styles/globals.css";
import type { Metadata } from "next";
import { archivo, berkshire_swash } from "@/lib/fonts";
import { ThemeProvider } from "@/providers/theme-provider";
import { MockProvider } from "@/providers/mock-provider";
import QueryProvider from "@/providers/query-provider";
import { AuthProvider } from "@/providers/auth-provider";
import StoreProvider from "@/providers/store-provider";

export const metadata: Metadata = {
  title: "Creamy Cream",
  description: "Discover and order your favorite ice cream.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isMocking = process.env.NEXT_PUBLIC_API_MOCKING ?? "disabled";

  return (
    <html
      lang="en"
      className={`${archivo.variable} ${berkshire_swash.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>
        <MockProvider isMocking={isMocking}>
          <QueryProvider>
              <StoreProvider><AuthProvider>
                <ThemeProvider
                  attribute="class"
                  defaultTheme="system"
                  enableSystem
                  disableTransitionOnChange
                >
                  {children}
                </ThemeProvider>
              </AuthProvider></StoreProvider>
          </QueryProvider>
        </MockProvider>
      </body>
    </html>
  );
}
