"use client";

// Client Component because reading per-course progress relies on useLearningStore.
import { Progress } from "@/components/ui/progress";
import { useLearningStore } from "@/lib/storage";

interface CourseProgressBarProps {
  courseSlug: string;
  totalChapters: number;
}

export function CourseProgressBar({
  courseSlug,
  totalChapters,
}: CourseProgressBarProps) {
  const { getCompletedCount } = useLearningStore();
  const completed = Math.min(getCompletedCount(courseSlug), totalChapters);
  const percent =
    totalChapters > 0 ? Math.round((completed / totalChapters) * 100) : 0;

  return (
    <div className="flex flex-col gap-2">
      <div className="text-muted-foreground flex items-center justify-between text-xs tabular-nums">
        <span>
          {completed} of {totalChapters}{" "}
          {totalChapters === 1 ? "chapter" : "chapters"} completed
        </span>
        <span>{percent}%</span>
      </div>
      <Progress value={percent} aria-label={`${percent}% course progress`} />
    </div>
  );
}
