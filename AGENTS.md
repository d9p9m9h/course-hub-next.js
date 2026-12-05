# Course Hub — Agent Rules

1. Content is data in `content/courses/<course-slug>/`: never hardcode courses or invent missing content.
2. `course.json` requires: `title`, `description`, `level` (`beginner|intermediate|advanced`), `estimatedHours`, `tags[]`, `goal`, `project`, `prerequisites[]`, `updatedAt`, `status` (`published|draft`), optional `language` (`en` default | `my`).
3. Chapters use `NN-chapter-slug.md` (unique slug per course) with frontmatter: `title`, `summary`, `minutes`, `objectives[]`.
4. Only `status: "published"` courses are rendered or indexed; `draft` courses skip chapter validation.
5. Course images live in `public/course-assets/<course-slug>/` and render via lazy `<img>` with `/course-assets/...` paths.
6. Custom Markdown blocks: GitHub alerts `[!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!EXERCISE]`, `[!SOLUTION]` (collapsed); ```` ```quiz ```` JSON validated with Zod; fenced code blocks with optional `title="..."`.
7. Static-first Next.js App Router (`src/`): use `generateStaticParams` + `dynamicParams = false`; always `await params`; never call `cookies()`, `headers()`, `searchParams`, or `draftMode()`.
8. Server Components by default; `src/lib/content/*` must import `server-only` and use `React.cache()`.
9. Put `"use client"` only on interactive leaves; pass plain serializable props from Server to Client components.
10. Persist progress only via `src/lib/storage/` (`useSyncExternalStore` + server snapshot; never read `localStorage` during render).
11. Style exclusively with Tailwind CSS utilities and shadcn/ui (`src/components/ui/`); keep `src/app/globals.css` as the only CSS file.
12. Keep files small (~120 lines), strictly typed (no `any`), and comment non-obvious Server vs Client choices.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
