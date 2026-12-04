# Code Tour

Welcome to Course Hub! This guide walks through how the codebase is organized, how Markdown files turn into static pages, and where to customize themes, Markdown blocks, and storage.

---

## 1. Folder structure

```text
content/courses/<slug>/      Plain course.json + NN-chapter.md files
public/course-assets/<slug>/ Optional images referenced as /course-assets/...
src/
  app/
    layout.tsx               Root layout, Google Fonts, ThemeProvider, header
    page.tsx                 Home catalog page
    courses/[slug]/page.tsx  Course overview page
    courses/[slug]/[chapter]/page.tsx  3-column lesson page
    search-index.json/route.ts         Static search index built at compile time
    sitemap.ts               Static sitemap for published courses
    globals.css              Tailwind v4 directives + light/dark CSS variables
    error.tsx / not-found.tsx
  components/
    ui/                      shadcn/ui Radix primitives
    layout/                  SiteHeader, CommandPalette, SettingsMenu, ThemeProvider
    home/                    CourseCatalog filter grid + CourseProgressBar
    course/                  CourseResumeButton + ChapterListStatus
    lesson/                  ChapterSidebar, TableOfContents, MarkCompleteButton, ReadingProgressBar
    markdown/                MarkdownRenderer, CalloutBlock, SolutionToggle, QuizBlock, QuizCard, CodeBlock
  lib/
    content/                 Server-only filesystem loader, Zod schemas, heading extractor
    markdown/                Custom remark/rehype plugins + shared quiz Zod schema
    storage/                 Persistence abstraction + localStorage adapter + React hook
```

---

## 2. Data flow: content files to rendered pages

1. **Build-time loading (`src/lib/content/loader.ts`)**
   - Every file in `src/lib/content/` imports `server-only`, so Node `fs` code can never leak into browser bundles.
   - `getAllCourses()`, `getCourse()`, `getChapter()`, and `getSearchDocuments()` are wrapped in React `cache()` so multiple calls during one build pass share work.
   - `course.json` and chapter frontmatter are validated with **Zod**. Any malformed file throws an `Error` naming the exact file path, failing the build loudly instead of publishing broken content.
   - Courses with `"status": "draft"` are skipped immediately after validating `course.json`.

2. **Static page generation**
   - Both `src/app/courses/[slug]/page.tsx` and `src/app/courses/[slug]/[chapter]/page.tsx` export `generateStaticParams` and `export const dynamicParams = false`.
   - Next.js pre-renders every published course and lesson HTML page at build time.
   - `src/app/search-index.json/route.ts` uses `export const dynamic = "force-static"` to emit the MiniSearch dataset once at build time.

3. **Server-side Markdown & highlighting (`src/components/markdown/markdown-renderer.tsx`)**
   - Uses `MarkdownAsync` from `react-markdown` inside a Server Component.
   - Runs `remark-gfm`, `remarkCallouts`, `remarkQuiz`, `rehype-slug`, `rehype-pretty-code` (Shiki), and `rehypeCodeBlockMeta`.
   - Table of contents headings (`src/lib/content/headings.ts`) use `github-slugger` on the server so anchor IDs match `rehype-slug` output.

---

## 3. Server vs. Client components

Everything is a **Server Component** by default so JavaScript bundles stay small:

- **Server Components**: `SiteHeader`, `HomePage`, `CourseOverviewPage`, `LessonPage`, `MarkdownRenderer`, `CodeBlock`, `CalloutBlock`, `QuizBlock`.
- **Client Components (`"use client"`)** — only small interactive leaves:
  - `CommandPalette`: listens for `Cmd/Ctrl+K`, lazily fetches `/search-index.json` once, searches with `MiniSearch`.
  - `SettingsMenu` & `ThemeProvider`: switches light/dark/system theme and exports/imports JSON progress.
  - `CourseCatalog`: filters the course grid by search text and tag buttons.
  - `CourseProgressBar`, `CourseResumeButton`, `ChapterListStatus`, `MarkCompleteButton`, `LastVisitedTracker`: read/write progress via `useLearningStore()`.
  - `ChapterSidebar`: renders completion checkmarks and mobile `Sheet` drawer state.
  - `TableOfContents`: runs `IntersectionObserver` scroll-spy for active section highlighting.
  - `ReadingProgressBar`: updates scroll progress on a DOM ref transform.
  - `CopyCodeButton`, `SolutionToggle`, `QuizCard`: manage clipboard copy, collapsible solution visibility, and quiz option state.

---

## 4. Where to customize common things

- **Theme colors & typography**: Edit CSS variables (`:root` and `.dark`) in `src/app/globals.css`, and font imports in `src/app/layout.tsx`. Note that `[lang="my"]` in `globals.css` configures Noto Sans Myanmar and `line-height: 1.8`.
- **Markdown block types**:
  - Callouts (`NOTE`, `TIP`, `WARNING`, `EXERCISE`, `SOLUTION`): AST transform in `src/lib/markdown/remark-callouts.ts`; UI in `src/components/markdown/callout-block.tsx` and `solution-toggle.tsx`.
  - Quizzes: schema in `src/lib/markdown/quiz-schema.ts`; AST transform in `src/lib/markdown/remark-quiz.ts`; validation + card UI in `src/components/markdown/quiz-block.tsx` and `quiz-card.tsx`.
  - Code blocks: Shiki themes & transformer in `src/components/markdown/markdown-renderer.tsx` and `src/lib/markdown/rehype-code-block.ts`; UI frame in `src/components/markdown/code-block.tsx`.
- **Progress storage**: All persistence sits behind `ProgressStorage` in `src/lib/storage/types.ts`. Right now `src/lib/storage/local-storage.ts` stores data in `localStorage` and exposes it through `useSyncExternalStore` in `src/lib/storage/use-progress.ts`. To move to a database or API later, swap the adapter inside `src/lib/storage/` without changing any UI component.
