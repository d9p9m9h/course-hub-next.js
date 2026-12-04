// Server Component: static callouts render directly on the server; collapsed callouts use a client toggle.
import type { ReactNode } from "react";
import {
  AlertTriangle,
  BookOpen,
  Hammer,
  HelpCircle,
  Info,
  Lightbulb,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { CalloutType } from "@/lib/markdown/remark-callouts";
import { SolutionToggle } from "./solution-toggle";

interface CalloutBlockProps {
  type: CalloutType;
  title?: string;
  collapsed?: boolean;
  children: ReactNode;
}

const CALLOUT_CONFIG: Record<
  Exclude<CalloutType, "solution">,
  {
    title: string;
    variant: "info" | "tip" | "warning" | "exercise" | "default";
    Icon: typeof Info;
  }
> = {
  note: { title: "Note", variant: "info", Icon: Info },
  tip: { title: "Tip", variant: "tip", Icon: Lightbulb },
  warning: { title: "Warning", variant: "warning", Icon: AlertTriangle },
  exercise: { title: "Exercise", variant: "exercise", Icon: Hammer },
  teaching: { title: "Teaching guide", variant: "info", Icon: BookOpen },
  question: { title: "Question", variant: "default", Icon: HelpCircle },
};

export function CalloutBlock({
  type,
  title,
  collapsed = false,
  children,
}: CalloutBlockProps) {
  if (type === "solution" || collapsed) {
    return (
      <SolutionToggle
        title={title}
        variant={type === "question" ? "question" : "solution"}
      >
        {children}
      </SolutionToggle>
    );
  }

  const config = CALLOUT_CONFIG[type] ?? CALLOUT_CONFIG.note;
  const Icon = config.Icon;

  return (
    <div className="not-prose my-5">
      <Alert variant={config.variant}>
        <Icon className="size-4" />
        <AlertTitle>{title || config.title}</AlertTitle>
        <AlertDescription className="prose prose-sm dark:prose-invert prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.875em] prose-code:before:content-none prose-code:after:content-none max-w-none">
          {children}
        </AlertDescription>
      </Alert>
    </div>
  );
}
