import type { Blockquote, Paragraph, Root, Text } from "mdast";
import { visit } from "unist-util-visit";

export type CalloutType =
  | "note"
  | "tip"
  | "warning"
  | "exercise"
  | "solution"
  | "teaching"
  | "question";

// Matches [!TYPE], optional collapse flag (- or +), and optional inline title up to newline.
const ALERT_LINE_PATTERN =
  /^\[!(NOTE|TIP|WARNING|EXERCISE|SOLUTION|TEACHING|QUESTION)\]([+-])?(?:[ \t]+([^\r\n]*))?(?:\r?\n)?/i;

// Custom remark plugin supporting GitHub alerts (> [!NOTE], > [!TIP], > [!WARNING]),
// learning blocks (> [!EXERCISE], > [!SOLUTION]), and translated course callouts
// (> [!teaching], > [!question]- ...), including nested blockquotes.
export function remarkCallouts() {
  return (tree: Root) => {
    visit(tree, "blockquote", (node: Blockquote) => {
      const firstChild = node.children[0];
      if (!firstChild || firstChild.type !== "paragraph") return;

      const firstInline = firstChild.children[0];
      if (!firstInline || firstInline.type !== "text") return;

      const match = firstInline.value.match(ALERT_LINE_PATTERN);
      if (!match) return;

      const calloutType = match[1].toLowerCase() as CalloutType;
      const collapseFlag = match[2];
      const customTitle = match[3]?.trim() ?? "";
      const remainingText = firstInline.value.slice(match[0].length);

      if (remainingText.length > 0) {
        (firstInline as Text).value = remainingText;
      } else {
        firstChild.children.shift();
        if (firstChild.children[0]?.type === "break") {
          firstChild.children.shift();
        }
        if (firstChild.children.length === 0) {
          node.children.shift();
        }
      }

      if (
        node.children[0]?.type === "paragraph" &&
        (node.children[0] as Paragraph).children.length === 0
      ) {
        node.children.shift();
      }

      const isCollapsed =
        collapseFlag === "-" ||
        (calloutType === "solution" && collapseFlag !== "+");

      node.data = {
        ...node.data,
        hName: "callout-block",
        hProperties: {
          "data-callout-type": calloutType,
          ...(customTitle ? { "data-callout-title": customTitle } : {}),
          ...(isCollapsed ? { "data-callout-collapsed": "true" } : {}),
        },
      };
    });
  };
}
