import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-4 px-4 py-24 sm:px-6">
      <p className="text-muted-foreground text-xs font-medium tabular-nums">
        404
      </p>
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground text-sm leading-relaxed">
        The course or chapter you are looking for does not exist or is still in
        draft status.
      </p>
      <Button asChild className="mt-2">
        <Link href="/">Back to courses</Link>
      </Button>
    </div>
  );
}
