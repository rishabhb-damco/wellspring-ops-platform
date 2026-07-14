import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-paper text-center px-4">
      <div className="h-12 w-12 rounded-full bg-surface-2 flex items-center justify-center">
        <Compass className="h-6 w-6 text-ink-faint" />
      </div>
      <h1 className="text-lg font-bold">Page not found</h1>
      <p className="text-sm text-ink-faint max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved.
      </p>
      <Button asChild className="mt-2">
        <Link href="/dashboard">Back to Dashboard</Link>
      </Button>
    </div>
  );
}
