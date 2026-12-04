import type { Code, Parent, Root } from "mdast";
import { visit } from "unist-util-visit";

interface MermaidMdastNode {
  type: "mermaidDiagram";
  data: {
    hName: string;
    hProperties: Record<string, string>;
    hChildren: [];
  };
}

// Replace ```mermaid fenced blocks during the remark phase so rehype-pretty-code
// does not syntax-highlight them as code blocks and our MermaidDiagram component
// can render them as visual charts in the browser.
export function remarkMermaid() {
  return (tree: Root) => {
    visit(
      tree,
      "code",
      (node: Code, index: number | undefined, parent: Parent | undefined) => {
        if (node.lang?.trim().toLowerCase() !== "mermaid") return;
        if (parent === undefined || index === undefined) return;

        const replacement: MermaidMdastNode = {
          type: "mermaidDiagram",
          data: {
            hName: "mermaid-diagram",
            hProperties: {
              "data-mermaid-code": node.value,
            },
            hChildren: [],
          },
        };

        // Cast via unknown because mdast Parent['children'] is a closed union of built-in nodes.
        (parent.children as unknown[])[index] = replacement;
      }
    );
  };
}
