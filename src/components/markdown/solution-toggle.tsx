"use client";

// Client Component because collapsing/expanding solutions requires interactive state.
import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronRight, Eye } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface SolutionToggleProps {
  children: ReactNode;
}

export function SolutionToggle({ children }: SolutionToggleProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="not-prose my-5">
      <Collapsible open={open} onOpenChange={setOpen}>
        <Alert className="bg-muted/40">
          <Eye className="text-muted-foreground size-4" />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <AlertTitle className="mb-0">Solution</AlertTitle>
            <CollapsibleTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 gap-1.5 text-xs"
              >
                {open ? (
                  <>
                    <ChevronDown className="size-3.5" />
                    <span>Hide solution</span>
                  </>
                ) : (
                  <>
                    <ChevronRight className="size-3.5" />
                    <span>Show solution</span>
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
