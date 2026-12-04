import "server-only";
import { z } from "zod";

export const courseLevelSchema = z.enum([
  "beginner",
  "intermediate",
  "advanced",
]);

export const courseStatusSchema = z.enum(["published", "draft"]);

export const courseLanguageSchema = z.enum(["en", "my"]);

export const courseMetaSchema = z.object({
  title: z.string().min(1, "title is required"),
  description: z.string().min(1, "description is required"),
  level: courseLevelSchema,
  estimatedHours: z.number().positive("estimatedHours must be positive"),
  tags: z.array(z.string().min(1)).min(1, "at least one tag is required"),
  goal: z.string().min(1, "goal is required"),
  project: z.string().min(1, "project is required"),
  prerequisites: z.array(z.string()),
  updatedAt: z.string().min(1, "updatedAt is required"),
  status: courseStatusSchema,
  language: courseLanguageSchema.optional().default("en"),
});

export const chapterFrontmatterSchema = z.object({
  title: z.string().min(1, "title is required"),
  summary: z.string().min(1, "summary is required"),
  minutes: z.number().int().positive("minutes must be a positive integer"),
  objectives: z.array(z.string().min(1)),
});

export type CourseLevel = z.infer<typeof courseLevelSchema>;
export type CourseLanguage = z.infer<typeof courseLanguageSchema>;
export type CourseMeta = z.infer<typeof courseMetaSchema>;
export type ChapterFrontmatter = z.infer<typeof chapterFrontmatterSchema>;

export interface ChapterMeta extends ChapterFrontmatter {
  slug: string;
  order: number;
  relativePath: string;
}

export interface CourseSummary extends CourseMeta {
  slug: string;
  chapters: ChapterMeta[];
  totalMinutes: number;
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ChapterData extends ChapterMeta {
  courseSlug: string;
  content: string;
  readingMinutes: number;
  headings: TocHeading[];
}

export interface SearchDocument {
  id: string;
  type: "course" | "chapter" | "heading";
  title: string;
  courseTitle: string;
  courseSlug: string;
  chapterTitle?: string;
  chapterSlug?: string;
  url: string;
  tags: string;
}
