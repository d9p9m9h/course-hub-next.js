import type { Element, Root, Text } from "hast";
import type { ShikiTransformer } from "shiki";
import { visit } from "unist-util-visit";

// Shiki transformer that attaches the original unhighlighted source code onto
// <pre data-raw-code="..."> during server-side highlighting.
export const rawCodeTransformer: ShikiTransformer = {
  name: "attach-raw-code",
  pre(node) {
    node.properties["data-raw-code"] = this.source;
  },
};

function readTextContent(element: Element): string {
  return element.children
    .map((child) => {
      if (child.type === "text") return (child as Text).value;
      if (child.type === "element") return readTextContent(child);
      return "";
    })
    .join("");
}

// Promote code block metadata (title, language, raw source) onto the outer
// <figure data-rehype-pretty-code-figure> so our React figure component can
// render a clean header bar with a Copy button without inspecting child trees.
export function rehypeCodeBlockMeta() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      if (
        node.tagName !== "figure" ||
        node.properties["data-rehype-pretty-code-figure"] === undefined
      ) {
        return;
      }

      const nextChildren: Element["children"] = [];

      for (const child of node.children) {
        if (child.type !== "element") {
          nextChildren.push(child);
          continue;
        }

        if (
          child.tagName === "figcaption" &&
          child.properties["data-rehype-pretty-code-title"] !== undefined
        ) {
          node.properties["data-code-title"] = readTextContent(child);
          continue;
        }

        if (child.tagName === "pre") {
          // rehype-parse normalizes HTML data-raw-code attributes to camelCase dataRawCode.
          const rawCodeProp =
            child.properties.dataRawCode ?? child.properties["data-raw-code"];
          const rawCode =
            typeof rawCodeProp === "string"
              ? rawCodeProp
              : readTextContent(child).replace(/\n$/, "");

          const language =
            child.properties["data-language"] ?? child.properties.dataLanguage;

          node.properties["data-raw-code"] = rawCode;
          delete child.properties.dataRawCode;
          delete child.properties["data-raw-code"];

          if (typeof language === "string") {
            node.properties["data-language"] = language;
          }
        }

        nextChildren.push(child);
      }

      node.children = nextChildren;
    });
  };
}
