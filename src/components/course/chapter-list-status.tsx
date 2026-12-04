"use client";

// Client Component because chapter completion status comes from client progress storage.
import { CheckCircle2 } from "lucide-react";
import { useLearningStore } from "@/lib/storage";

interface ChapterListStatusProps {
  courseSlug: string;
  chapterSlug: string;
  order: number;
}

export function ChapterListStatus({
  courseSlug,
  chapterSlug,
  order,
}: ChapterListStatusProps) {
  const { isChapterComplete } = useLearningStore();
  const completed = isChapterComplete(courseSlug, chapterSlug);

  if (completed) {
    return (
      <span
        className="flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        aria-label="Chapter completed"
      >
        <CheckCircle2 className="size-4" />
      </span>
    );
  }

  return (
    <span className="text-muted-foreground flex size-7 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-medium tabular-nums">
      {String(order).padStart(2, "0")}
    </span>
  );
}
