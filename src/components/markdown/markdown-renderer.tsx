// Server Component: runs react-markdown (MarkdownAsync), remark plugins, and
// rehype-pretty-code (Shiki) completely on the server so zero highlighter JS ships to the browser.
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { MarkdownAsync, type Components } from "react-markdown";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import {
  rawCodeTransformer,
  rehypeCodeBlockMeta,
} from "@/lib/markdown/rehype-code-block";
import {
  remarkCallouts,
  type CalloutType,
} from "@/lib/markdown/remark-callouts";
import { remarkMermaid } from "@/lib/markdown/remark-mermaid";
import { remarkQuiz } from "@/lib/markdown/remark-quiz";
import { CalloutBlock } from "./callout-block";
import { CodeBlock } from "./code-block";
import { MermaidDiagram } from "./mermaid-diagram";
import { QuizBlock } from "./quiz-block";

interface MarkdownRendererProps {
  content: string;
  courseSlug: string;
  chapterSlug: string;
  chapterPath: string;
}

interface CustomFigureProps extends ComponentPropsWithoutRef<"figure"> {
  "data-rehype-pretty-code-figure"?: string;
  "data-code-title"?: string;
  "data-language"?: string;
  "data-raw-code"?: string;
}

interface CustomCalloutProps {
  "data-callout-type"?: CalloutType;
  "data-callout-title"?: string;
  "data-callout-collapsed"?: string;
  children?: ReactNode;
}

interface CustomQuizProps {
  "data-quiz-json"?: string;
  "data-quiz-index"?: string;
}

interface CustomMermaidProps {
  "data-mermaid-code"?: string;
}

export async function MarkdownRenderer({
  content,
  courseSlug,
  chapterSlug,
  chapterPath,
}: MarkdownRendererProps) {
  const customComponents: Record<string, unknown> = {
    img: ({ src, alt, ...props }: ComponentPropsWithoutRef<"img">) => (
      // Course assets are referenced with absolute /course-assets/... paths and plain lazy-loaded <img>.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt ?? ""}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="bg-muted/30 my-6 max-w-full rounded-lg border"
        {...props}
      />
    ),
    figure: ({
      "data-rehype-pretty-code-figure": prettyFlag,
      "data-code-title": title,
      "data-language": language,
      "data-raw-code": rawCode,
      children,
      ...rest
    }: CustomFigureProps) => {
      if (prettyFlag !== undefined) {
        return (
          <CodeBlock title={title} language={language} rawCode={rawCode}>
            {children}
          </CodeBlock>
        );
      }
      return <figure {...rest}>{children}</figure>;
    },
    "callout-block": ({
      "data-callout-type": type = "note",
      "data-callout-title": title,
      "data-callout-collapsed": collapsed,
      children,
    }: CustomCalloutProps) => (
      <CalloutBlock type={type} title={title} collapsed={collapsed === "true"}>
        {children}
      </CalloutBlock>
    ),
    "quiz-block": ({
      "data-quiz-json": rawJson = "",
      "data-quiz-index": rawIndex = "0",
    }: CustomQuizProps) => (
      <QuizBlock
        rawJson={rawJson}
        quizIndex={Number.parseInt(rawIndex, 10) || 0}
        courseSlug={courseSlug}
        chapterSlug={chapterSlug}
        chapterPath={chapterPath}
      />
    ),
    "mermaid-diagram": ({
      "data-mermaid-code": code = "",
    }: CustomMermaidProps) => <MermaidDiagram code={code} />,
  };

  return (
    <div className="prose prose-zinc dark:prose-invert prose-headings:scroll-mt-20 prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.875em] prose-code:before:content-none prose-code:after:content-none max-w-none">
      <MarkdownAsync
        remarkPlugins={[remarkGfm, remarkCallouts, remarkQuiz, remarkMermaid]}
        rehypePlugins={[
          rehypeSlug,
          [
            rehypePrettyCode,
            {
              theme: {
                dark: "github-dark-default",
                light: "github-light-default",
              },
              keepBackground: false,
              defaultLang: "text",
              transformers: [rawCodeTransformer],
            },
          ],
          rehypeCodeBlockMeta,
        ]}
        components={customComponents as Components}
      >
        {content}
      </MarkdownAsync>
    </div>
  );
}
