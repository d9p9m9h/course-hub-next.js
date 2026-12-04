"use client";

// Client Component because chapter checkmarks read useLearningStore and mobile navigation uses Sheet state.
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronLeft, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useLearningStore } from "@/lib/storage";
import { cn } from "@/lib/utils";

export interface SidebarChapterItem {
  slug: string;
  title: string;
  order: number;
  minutes: number;
}

interface ChapterSidebarProps {
  courseSlug: string;
  courseTitle: string;
  currentChapterSlug: string;
  chapters: SidebarChapterItem[];
}

function ChapterNavList({
  courseSlug,
  courseTitle,
  currentChapterSlug,
  chapters,
  onNavigate,
}: ChapterSidebarProps & { onNavigate?: () => void }) {
  const { isChapterComplete } = useLearningStore();

  return (
    <nav aria-label="Course chapters" className="flex flex-col gap-4">
      <Link
        href={`/courses/${courseSlug}`}
        onClick={onNavigate}
        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
      >
        <ChevronLeft className="size-3.5" />
        <span className="truncate">{courseTitle}</span>
      </Link>

      <ol className="flex flex-col gap-1">
        {chapters.map((chapter) => {
          const isCurrent = chapter.slug === currentChapterSlug;
          const completed = isChapterComplete(courseSlug, chapter.slug);

          return (
            <li key={chapter.slug}>
              <Link
                href={`/courses/${courseSlug}/${chapter.slug}`}
                onClick={onNavigate}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "flex items-start gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors",
                  isCurrent
                    ? "bg-accent text-accent-foreground font-medium"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                <span className="mt-0.5 shrink-0 font-mono text-xs tabular-nums">
                  {completed ? (
                    <CheckCircle2
                      className="size-4 text-emerald-600 dark:text-emerald-400"
                      aria-label="Completed"
                    />
                  ) : (
                    <span className="inline-block w-4 text-center">
                      {String(chapter.order).padStart(2, "0")}
                    </span>
                  )}
                </span>
                <span className="min-w-0 flex-1 leading-snug">
                  {chapter.title}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function ChapterSidebar(props: ChapterSidebarProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="mb-4 flex items-center justify-between border-b pb-3 lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <Menu className="size-4" />
              <span>Chapters</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle className="truncate pr-6">
                {props.courseTitle}
              </SheetTitle>
            </SheetHeader>
            <ScrollArea className="flex-1 p-4">
              <ChapterNavList {...props} onNavigate={() => setOpen(false)} />
            </ScrollArea>
          </SheetContent>
        </Sheet>

        <Link
          href={`/courses/${props.courseSlug}`}
          className="text-muted-foreground hover:text-foreground truncate pl-4 text-xs"
        >
          Course overview
        </Link>
      </div>

      <aside className="hidden lg:block lg:w-64 lg:shrink-0">
        <div className="sticky top-20">
          <ScrollArea className="max-h-[calc(100vh-6.5rem)] pr-3">
            <ChapterNavList {...props} />
          </ScrollArea>
        </div>
      </aside>
    </>
  );
}
