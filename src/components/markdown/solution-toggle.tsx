"use client";

// Client Component because collapsing/expanding solutions and quiz-questions requires interactive state.
import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronRight, Eye, HelpCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface SolutionToggleProps {
  title?: string;
  variant?: "solution" | "question";
  children: ReactNode;
}

export function SolutionToggle({
  title,
  variant = "solution",
  children,
}: SolutionToggleProps) {
  const [open, setOpen] = useState(false);

  const isQuestion = variant === "question";
  const heading = title || (isQuestion ? "Quick check" : "Solution");
  const showLabel = isQuestion ? "Show answer" : "Show solution";
  const hideLabel = isQuestion ? "Hide answer" : "Hide solution";
  const Icon = isQuestion ? HelpCircle : Eye;

  return (
    <div className="not-prose my-5">
      <Collapsible open={open} onOpenChange={setOpen}>
        <Alert className="bg-muted/40">
          <Icon className="text-muted-foreground size-4" />
          <div className="flex flex-wrap items-start justify-between gap-3">
            <AlertTitle className="mb-0 flex-1 leading-relaxed">
              {heading}
            </AlertTitle>
            <CollapsibleTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 shrink-0 gap-1.5 text-xs"
              >
                {open ? (
                  <>
                    <ChevronDown className="size-3.5" />
                    <span>{hideLabel}</span>
                  </>
                ) : (
                  <>
                    <ChevronRight className="size-3.5" />
                    <span>{showLabel}</span>
                  </>
                )}
              </Button>
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent className="pt-3">
            <AlertDescription className="prose prose-sm dark:prose-invert prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.875em] prose-code:before:content-none prose-code:after:content-none max-w-none">
              {children}
            </AlertDescription>
          </CollapsibleContent>
        </Alert>
      </Collapsible>
    </div>
  );
}
