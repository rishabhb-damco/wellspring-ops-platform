"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
      <div className="h-12 w-12 rounded-full bg-danger-soft flex items-center justify-center">
        <AlertTriangle className="h-6 w-6 text-danger" />
      </div>
      <h2 className="text-base font-bold">This page hit an error</h2>
      <p className="text-sm text-ink-faint max-w-sm">
        The rest of the app is unaffected — the sidebar and navigation still work.
      </p>
      <Button onClick={reset}>Retry</Button>
    </div>
  );
}
