// Server Component: renders syntax-highlighted code frames produced by Shiki on the server.
import type { ReactNode } from "react";
import { Terminal } from "lucide-react";
import { CopyCodeButton } from "./copy-code-button";

interface CodeBlockProps {
  title?: string;
  language?: string;
  rawCode?: string;
  children: ReactNode;
}

export function CodeBlock({
  title,
  language,
  rawCode = "",
  children,
}: CodeBlockProps) {
  const headerLabel = title || language || "code";

  return (
    <figure className="not-prose bg-card my-6 overflow-hidden rounded-lg border">
      <div className="bg-muted/50 flex items-center justify-between gap-4 border-b px-3.5 py-2">
        <div className="text-muted-foreground flex min-w-0 items-center gap-2 text-xs font-medium">
          <Terminal className="size-3.5 shrink-0" />
          <span className="truncate font-mono">{headerLabel}</span>
        </div>
        <CopyCodeButton text={rawCode} />
      </div>
      <div className="overflow-x-auto p-4 text-[13.5px] leading-relaxed [&_code]:font-mono [&_pre]:m-0 [&_pre]:bg-transparent [&_pre]:p-0 [&_pre_code]:rounded-none [&_pre_code]:bg-transparent [&_pre_code]:p-0">
        {children}
      </div>
    </figure>
  );
}
