import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-14 text-center">
      <div className="h-11 w-11 rounded-full bg-danger-soft flex items-center justify-center mb-1">
        <AlertTriangle className="h-5 w-5 text-danger" />
      </div>
      <p className="text-sm font-semibold">Something went wrong loading this data</p>
      <p className="text-xs text-ink-faint">The mock service failed to respond. Try again.</p>
      {onRetry && (
        <Button size="sm" variant="secondary" className="mt-2" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}
