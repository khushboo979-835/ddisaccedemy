"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md rounded-[32px] border border-[#D9E5F7] bg-white p-8 text-center soft-shadow">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF2FF] text-[#0057E7]">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-[#0F172A]">
          Something went wrong
        </h2>
        <p className="mt-2 text-sm text-[#475569]">
          We encountered a temporary glitch loading this view. Please try again.
        </p>
        <Button onClick={reset} className="mt-6">
          <RefreshCw className="h-4 w-4" /> Try Again
        </Button>
      </div>
    </main>
  );
}
