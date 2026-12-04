import { z } from "zod";

// Shared Zod schema for ```quiz fenced blocks so both the server Markdown
// renderer and client QuizCard share one source of truth without importing
// server-only Node filesystem modules into the client bundle.
export const quizSchema = z
  .object({
    question: z.string().min(1, "Quiz question must not be empty"),
    options: z
      .array(z.string().min(1, "Quiz option must not be empty"))
      .min(2, "Quiz must provide at least 2 options"),
    answer: z.number().int().nonnegative("Answer index must be 0 or greater"),
    explanation: z.string().min(1, "Quiz explanation must not be empty"),
  })
  .refine((data) => data.answer < data.options.length, {
    message: "Answer index must point to a valid option",
    path: ["answer"],
  });

export type QuizData = z.infer<typeof quizSchema>;
