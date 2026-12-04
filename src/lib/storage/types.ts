import { z } from "zod";

export const quizResultSchema = z.object({
  selectedOption: z.number().int().nonnegative(),
  isCorrect: z.boolean(),
  answeredAt: z.string(),
});

export const courseProgressSchema = z.object({
  completedChapters: z.array(z.string()),
  lastVisitedChapter: z.string().optional(),
  lastVisitedAt: z.string().optional(),
  quizzes: z.record(z.string(), quizResultSchema),
});

export const learningStoreSchema = z.object({
  version: z.literal(1),
  courses: z.record(z.string(), courseProgressSchema),
});

export type QuizResult = z.infer<typeof quizResultSchema>;
export type CourseProgress = z.infer<typeof courseProgressSchema>;
export type LearningStoreData = z.infer<typeof learningStoreSchema>;

export interface ProgressStorage {
  getProgress(courseSlug: string): CourseProgress;
  setChapterComplete(
    courseSlug: string,
    chapterSlug: string,
    completed: boolean
  ): void;
  getLastVisited(courseSlug: string): string | undefined;
  setLastVisited(courseSlug: string, chapterSlug: string): void;
  saveQuizResult(
    courseSlug: string,
    chapterSlug: string,
    quizIndex: number,
    result: QuizResult
  ): void;
  clearQuizResult(
    courseSlug: string,
    chapterSlug: string,
    quizIndex: number
  ): void;
  exportAll(): LearningStoreData;
  importAll(payload: unknown): LearningStoreData;
  subscribe(listener: () => void): () => void;
  getSnapshot(): LearningStoreData;
  getServerSnapshot(): LearningStoreData;
}
