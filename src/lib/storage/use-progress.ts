"use client";

// Client-only hook subscribing to progress storage via useSyncExternalStore
// with a stable server snapshot so SSR and initial hydration never mismatch.
import { useCallback, useSyncExternalStore } from "react";
import { getQuizKey, localProgressStorage } from "./local-storage";
import type { LearningStoreData, QuizResult } from "./types";

export function useLearningStore() {
  const store: LearningStoreData = useSyncExternalStore(
    localProgressStorage.subscribe,
    () => localProgressStorage.getSnapshot(),
    () => localProgressStorage.getServerSnapshot()
  );

  const isChapterComplete = useCallback(
    (courseSlug: string, chapterSlug: string): boolean => {
      const course = store.courses[courseSlug];
      return course ? course.completedChapters.includes(chapterSlug) : false;
    },
    [store]
  );

  const getCompletedCount = useCallback(
    (courseSlug: string): number => {
      return store.courses[courseSlug]?.completedChapters.length ?? 0;
    },
    [store]
  );

  const getLastVisited = useCallback(
    (courseSlug: string): string | undefined => {
      return store.courses[courseSlug]?.lastVisitedChapter;
    },
    [store]
  );

  const getQuizResult = useCallback(
    (
      courseSlug: string,
      chapterSlug: string,
      quizIndex: number
    ): QuizResult | undefined => {
      const course = store.courses[courseSlug];
      if (!course) return undefined;
      return course.quizzes[getQuizKey(chapterSlug, quizIndex)];
    },
    [store]
  );

  const setChapterComplete = useCallback(
    (courseSlug: string, chapterSlug: string, completed: boolean) => {
      localProgressStorage.setChapterComplete(
        courseSlug,
        chapterSlug,
        completed
      );
    },
    []
  );

  const setLastVisited = useCallback(
    (courseSlug: string, chapterSlug: string) => {
      localProgressStorage.setLastVisited(courseSlug, chapterSlug);
    },
    []
  );

  const saveQuizResult = useCallback(
    (
      courseSlug: string,
      chapterSlug: string,
      quizIndex: number,
      result: QuizResult
    ) => {
      localProgressStorage.saveQuizResult(
        courseSlug,
        chapterSlug,
        quizIndex,
        result
      );
    },
    []
  );

  const clearQuizResult = useCallback(
    (courseSlug: string, chapterSlug: string, quizIndex: number) => {
      localProgressStorage.clearQuizResult(courseSlug, chapterSlug, quizIndex);
    },
    []
  );

  const exportAll = useCallback(() => {
    return localProgressStorage.exportAll();
  }, []);

  const importAll = useCallback((payload: unknown) => {
    return localProgressStorage.importAll(payload);
  }, []);

  return {
    store,
    isChapterComplete,
    getCompletedCount,
    getLastVisited,
    getQuizResult,
    setChapterComplete,
    setLastVisited,
    saveQuizResult,
    clearQuizResult,
    exportAll,
    importAll,
  };
}
