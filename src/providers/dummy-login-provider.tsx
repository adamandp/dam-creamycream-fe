import type { ReactNode } from "react";

// Legacy dummy login endpoint was removed from the remastered backend.
// Real customer authentication will be integrated with Accounts Service later.
export function DummyLoginProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
