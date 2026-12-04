"use client";

// Client Component because resuming at the last visited chapter reads from useLearningStore.
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLearningStore } from "@/lib/storage";

interface CourseResumeButtonProps {
  courseSlug: string;
  chapterSlugs: string[];
}

export function CourseResumeButton({
  courseSlug,
  chapterSlugs,
}: CourseResumeButtonProps) {
  const { getLastVisited, getCompletedCount } = useLearningStore();

  if (chapterSlugs.length === 0) {
    return null;
  }

  const lastVisited = getLastVisited(courseSlug);
  const completedCount = getCompletedCount(courseSlug);
  const hasValidLastVisited =
    lastVisited !== undefined && chapterSlugs.includes(lastVisited);

  const targetSlug = hasValidLastVisited ? lastVisited : chapterSlugs[0];
  const isResuming = hasValidLastVisited || completedCount > 0;

  return (
    <Button asChild size="lg" className="gap-2">
      <Link href={`/courses/${courseSlug}/${targetSlug}`}>
        {isResuming ? (
          <>
            <span>Continue learning</span>
            <ArrowRight className="size-4" />
          </>
        ) : (
          <>
            <Play className="size-4" />
            <span>Start course</span>
          </>
        )}
      </Link>
    </Button>
  );
}
