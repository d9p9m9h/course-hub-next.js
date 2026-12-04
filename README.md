# Course Hub

A personal, self-paced learning site (in the style of Next.js Learn) where every course lives as plain Markdown and JSON files on disk.

## Running locally

Requires **Node.js 20.9+**.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful scripts:

- `npm run build` — validates all published course files and builds static pages + `/search-index.json`
- `npm run start` — serves the production build locally
- `npm run lint` — runs ESLint across the repository
- `npm run format` — formats files with Prettier and `prettier-plugin-tailwindcss`

## Adding a course

Create a new folder under `content/courses/<course-slug>/` — no application code changes are required.

### 1. Create `course.json`

```json
{
  "title": "TypeScript Essentials",
  "description": "Build confidence with types, narrowing, and generics.",
  "level": "beginner",
  "estimatedHours": 3,
  "tags": ["typescript", "fundamentals"],
  "goal": "Write type-safe modules without reaching for any.",
  "project": "A typed CLI parser.",
  "prerequisites": ["Basic JavaScript knowledge"],
  "updatedAt": "2026-12-04",
  "status": "published",
  "language": "en"
}
```

- `level`: `"beginner" | "intermediate" | "advanced"`
- `status`: `"published" | "draft"` (draft courses are ignored everywhere and skip chapter validation)
- `language` (optional): `"en"` (default) or `"my"` (uses Noto Sans Myanmar and `1.8` line-height)

### 2. Add chapter Markdown files

Name chapters with a numeric prefix and kebab-case slug, e.g.:

- `01-getting-started.md` → `/courses/<course-slug>/getting-started`
- `02-narrowing-types.md` → `/courses/<course-slug>/narrowing-types`

Every chapter needs YAML frontmatter:

```markdown
---
title: Getting started
summary: Set up your workspace and run your first check.
minutes: 10
objectives:
  - Understand strict mode
  - Run the type checker
---
```

### 3. Supported Markdown blocks

- **Callouts**: `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`, `> [!EXERCISE]`, and `> [!SOLUTION]` (collapsed by default).
- **Quizzes**: fenced `quiz` code block containing JSON `{ "question", "options", "answer", "explanation" }`.
- **Code titles & copy button**: fenced code block with `title="app/page.tsx"`.
- **Images**: place files in `public/course-assets/<course-slug>/` and reference `/course-assets/<course-slug>/diagram.png`.
