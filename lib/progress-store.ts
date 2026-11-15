"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Milestone =
  | { kind: "story"; id: string; title: string }
  | { kind: "chapter"; number: number; title: string }
  | { kind: "grove-complete" }
  | { kind: "gita-complete" }
  | { kind: "quiz"; score: number; total: number };

interface Settings {
  night: boolean;
  calm: boolean;
  textSize: "md" | "lg" | "xl";
}

interface ProgressState {
  storiesDone: string[];
  chaptersDone: number[];
  quizBest: number | null;
  settings: Settings;
  /** The latest celebration to show; cleared once shown. Not persisted. */
  celebration: Milestone | null;
  completeStory: (id: string, title: string, totalStories: number) => void;
  completeChapter: (n: number, title: string, totalChapters: number) => void;
  recordQuiz: (score: number, total: number) => void;
  setSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  clearCelebration: () => void;
  reset: () => void;
}

type PersistedProgress = Pick<ProgressState, "storiesDone" | "chaptersDone" | "quizBest" | "settings">;

const DEFAULT_SETTINGS: Settings = { night: false, calm: false, textSize: "md" };

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      storiesDone: [],
      chaptersDone: [],
      quizBest: null,
      settings: DEFAULT_SETTINGS,
      celebration: null,
      completeStory: (id, title, totalStories) => {
        const { storiesDone } = get();
        if (storiesDone.includes(id)) return;
        const next = [...storiesDone, id];
        set({
          storiesDone: next,
          celebration: next.length === totalStories ? { kind: "grove-complete" } : { kind: "story", id, title },
        });
      },
      completeChapter: (n, title, totalChapters) => {
        const { chaptersDone } = get();
        if (chaptersDone.includes(n)) return;
        const next = [...chaptersDone, n];
        set({
          chaptersDone: next,
          celebration: next.length === totalChapters ? { kind: "gita-complete" } : { kind: "chapter", number: n, title },
        });
      },
      recordQuiz: (score, total) => {
        const best = get().quizBest;
        set({ quizBest: best === null ? score : Math.max(best, score), celebration: { kind: "quiz", score, total } });
      },
      setSetting: (key, value) => set({ settings: { ...get().settings, [key]: value } }),
      clearCelebration: () => set({ celebration: null }),
      reset: () => set({ storiesDone: [], chaptersDone: [], quizBest: null, celebration: null }),
    }),
    {
      name: "vedic-stories-progress",
      // v2: the stories were replaced with the full retellings (new ids), so old story progress is dropped.
      version: 2,
      migrate: (persisted, version) => {
        const state = persisted as PersistedProgress;
        return version < 2 ? { ...state, storiesDone: [] } : state;
      },
      partialize: ({ storiesDone, chaptersDone, quizBest, settings }) => ({
        storiesDone,
        chaptersDone,
        quizBest,
        settings,
      }),
    }
  )
);
