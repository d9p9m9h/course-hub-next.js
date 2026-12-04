"use client";

// Client Component because chapter checkmarks read useLearningStore and both
// desktop sidebar collapse and mobile Sheet drawer require interactive state.
import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronLeft,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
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

function ChapterListItems({
  courseSlug,
  currentChapterSlug,
  chapters,
  onNavigate,
}: Pick<
  ChapterSidebarProps,
  "courseSlug" | "currentChapterSlug" | "chapters"
> & {
  onNavigate?: () => void;
}) {
  const { isChapterComplete } = useLearningStore();

  return (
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
                "flex items-start gap-2 rounded-md px-2 py-1.5 text-[13px] transition-colors",
                isCurrent
                  ? "bg-accent text-accent-foreground font-medium"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              <span className="mt-0.5 shrink-0 font-mono text-[11px] tabular-nums">
                {completed ? (
                  <CheckCircle2
                    className="size-3.5 text-emerald-600 dark:text-emerald-400"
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
  );
}

export function ChapterSidebar(props: ChapterSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(true);

  return (
    <>
      <div className="mb-4 flex items-center justify-between border-b pb-3 lg:hidden">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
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
            <div className="border-b px-4 py-2.5">
              <Link
                href={`/courses/${props.courseSlug}`}
                onClick={() => setMobileOpen(false)}
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
              >
                <ChevronLeft className="size-3.5 shrink-0" />
                <span>Course overview</span>
              </Link>
            </div>
            <ScrollArea className="flex-1 p-3">
              <ChapterListItems
                courseSlug={props.courseSlug}
                currentChapterSlug={props.currentChapterSlug}
                chapters={props.chapters}
                onNavigate={() => setMobileOpen(false)}
              />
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

      {desktopOpen ? (
        <aside className="hidden lg:block lg:w-56 lg:shrink-0">
          <nav
            aria-label="Course chapters"
            className="sticky top-20 flex flex-col gap-3"
          >
            {/* Header stays outside Radix ScrollArea (which uses an inner display:table
                wrapper) so long course titles truncate cleanly without clipping the button. */}
            <div className="flex w-full items-center justify-between gap-2">
              <Link
                href={`/courses/${props.courseSlug}`}
                className="text-muted-foreground hover:text-foreground flex min-w-0 flex-1 items-center gap-1 text-xs font-medium transition-colors"
              >
                <ChevronLeft className="size-3.5 shrink-0" />
                <span className="truncate">{props.courseTitle}</span>
              </Link>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setDesktopOpen(false)}
                className="text-muted-foreground hover:text-foreground size-7 shrink-0"
                aria-label="Hide chapters sidebar"
                title="Hide chapters sidebar"
              >
                <PanelLeftClose className="size-4" />
              </Button>
            </div>

            <ScrollArea className="max-h-[calc(100vh-8.5rem)] pr-2">
              <ChapterListItems
                courseSlug={props.courseSlug}
                currentChapterSlug={props.currentChapterSlug}
                chapters={props.chapters}
              />
            </ScrollArea>
          </nav>
        </aside>
      ) : (
        <div className="hidden lg:block lg:shrink-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setDesktopOpen(true)}
            className="sticky top-20 gap-2"
            aria-label="Show chapters sidebar"
          >
            <PanelLeftOpen className="size-4" />
            <span>Chapters</span>
          </Button>
        </div>
      )}
    </>
  );
}
