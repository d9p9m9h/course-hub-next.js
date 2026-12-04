import {
  learningStoreSchema,
  type CourseProgress,
  type LearningStoreData,
  type ProgressStorage,
  type QuizResult,
} from "./types";

const STORAGE_KEY = "course-hub:progress:v1";

// Frozen empty objects ensure useSyncExternalStore gets referentially stable
// snapshots on the server and before hydration without reading localStorage.
const EMPTY_STORE: LearningStoreData = Object.freeze({
  version: 1,
  courses: {},
});

const EMPTY_COURSE_PROGRESS: CourseProgress = Object.freeze({
  completedChapters: [],
  quizzes: {},
});

let cachedRaw: string | null = null;
let cachedSnapshot: LearningStoreData = EMPTY_STORE;
let storageBlocked = false;
const listeners = new Set<() => void>();
let storageListenerBound = false;

function readRawStorage(): string | null {
  if (typeof window === "undefined" || storageBlocked) return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    storageBlocked = true;
    return null;
  }
}

function writeRawStorage(data: LearningStoreData): void {
  const serialized = JSON.stringify(data);
  cachedRaw = serialized;
  cachedSnapshot = data;

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
      storageBlocked = false;
    } catch {
      // If localStorage is blocked or full, keep the snapshot in memory for this session.
      storageBlocked = true;
    }
  }

  for (const listener of listeners) {
    listener();
  }
}

function getOrCreateCourse(
  store: LearningStoreData,
  courseSlug: string
): CourseProgress {
  return (
    store.courses[courseSlug] ?? {
      completedChapters: [],
      quizzes: {},
    }
  );
}

export function getQuizKey(chapterSlug: string, quizIndex: number): string {
  return `${chapterSlug}:${quizIndex}`;
}

export const localProgressStorage: ProgressStorage = {
  getSnapshot(): LearningStoreData {
    if (storageBlocked) {
      return cachedSnapshot;
    }

    const raw = readRawStorage();
    if (raw === cachedRaw) {
      return cachedSnapshot;
    }

    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = EMPTY_STORE;
      return cachedSnapshot;
    }

    try {
      const parsed = learningStoreSchema.safeParse(JSON.parse(raw));
      cachedSnapshot = parsed.success ? parsed.data : EMPTY_STORE;
    } catch {
      cachedSnapshot = EMPTY_STORE;
    }

    return cachedSnapshot;
  },

  getServerSnapshot(): LearningStoreData {
    return EMPTY_STORE;
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener);

    if (typeof window !== "undefined" && !storageListenerBound) {
      storageListenerBound = true;
      window.addEventListener("storage", (event) => {
        if (event.key === STORAGE_KEY) {
          cachedRaw = null;
          for (const sub of listeners) {
            sub();
          }
        }
      });
    }

    return () => {
      listeners.delete(listener);
    };
  },

  getProgress(courseSlug: string): CourseProgress {
    return this.getSnapshot().courses[courseSlug] ?? EMPTY_COURSE_PROGRESS;
  },

  setChapterComplete(
    courseSlug: string,
    chapterSlug: string,
    completed: boolean
  ): void {
    const current = this.getSnapshot();
    const course = getOrCreateCourse(current, courseSlug);
    const completedSet = new Set(course.completedChapters);

    if (completed) {
      completedSet.add(chapterSlug);
    } else {
      completedSet.delete(chapterSlug);
    }

    writeRawStorage({
      version: 1,
      courses: {
        ...current.courses,
        [courseSlug]: {
          ...course,
          completedChapters: Array.from(completedSet),
        },
      },
    });
  },

  getLastVisited(courseSlug: string): string | undefined {
    return this.getProgress(courseSlug).lastVisitedChapter;
  },

  setLastVisited(courseSlug: string, chapterSlug: string): void {
    const current = this.getSnapshot();
    const course = getOrCreateCourse(current, courseSlug);

    if (course.lastVisitedChapter === chapterSlug) {
      return;
    }

    writeRawStorage({
      version: 1,
      courses: {
        ...current.courses,
        [courseSlug]: {
          ...course,
          lastVisitedChapter: chapterSlug,
          lastVisitedAt: new Date().toISOString(),
        },
      },
    });
  },

  saveQuizResult(
    courseSlug: string,
    chapterSlug: string,
    quizIndex: number,
    result: QuizResult
  ): void {
    const current = this.getSnapshot();
    const course = getOrCreateCourse(current, courseSlug);
    const key = getQuizKey(chapterSlug, quizIndex);

    writeRawStorage({
      version: 1,
      courses: {
        ...current.courses,
        [courseSlug]: {
          ...course,
          quizzes: {
            ...course.quizzes,
            [key]: result,
          },
        },
      },
    });
  },

  clearQuizResult(
    courseSlug: string,
    chapterSlug: string,
    quizIndex: number
  ): void {
    const current = this.getSnapshot();
    const course = current.courses[courseSlug];
    if (!course) return;

    const key = getQuizKey(chapterSlug, quizIndex);
    if (!(key in course.quizzes)) return;

    const remainingQuizzes = { ...course.quizzes };
    delete remainingQuizzes[key];

    writeRawStorage({
      version: 1,
      courses: {
        ...current.courses,
        [courseSlug]: {
          ...course,
          quizzes: remainingQuizzes,
        },
      },
    });
  },

  exportAll(): LearningStoreData {
    return this.getSnapshot();
  },

  importAll(payload: unknown): LearningStoreData {
    const parsed = learningStoreSchema.safeParse(payload);
    if (!parsed.success) {
      throw new Error(
        "Invalid progress backup file. Expected Course Hub v1 JSON format."
      );
    }
    writeRawStorage(parsed.data);
    return parsed.data;
  },
};
