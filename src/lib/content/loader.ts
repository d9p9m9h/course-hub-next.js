import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import type { ZodError } from "zod";
import { extractHeadings, estimateReadingMinutes } from "./headings";
import {
  chapterFrontmatterSchema,
  courseMetaSchema,
  type ChapterData,
  type ChapterMeta,
  type CourseSummary,
  type SearchDocument,
} from "./schemas";

const COURSES_ROOT = path.join(process.cwd(), "content", "courses");
const CHAPTER_FILE_PATTERN = /^(\d+)-([a-z0-9-]+)\.md$/;

function formatZodError(error: ZodError): string {
  return error.issues
    .map((issue) => {
      const field = issue.path.length > 0 ? issue.path.join(".") : "root";
      return `${field}: ${issue.message}`;
    })
    .join("; ");
}

function toRepoRelative(absolutePath: string): string {
  return path.relative(process.cwd(), absolutePath).replace(/\\/g, "/");
}

async function readCourseChapters(
  courseDir: string,
  courseSlug: string
): Promise<ChapterMeta[]> {
  const entries = await fs.readdir(courseDir, { withFileTypes: true });
  const mdFiles = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name)
    .sort();

  const seenSlugs = new Set<string>();
  const chapters: ChapterMeta[] = [];

  for (const fileName of mdFiles) {
    const absPath = path.join(courseDir, fileName);
    const relPath = toRepoRelative(absPath);
    const match = fileName.match(CHAPTER_FILE_PATTERN);

    if (!match) {
      throw new Error(
        `Invalid chapter filename at ${relPath}: expected numeric prefix and kebab-case slug (e.g. 01-getting-started.md).`
      );
    }

    const order = Number.parseInt(match[1], 10);
    const slug = match[2];

    if (seenSlugs.has(slug)) {
      throw new Error(
        `Duplicate chapter slug "${slug}" in course "${courseSlug}" at ${relPath}.`
      );
    }
    seenSlugs.add(slug);

    const raw = await fs.readFile(absPath, "utf8");
    const parsedMatter = matter(raw);
    const frontmatter = chapterFrontmatterSchema.safeParse(parsedMatter.data);

    if (!frontmatter.success) {
      throw new Error(
        `Invalid chapter frontmatter at ${relPath}: ${formatZodError(frontmatter.error)}`
      );
    }

    chapters.push({
      ...frontmatter.data,
      slug,
      order,
      relativePath: relPath,
    });
  }

  return chapters.sort((a, b) => a.order - b.order);
}

// React cache() deduplicates filesystem reads across generateStaticParams,
// generateMetadata, and page renders during a single build or request pass.
export const getAllCourses = cache(async (): Promise<CourseSummary[]> => {
  let entries;
  try {
    entries = await fs.readdir(COURSES_ROOT, { withFileTypes: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(
      `Failed to read courses directory at content/courses: ${message}`
    );
  }

  const courseDirs = entries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .map((entry) => entry.name)
    .sort();

  const courses: CourseSummary[] = [];

  for (const slug of courseDirs) {
    const courseDir = path.join(COURSES_ROOT, slug);
    const jsonPath = path.join(courseDir, "course.json");
    const relJsonPath = toRepoRelative(jsonPath);

    let rawJson: string;
    try {
      rawJson = await fs.readFile(jsonPath, "utf8");
    } catch {
      throw new Error(
        `Missing course.json for course "${slug}" at ${relJsonPath}.`
      );
    }

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(rawJson);
    } catch (err) {
      const reason = err instanceof Error ? err.message : "Invalid JSON";
      throw new Error(`Malformed JSON at ${relJsonPath}: ${reason}`);
    }

    const metaResult = courseMetaSchema.safeParse(parsedJson);
    if (!metaResult.success) {
      throw new Error(
        `Invalid course metadata at ${relJsonPath}: ${formatZodError(metaResult.error)}`
      );
    }

    // Draft courses are intentionally ignored beyond validating course.json.
    if (metaResult.data.status !== "published") {
      continue;
    }

    const chapters = await readCourseChapters(courseDir, slug);
    const totalMinutes = chapters.reduce((sum, ch) => sum + ch.minutes, 0);

    courses.push({
      ...metaResult.data,
      slug,
      chapters,
      totalMinutes,
    });
  }

  return courses;
});

export const getCourse = cache(
  async (slug: string): Promise<CourseSummary | null> => {
    const courses = await getAllCourses();
    return courses.find((course) => course.slug === slug) ?? null;
  }
);

export const getChapter = cache(
  async (
    courseSlug: string,
    chapterSlug: string
  ): Promise<ChapterData | null> => {
    const course = await getCourse(courseSlug);
    if (!course) return null;

    const chapterMeta = course.chapters.find((ch) => ch.slug === chapterSlug);
    if (!chapterMeta) return null;

    const absPath = path.join(process.cwd(), chapterMeta.relativePath);
    const raw = await fs.readFile(absPath, "utf8");
    const { content } = matter(raw);

    return {
      ...chapterMeta,
      courseSlug,
      content,
      readingMinutes: estimateReadingMinutes(content),
      headings: extractHeadings(content),
    };
  }
);

export const getSearchDocuments = cache(
  async (): Promise<SearchDocument[]> => {
    const courses = await getAllCourses();
    const documents: SearchDocument[] = [];

    for (const course of courses) {
      documents.push({
        id: `course:${course.slug}`,
        type: "course",
        title: course.title,
        courseTitle: course.title,
        courseSlug: course.slug,
        url: `/courses/${course.slug}`,
        tags: course.tags.join(" "),
      });

      for (const chapterMeta of course.chapters) {
        const chapter = await getChapter(course.slug, chapterMeta.slug);
        if (!chapter) continue;

        documents.push({
          id: `chapter:${course.slug}/${chapter.slug}`,
          type: "chapter",
          title: chapter.title,
          courseTitle: course.title,
          courseSlug: course.slug,
          chapterTitle: chapter.title,
          chapterSlug: chapter.slug,
          url: `/courses/${course.slug}/${chapter.slug}`,
          tags: course.tags.join(" "),
        });

        for (const heading of chapter.headings) {
          documents.push({
            id: `heading:${course.slug}/${chapter.slug}#${heading.id}`,
            type: "heading",
            title: heading.text,
            courseTitle: course.title,
            courseSlug: course.slug,
            chapterTitle: chapter.title,
            chapterSlug: chapter.slug,
            url: `/courses/${course.slug}/${chapter.slug}#${heading.id}`,
            tags: course.tags.join(" "),
          });
        }
      }
    }

    return documents;
  }
);
