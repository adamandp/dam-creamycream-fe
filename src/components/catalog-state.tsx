"use client";

import { Button } from "@/components/ui/button";

export default function CatalogState({ message, retry }: { message: string; retry?: () => void }) {
  return <div className="w-full py-10 text-center text-muted-foreground" role={retry ? "alert" : "status"}>
    <p>{message}</p>
    {retry && <Button variant="outline" className="mt-3" onClick={retry}>Try again</Button>}
  </div>;
}
