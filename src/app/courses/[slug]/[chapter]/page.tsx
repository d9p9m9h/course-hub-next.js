// Server Component: statically generated at build time for every chapter
// in every published course. Markdown and Shiki run strictly on the server.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ChapterSidebar } from "@/components/lesson/chapter-sidebar";
import { LastVisitedTracker } from "@/components/lesson/last-visited-tracker";
import { MarkCompleteButton } from "@/components/lesson/mark-complete-button";
import { ReadingProgressBar } from "@/components/lesson/reading-progress-bar";
import { TableOfContents } from "@/components/lesson/table-of-contents";
import { MarkdownRenderer } from "@/components/markdown/markdown-renderer";
import { Button } from "@/components/ui/button";
import { getAllCourses, getChapter, getCourse } from "@/lib/content";

export const dynamicParams = false;

interface LessonPageProps {
  params: Promise<{ slug: string; chapter: string }>;
}

export async function generateStaticParams() {
  const courses = await getAllCourses();
  const params: Array<{ slug: string; chapter: string }> = [];

  for (const course of courses) {
    for (const chapter of course.chapters) {
      params.push({
        slug: course.slug,
        chapter: chapter.slug,
      });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { slug, chapter: chapterSlug } = await params;
  const [course, chapter] = await Promise.all([
    getCourse(slug),
    getChapter(slug, chapterSlug),
  ]);

  if (!course || !chapter) {
    return { title: "Lesson not found" };
  }

  return {
    title: `${chapter.title} · ${course.title}`,
    description: chapter.summary,
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug, chapter: chapterSlug } = await params;
  const [course, chapter] = await Promise.all([
    getCourse(slug),
    getChapter(slug, chapterSlug),
  ]);

  if (!course || !chapter) {
    notFound();
  }

  const currentIndex = course.chapters.findIndex(
    (item) => item.slug === chapter.slug
  );
  const previousChapter =
    currentIndex > 0 ? course.chapters[currentIndex - 1] : null;
  const nextChapter =
    currentIndex >= 0 && currentIndex < course.chapters.length - 1
      ? course.chapters[currentIndex + 1]
      : null;

  const sidebarItems = course.chapters.map((item) => ({
    slug: item.slug,
    title: item.title,
    order: item.order,
    minutes: item.minutes,
  }));

  return (
    <>
      <ReadingProgressBar />
      <LastVisitedTracker courseSlug={course.slug} chapterSlug={chapter.slug} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <ChapterSidebar
            courseSlug={course.slug}
            courseTitle={course.title}
            currentChapterSlug={chapter.slug}
            chapters={sidebarItems}
          />

          <article
            lang={course.language}
            className="min-w-0 flex-1 lg:mx-auto lg:max-w-[65ch]"
          >
            <header className="mb-8 border-b pb-6">
              <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs tabular-nums">
                <span>Chapter {String(chapter.order).padStart(2, "0")}</span>
                <span aria-hidden="true">·</span>
                <span>{chapter.minutes} min lesson</span>
                <span aria-hidden="true">·</span>
                <span>~{chapter.readingMinutes} min read</span>
              </div>

              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance">
                {chapter.title}
              </h1>
              <p className="text-muted-foreground mt-2 text-base leading-relaxed">
                {chapter.summary}
              </p>

              {chapter.objectives.length > 0 && (
                <div className="bg-muted/35 mt-5 rounded-lg border p-4">
                  <h2 className="text-foreground text-xs font-semibold">
                    In this chapter you will learn
                  </h2>
                  <ul className="text-muted-foreground mt-2 list-disc space-y-1 pl-4 text-sm">
                    {chapter.objectives.map((objective) => (
                      <li key={objective}>{objective}</li>
                    ))}
                  </ul>
                </div>
              )}
            </header>

            <MarkdownRenderer
              content={chapter.content}
              courseSlug={course.slug}
              chapterSlug={chapter.slug}
              chapterPath={chapter.relativePath}
            />

            <footer className="mt-12 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                {previousChapter ? (
                  <Button asChild variant="outline" className="gap-1.5">
                    <Link
                      href={`/courses/${course.slug}/${previousChapter.slug}`}
                    >
                      <ChevronLeft className="size-4" />
                      <span className="max-w-44 truncate">
                        {previousChapter.title}
                      </span>
                    </Link>
                  </Button>
                ) : (
                  <Button asChild variant="outline" className="gap-1.5">
                    <Link href={`/courses/${course.slug}`}>
                      <ChevronLeft className="size-4" />
                      <span>Overview</span>
                    </Link>
                  </Button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MarkCompleteButton
                  courseSlug={course.slug}
                  chapterSlug={chapter.slug}
                />

                {nextChapter && (
                  <Button asChild variant="outline" className="gap-1.5">
                    <Link href={`/courses/${course.slug}/${nextChapter.slug}`}>
                      <span className="max-w-44 truncate">
                        {nextChapter.title}
                      </span>
                      <ChevronRight className="size-4" />
                    </Link>
                  </Button>
                )}
              </div>
            </footer>
          </article>

          <TableOfContents headings={chapter.headings} />
        </div>
      </div>
    </>
  );
}
