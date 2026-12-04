"use client";

// Client Component because recording the last visited chapter writes to client storage on mount.
import { useEffect } from "react";
import { useLearningStore } from "@/lib/storage";

interface LastVisitedTrackerProps {
  courseSlug: string;
  chapterSlug: string;
}

export function LastVisitedTracker({
  courseSlug,
  chapterSlug,
}: LastVisitedTrackerProps) {
  const { setLastVisited } = useLearningStore();

  useEffect(() => {
    setLastVisited(courseSlug, chapterSlug);
  }, [courseSlug, chapterSlug, setLastVisited]);

  return null;
}
