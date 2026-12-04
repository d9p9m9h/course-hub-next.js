"use client";

// Client Component because filtering and searching the course grid require local state.
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { CourseProgressBar } from "./course-progress-bar";

export interface CatalogCourseItem {
  slug: string;
  title: string;
  description: string;
  level: "beginner" | "intermediate" | "advanced";
  estimatedHours: number;
  tags: string[];
  chapterCount: number;
}

interface CourseCatalogProps {
  courses: CatalogCourseItem[];
}

export function CourseCatalog({ courses }: CourseCatalogProps) {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("all");

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    for (const course of courses) {
      for (const tag of course.tags) {
        tagSet.add(tag);
      }
    }
    return Array.from(tagSet).sort();
  }, [courses]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesTag =
        selectedTag === "all" || course.tags.includes(selectedTag);
      if (!matchesTag) return false;
      if (!needle) return true;
      return (
        course.title.toLowerCase().includes(needle) ||
        course.description.toLowerCase().includes(needle) ||
        course.tags.some((tag) => tag.toLowerCase().includes(needle))
      );
    });
  }, [courses, query, selectedTag]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter courses by title or topic..."
            className="pl-9"
            aria-label="Filter courses"
          />
        </div>

        {allTags.length > 0 && (
          <div
            role="group"
            aria-label="Filter by tag"
            className="bg-muted flex flex-wrap items-center gap-1 rounded-lg p-1"
          >
            <button
              type="button"
              onClick={() => setSelectedTag("all")}
              className={cn(
                "shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors",
                selectedTag === "all"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={cn(
                  "shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors",
                  selectedTag === tag
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="text-muted-foreground rounded-lg border border-dashed py-14 text-center text-sm">
          No courses match your current filter.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <Card
              key={course.slug}
              className="hover:border-foreground/25 justify-between transition-colors"
            >
              <CardHeader>
                <div className="text-muted-foreground flex items-center gap-2 text-xs tabular-nums">
                  <span className="capitalize">{course.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {course.chapterCount}{" "}
                    {course.chapterCount === 1 ? "chapter" : "chapters"}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{course.estimatedHours}h</span>
                </div>
                <CardTitle className="pt-1">
                  <Link
                    href={`/courses/${course.slug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {course.title}
                  </Link>
                </CardTitle>
                <CardDescription>{course.description}</CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-4">
                <div className="text-muted-foreground text-xs">
                  {course.tags.join(" · ")}
                </div>
                <CourseProgressBar
                  courseSlug={course.slug}
                  totalChapters={course.chapterCount}
                />
              </CardContent>

              <CardFooter className="border-t pt-4">
                <Link
                  href={`/courses/${course.slug}`}
                  className="text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
                >
                  <span>Open course</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
