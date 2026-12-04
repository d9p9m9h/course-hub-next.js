import type { MetadataRoute } from "next";
import { getAllCourses } from "@/lib/content";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const courses = await getAllCourses();
  const baseUrl = process.env.APP_URL || "http://localhost:3000";

  const entries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  for (const course of courses) {
    entries.push({
      url: `${baseUrl}/courses/${course.slug}`,
      lastModified: course.updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    });

    for (const chapter of course.chapters) {
      entries.push({
        url: `${baseUrl}/courses/${course.slug}/${chapter.slug}`,
        lastModified: course.updatedAt,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
