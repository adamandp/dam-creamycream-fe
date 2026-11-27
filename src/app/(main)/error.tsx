"use client";
import CatalogState from "@/components/catalog-state";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <CatalogState message="This page is temporarily unavailable." retry={reset} />;
}
