// Server Component: parses and validates quiz JSON with Zod at build/render time,
// showing a clear inline error naming the chapter file if a quiz block is malformed.
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { quizSchema } from "@/lib/markdown/quiz-schema";
import { QuizCard } from "./quiz-card";

interface QuizBlockProps {
  rawJson: string;
  quizIndex: number;
  courseSlug: string;
  chapterSlug: string;
  chapterPath: string;
}

export function QuizBlock({
  rawJson,
  quizIndex,
  courseSlug,
  chapterSlug,
  chapterPath,
}: QuizBlockProps) {
  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawJson);
  } catch (err) {
    const reason = err instanceof Error ? err.message : "Invalid JSON syntax";
    return (
      <div className="not-prose my-6">
        <Alert variant="destructive">
          <AlertCircle className="size-4" />
          <AlertTitle>Invalid quiz in {chapterPath}</AlertTitle>
          <AlertDescription>
            Quiz #{quizIndex + 1} contains malformed JSON: {reason}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const validated = quizSchema.safeParse(parsedJson);
  if (!validated.success) {
    const details = validated.error.issues
      .map((issue) => `${issue.path.join(".") || "quiz"}: ${issue.message}`)
      .join("; ");

    return (
      <div className="not-prose my-6">
        <Alert variant="destructive">
          <AlertCircle className="size-4" />
          <AlertTitle>Invalid quiz in {chapterPath}</AlertTitle>
          <AlertDescription>
            Quiz #{quizIndex + 1} failed validation: {details}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <QuizCard
      courseSlug={courseSlug}
      chapterSlug={chapterSlug}
      quizIndex={quizIndex}
      quiz={validated.data}
    />
  );
}
