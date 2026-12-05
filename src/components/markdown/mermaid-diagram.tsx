"use client";

// Client Component: Mermaid needs browser DOM font/SVG bounding-box measurement
// (critical for accurate Myanmar glyph sizing) and reacts to the active theme.
import { useEffect, useId, useRef, useState } from "react";
import { Code2, Workflow } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { CopyCodeButton } from "./copy-code-button";

interface MermaidDiagramProps {
  code: string;
}

interface MermaidApi {
  initialize: (config: Record<string, unknown>) => void;
  render: (id: string, text: string) => Promise<{ svg: string }>;
}

declare global {
  interface Window {
    mermaid?: MermaidApi;
  }
}

let mermaidLoaderPromise: Promise<MermaidApi> | null = null;

function loadMermaid(): Promise<MermaidApi> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Mermaid requires a browser window"));
  }
  if (window.mermaid) {
    return Promise.resolve(window.mermaid);
  }
  if (!mermaidLoaderPromise) {
    mermaidLoaderPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[data-mermaid-script="true"]'
      );
      if (existing) {
        if (window.mermaid) {
          resolve(window.mermaid);
          return;
        }
        existing.addEventListener("load", () => {
          if (window.mermaid) resolve(window.mermaid);
          else reject(new Error("Mermaid failed to load"));
        });
        existing.addEventListener("error", () =>
          reject(new Error("Mermaid script load error"))
        );
        return;
      }

      const script = document.createElement("script");
      script.src = "/vendor/mermaid.min.js";
      script.async = true;
      script.dataset.mermaidScript = "true";
      script.onload = () => {
        if (window.mermaid) {
          resolve(window.mermaid);
        } else {
          reject(new Error("Mermaid runtime missing after load"));
        }
      };
      script.onerror = () => {
        mermaidLoaderPromise = null;
        reject(new Error("Failed to load /vendor/mermaid.min.js"));
      };
      document.head.appendChild(script);
    });
  }
  return mermaidLoaderPromise;
}

export function MermaidDiagram({ code }: MermaidDiagramProps) {
  const { resolvedTheme } = useTheme();
  const rawId = useId();
  const renderSeqRef = useRef(0);
  const [svg, setSvg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showSource, setShowSource] = useState(false);

  const safeId = `mermaid-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const isDark = resolvedTheme === "dark";

  useEffect(() => {
    let cancelled = false;

    async function renderChart() {
      try {
        const mermaid = await loadMermaid();
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: isDark ? "dark" : "default",
          fontFamily: "var(--font-myanmar), var(--font-sans), sans-serif",
          flowchart: {
            useMaxWidth: true,
            htmlLabels: true,
          },
        });

        const renderId = `${safeId}-${++renderSeqRef.current}`;
        const { svg: rendered } = await mermaid.render(renderId, code.trim());

        if (!cancelled) {
          setSvg(rendered);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to render diagram"
          );
          setSvg(null);
        }
      }
    }

    void renderChart();
    return () => {
      cancelled = true;
    };
  }, [code, isDark, safeId]);

  return (
    <figure className="not-prose bg-card my-6 overflow-hidden rounded-lg border">
      <div className="bg-muted/50 flex items-center justify-between gap-4 border-b px-3.5 py-2">
        <div className="text-muted-foreground flex min-w-0 items-center gap-2 text-xs font-medium">
          <Workflow className="size-3.5 shrink-0" />
          <span className="truncate font-mono">diagram</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowSource((prev) => !prev)}
            className="text-muted-foreground hover:text-foreground h-7 gap-1.5 px-2 text-xs"
            aria-pressed={showSource}
          >
            <Code2 className="size-3.5" />
            <span>{showSource ? "Chart" : "Source"}</span>
          </Button>
          <CopyCodeButton text={code} />
        </div>
      </div>

      {showSource || error ? (
        <div className="overflow-x-auto p-4">
          {error && (
            <p className="text-destructive mb-3 text-xs">
              Diagram render error: {error}
            </p>
          )}
          <pre className="m-0 font-mono text-xs leading-relaxed whitespace-pre-wrap">
            <code>{code}</code>
          </pre>
        </div>
      ) : svg ? (
        <div
          className="overflow-x-auto p-4 sm:p-5 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div className="text-muted-foreground flex min-h-24 items-center justify-center p-4 text-xs">
          Rendering diagram...
        </div>
      )}
    </figure>
  );
}
