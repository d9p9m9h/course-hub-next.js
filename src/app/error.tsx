"use client";

// Error boundary must be a Client Component in Next.js App Router.
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-16 sm:px-6">
      <Alert variant="destructive">
        <AlertCircle className="size-4" />
        <AlertTitle>Unable to load course content</AlertTitle>
        <AlertDescription className="mt-1 font-mono text-xs break-words">
          {error.message || "An unexpected error occurred while rendering."}
        </AlertDescription>
      </Alert>

      <div className="flex items-center gap-3">
        <Button type="button" onClick={reset}>
          Try again
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Back to courses</Link>
        </Button>
      </div>
    </div>
  );
}
