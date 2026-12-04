// Server Component: loads published courses at build time and passes
// plain serializable summaries to the interactive CourseCatalog filter grid.
import type { Metadata } from "next";
import {
  CourseCatalog,
  type CatalogCourseItem,
} from "@/components/home/course-catalog";
import { getAllCourses } from "@/lib/content";

export const metadata: Metadata = {
  title: "Course Hub",
  description:
    "Browse self-paced technical courses written in Markdown with interactive exercises and progress tracking.",
};

export default async function HomePage() {
  const courses = await getAllCourses();

  const catalogItems: CatalogCourseItem[] = courses.map((course) => ({
    slug: course.slug,
    title: course.title,
    description: course.description,
    level: course.level,
    estimatedHours: course.estimatedHours,
    tags: course.tags,
    chapterCount: course.chapters.length,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <section className="mb-12 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Learn at your own pace
        </h1>
        <p className="text-muted-foreground mt-3 text-base leading-relaxed">
          Focused, step-by-step courses with code walkthroughs, practice
          exercises, and quick checks to track what you have mastered.
        </p>
      </section>

      <CourseCatalog courses={catalogItems} />
    </div>
  );
}
