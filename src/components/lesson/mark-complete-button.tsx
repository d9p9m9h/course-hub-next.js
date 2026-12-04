"use client";

// Client Component because toggling chapter completion updates client progress storage.
import { CheckCircle2, Circle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useLearningStore } from "@/lib/storage";

interface MarkCompleteButtonProps {
  courseSlug: string;
  chapterSlug: string;
}

export function MarkCompleteButton({
  courseSlug,
  chapterSlug,
}: MarkCompleteButtonProps) {
  const { isChapterComplete, setChapterComplete } = useLearningStore();
  const completed = isChapterComplete(courseSlug, chapterSlug);

  function handleToggle() {
    const nextState = !completed;
    setChapterComplete(courseSlug, chapterSlug, nextState);
    toast.success(
      nextState ? "Chapter marked as complete" : "Chapter marked as incomplete"
    );
  }

  return (
    <Button
      type="button"
      variant={completed ? "secondary" : "default"}
      onClick={handleToggle}
      aria-pressed={completed}
      className="gap-2"
    >
      {completed ? (
        <>
          <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
          <span>Completed</span>
        </>
      ) : (
        <>
          <Circle className="size-4" />
          <span>Mark as complete</span>
        </>
      )}
    </Button>
  );
}
