import "server-only";
import GithubSlugger from "github-slugger";
import type { TocHeading } from "./schemas";

// Strip inline Markdown syntax so heading text matches hast-util-to-string
// output before github-slugger computes the same IDs as rehype-slug.
function stripInlineMarkdown(raw: string): string {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/~~(.*?)~~/g, "$1")
    .replace(/\\([\\`*_{}[\]()#+\-.!>])/g, "$1")
    .trim();
}

export function extractHeadings(markdown: string): TocHeading[] {
  const slugger = new GithubSlugger();
  const headings: TocHeading[] = [];
  const lines = markdown.split(/\r?\n/);

  let inFence = false;
  let fenceChar = "";

  for (const line of lines) {
    const fenceMatch = line.match(/^\s*(```+|~~~+)/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (!inFence) {
        inFence = true;
        fenceChar = marker;
      } else if (marker === fenceChar) {
        inFence = false;
        fenceChar = "";
      }
      continue;
    }

    if (inFence) continue;

    // rehype-slug visits h1..h6 in order, so track h1 slugs in the slugger too
    // to keep duplicate-suffix numbering synchronized with rendered HTML.
    const match = line.match(/^(#{1,3})\s+(.+?)\s*#*$/);
    if (!match) continue;

    const depth = match[1].length;
    const text = stripInlineMarkdown(match[2]);
    if (!text) continue;

    const id = slugger.slug(text);
    if (depth === 2 || depth === 3) {
      headings.push({ id, text, level: depth });
    }
  }

  return headings;
}

export function estimateReadingMinutes(markdown: string): number {
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, " ");
  const words = withoutCode.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
