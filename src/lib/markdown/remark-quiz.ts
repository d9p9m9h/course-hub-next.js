import type { Code, Parent, Root } from "mdast";
import { visit } from "unist-util-visit";

interface QuizMdastNode {
  type: "quizBlock";
  data: {
    hName: string;
    hProperties: Record<string, string>;
    hChildren: [];
  };
}

// Replace ```quiz fenced blocks with a custom mdast node during the remark phase
// so mdast-util-to-hast does not wrap them in <pre> and rehype-pretty-code
// never tries to syntax-highlight "quiz" as a language.
export function remarkQuiz() {
  return (tree: Root) => {
    let quizIndex = 0;

    visit(
      tree,
      "code",
      (node: Code, index: number | undefined, parent: Parent | undefined) => {
        if (node.lang?.trim().toLowerCase() !== "quiz") return;
        if (parent === undefined || index === undefined) return;

        const currentIndex = quizIndex++;
        const replacement: QuizMdastNode = {
          type: "quizBlock",
          data: {
            hName: "quiz-block",
            hProperties: {
              "data-quiz-json": node.value,
              "data-quiz-index": String(currentIndex),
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
