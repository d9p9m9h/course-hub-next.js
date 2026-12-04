"use client";

// Client Component because collapsing learning objectives keeps the lesson body
// as the primary focus on initial load while remaining expandable on click.
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface ObjectivesToggleProps {
  objectives: string[];
}

export function ObjectivesToggle({ objectives }: ObjectivesToggleProps) {
  const [open, setOpen] = useState(false);

  if (objectives.length === 0) {
    return null;
  }

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="mt-3">
      <CollapsibleTrigger asChild>
        <button
          type="button"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
        >
          {open ? (
            <ChevronDown className="size-3.5" />
          ) : (
            <ChevronRight className="size-3.5" />
          )}
          <span>Learning objectives ({objectives.length})</span>
        </button>
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-2">
        <ul className="text-muted-foreground list-disc space-y-1 pl-5 text-xs leading-relaxed">
          {objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}
