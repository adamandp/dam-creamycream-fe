"use client";

import { ReactNode, useEffect, useState } from "react";

export function MockProvider({ children, isMocking }: {
  children: ReactNode;
  isMocking: string;
}) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (isMocking !== "enabled") return;
    let active = true;
    import("@/mocks").then(({ initMocks }) => initMocks()).then(() => {
      if (active) setReady(true);
    }).catch((error) => {
      console.error("MSW startup failed", error);
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, [isMocking]);

  if (isMocking !== "enabled") return <>{children}</>;
  if (failed) return <p role="alert">API mocking failed to start.</p>;
  return ready ? <>{children}</> : null;
}
