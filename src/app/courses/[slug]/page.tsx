// Server Component: statically generated at build time for every published course.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ChapterListStatus } from "@/components/course/chapter-list-status";
import { CourseResumeButton } from "@/components/course/course-resume-button";
import { CourseProgressBar } from "@/components/home/course-progress-bar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllCourses, getCourse } from "@/lib/content";

export const dynamicParams = false;

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const courses = await getAllCourses();
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourse(slug);
  if (!course) {
    return { title: "Course not found" };
  }

  return {
    title: course.title,
    description: course.description,
  };
}

export default async function CourseOverviewPage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = await getCourse(slug);

  if (!course) {
    notFound();
  }

  const chapterSlugs = course.chapters.map((chapter) => chapter.slug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/"
        className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-1.5 text-sm transition-colors"
      >
        <ChevronLeft className="size-4" />
        <span>All courses</span>
      </Link>

      <section className="flex flex-col gap-6 border-b pb-10">
        <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs tabular-nums">
          <span className="capitalize">{course.level}</span>
          <span aria-hidden="true">·</span>
          <span>
            {course.chapters.length}{" "}
            {course.chapters.length === 1 ? "chapter" : "chapters"}
          </span>
          <span aria-hidden="true">·</span>
          <span>{course.estimatedHours}h estimated</span>
          <span aria-hidden="true">·</span>
          <span>Updated {course.updatedAt}</span>
        </div>

        <div className="max-w-3xl">
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {course.title}
          </h1>
          <p className="text-muted-foreground mt-3 text-base leading-relaxed">
            {course.description}
          </p>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <CourseResumeButton
            courseSlug={course.slug}
            chapterSlugs={chapterSlugs}
          />
          <div className="w-full sm:max-w-xs">
            <CourseProgressBar
              courseSlug={course.slug}
              totalChapters={course.chapters.length}
            />
          </div>
        </div>
      </section>

      <section className="grid gap-6 py-10 md:grid-cols-3">
        <Card className="py-5">
          <CardHeader className="px-5">
            <CardTitle className="text-sm font-semibold">Course goal</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground px-5 text-sm leading-relaxed">
            {course.goal}
          </CardContent>
        </Card>

        <Card className="py-5">
          <CardHeader className="px-5">
            <CardTitle className="text-sm font-semibold">
              Final project
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground px-5 text-sm leading-relaxed">
            {course.project}
          </CardContent>
        </Card>

        <Card className="py-5">
          <CardHeader className="px-5">
            <CardTitle className="text-sm font-semibold">
              Prerequisites
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground px-5 text-sm leading-relaxed">
            {course.prerequisites.length === 0 ? (
              <p>No prior experience required.</p>
            ) : (
              <ul className="list-disc space-y-1 pl-4">
                {course.prerequisites.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </section>

      <section className="pt-2">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Chapters</h2>
          <span className="text-muted-foreground text-xs tabular-nums">
            {course.totalMinutes} min total
          </span>
        </div>

        {course.chapters.length === 0 ? (
          <div className="text-muted-foreground rounded-lg border border-dashed py-12 text-center text-sm">
            No chapters published for this course yet.
          </div>
        ) : (
          <ol className="bg-card divide-y rounded-lg border">
            {course.chapters.map((chapter) => (
              <li key={chapter.slug}>
                <Link
                  href={`/courses/${course.slug}/${chapter.slug}`}
                  className="group hover:bg-muted/40 flex items-center justify-between gap-4 px-5 py-4 transition-colors"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <ChapterListStatus
                      courseSlug={course.slug}
                      chapterSlug={chapter.slug}
                      order={chapter.order}
                    />
                    <div className="min-w-0">
                      <div className="text-foreground group-hover:text-primary font-medium transition-colors">
                        {chapter.title}
                      </div>
                      <p className="text-muted-foreground mt-0.5 text-sm">
                        {chapter.summary}
                      </p>
                    </div>
                  </div>

                  <div className="text-muted-foreground flex shrink-0 items-center gap-3 text-xs tabular-nums">
                    <span>{chapter.minutes} min</span>
                    <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
