import type { Blockquote, Paragraph, Root, Text } from "mdast";
import { visit } from "unist-util-visit";

export type CalloutType = "note" | "tip" | "warning" | "exercise" | "solution";

const ALERT_PATTERN =
  /^\[!(NOTE|TIP|WARNING|EXERCISE|SOLUTION)\](?:\s*\n|\s+)?/i;

// Custom remark plugin supporting GitHub alerts (> [!NOTE], > [!TIP], > [!WARNING])
// plus custom learning blocks (> [!EXERCISE], > [!SOLUTION]).
export function remarkCallouts() {
  return (tree: Root) => {
    visit(tree, "blockquote", (node: Blockquote) => {
      const firstChild = node.children[0];
      if (!firstChild || firstChild.type !== "paragraph") return;

      const firstInline = firstChild.children[0];
      if (!firstInline || firstInline.type !== "text") return;

      const match = firstInline.value.match(ALERT_PATTERN);
      if (!match) return;

      const calloutType = match[1].toLowerCase() as CalloutType;
      const remainingText = firstInline.value.slice(match[0].length);

      if (remainingText.length > 0) {
        (firstInline as Text).value = remainingText;
      } else {
        firstChild.children.shift();
        // Also strip a leading soft break if the author wrote `> [!NOTE]\n> Text`
        // and the parser placed a break node right after the marker.
        if (firstChild.children[0]?.type === "break") {
          firstChild.children.shift();
        }
        if (firstChild.children.length === 0) {
          node.children.shift();
        }
      }

      // Remove empty trailing paragraph nodes if nothing remains
      if (
        node.children[0]?.type === "paragraph" &&
        (node.children[0] as Paragraph).children.length === 0
      ) {
        node.children.shift();
      }

      node.data = {
        ...node.data,
        hName: "callout-block",
        hProperties: {
          "data-callout-type": calloutType,
        },
      };
    });
  };
}
