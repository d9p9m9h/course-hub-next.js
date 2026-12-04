"use client";

// Client Component because quizzes accept user input, show immediate feedback,
// and persist answers via the client storage hook.
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { QuizData } from "@/lib/markdown/quiz-schema";
import { useLearningStore } from "@/lib/storage";
import { cn } from "@/lib/utils";

interface QuizCardProps {
  courseSlug: string;
  chapterSlug: string;
  quizIndex: number;
  quiz: QuizData;
}

export function QuizCard({
  courseSlug,
  chapterSlug,
  quizIndex,
  quiz,
}: QuizCardProps) {
  const { getQuizResult, saveQuizResult, clearQuizResult } = useLearningStore();
  const saved = getQuizResult(courseSlug, chapterSlug, quizIndex);

  function handleSelect(optionIndex: number) {
    saveQuizResult(courseSlug, chapterSlug, quizIndex, {
      selectedOption: optionIndex,
      isCorrect: optionIndex === quiz.answer,
      answeredAt: new Date().toISOString(),
    });
  }

  function handleReset() {
    clearQuizResult(courseSlug, chapterSlug, quizIndex);
  }

  return (
    <Card className="not-prose my-6 gap-4 py-5">
      <CardHeader className="px-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs font-medium">
            <HelpCircle className="text-primary size-3.5" />
            <span>Check your understanding</span>
          </span>
          {saved && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground h-7 gap-1 px-2 text-xs"
              onClick={handleReset}
              aria-label="Reset quiz answer"
            >
              <RotateCcw className="size-3" />
              <span>Reset</span>
            </Button>
          )}
        </div>
        <CardTitle className="text-base leading-snug font-semibold">
          {quiz.question}
        </CardTitle>
      </CardHeader>

      <CardContent className="grid gap-2 px-5">
        {quiz.options.map((option, index) => {
          const isSelected = saved?.selectedOption === index;
          const isCorrectOption = index === quiz.answer;
          const showCorrect = saved !== undefined && isCorrectOption;
          const showWrong =
            saved !== undefined && isSelected && !isCorrectOption;

          return (
            <button
              key={`${quizIndex}-${index}`}
              type="button"
              onClick={() => handleSelect(index)}
              aria-pressed={isSelected}
              className={cn(
                "focus-visible:ring-ring flex min-h-11 w-full items-center justify-between gap-3 rounded-md border px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none",
                !saved && "hover:bg-accent/70",
                showCorrect &&
                  "text-foreground border-emerald-500/50 bg-emerald-500/10",
                showWrong &&
                  "border-destructive/50 bg-destructive/10 text-foreground",
                saved &&
                  !showCorrect &&
                  !showWrong &&
                  "opacity-75 hover:opacity-100"
              )}
            >
              <span className="flex items-center gap-3">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded border font-mono text-xs font-medium tabular-nums">
                  {String.fromCharCode(65 + index)}
                </span>
                <span>{option}</span>
              </span>
              {showCorrect && (
                <CheckCircle2
                  className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-label="Correct option"
                />
              )}
              {showWrong && (
                <XCircle
                  className="text-destructive size-4 shrink-0"
                  aria-label="Incorrect option"
                />
              )}
            </button>
          );
        })}
      </CardContent>

      {saved && (
        <CardFooter className="px-5">
          <Alert variant={saved.isCorrect ? "tip" : "destructive"}>
            {saved.isCorrect ? (
              <CheckCircle2 className="size-4" />
            ) : (
              <XCircle className="size-4" />
            )}
            <AlertTitle>
              {saved.isCorrect ? "Correct" : "Not quite right"}
            </AlertTitle>
            <AlertDescription>{quiz.explanation}</AlertDescription>
          </Alert>
        </CardFooter>
      )}
    </Card>
  );
}
