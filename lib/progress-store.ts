"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_LANG, type Lang } from "./i18n";

export type Milestone =
  | { kind: "story"; id: string; title: string }
  | { kind: "chapter"; number: number; title: string }
  | { kind: "grove-complete" }
  | { kind: "gita-complete" };

interface Settings {
  night: boolean;
  calm: boolean;
  textSize: "md" | "lg" | "xl";
  /** The language Grandpa tells the stories in (the app's buttons stay in English). Missing in older saves. */
  lang?: Lang;
}

interface ProgressState {
  storiesDone: string[];
  /** Whose lotuses these are: an account (its name key), or null for a guest who hasn’t logged in. */
  owner: string | null;
  chaptersDone: number[];
  settings: Settings;
  /** The latest celebration to show; cleared once shown. Not persisted. */
  celebration: Milestone | null;
  /** groveIds: the Story Grove's stories, so finishing all of them gets the big celebration (other collections pass none). */
  completeStory: (id: string, title: string, groveIds?: string[]) => void;
  completeChapter: (n: number, title: string, totalChapters: number) => void;
  setSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  clearCelebration: () => void;
  reset: () => void;
  /** Replace the finished lists (used when progress is loaded from the child’s account). */
  setDone: (p: { storiesDone: string[]; chaptersDone: number[] }, owner: string | null) => void;
  /** Logging out: the next reader on this device starts fresh. */
  clearForLogout: () => void;
}

type PersistedProgress = Pick<ProgressState, "storiesDone" | "chaptersDone" | "settings" | "owner">;

// Night is the default: Grandpa tells his stories under the stars.
const DEFAULT_SETTINGS: Settings = { night: true, calm: false, textSize: "md", lang: DEFAULT_LANG };

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      owner: null,
      storiesDone: [],
      chaptersDone: [],
      settings: DEFAULT_SETTINGS,
      celebration: null,
      completeStory: (id, title, groveIds) => {
        const { storiesDone } = get();
        if (storiesDone.includes(id)) return;
        const next = [...storiesDone, id];
        const groveDone = !!groveIds?.includes(id) && groveIds.every((g) => next.includes(g));
        set({
          storiesDone: next,
          celebration: groveDone ? { kind: "grove-complete" } : { kind: "story", id, title },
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
      setSetting: (key, value) => set({ settings: { ...get().settings, [key]: value } }),
      clearCelebration: () => set({ celebration: null }),
      reset: () => set({ storiesDone: [], chaptersDone: [], celebration: null }),
      setDone: ({ storiesDone, chaptersDone }, owner) => set({ storiesDone, chaptersDone, owner }),
      clearForLogout: () => set({ storiesDone: [], chaptersDone: [], owner: null, celebration: null }),
    }),
    {
      name: "vedic-stories-progress",
      // v2: the stories were replaced with the full retellings (new ids), so old story progress is dropped.
      version: 3,
      migrate: (persisted, version) => {
        const state = persisted as PersistedProgress;
        let next = state;
        if (version < 2) next = { ...next, storiesDone: [] };
        // v3: night became the default look.
        if (version < 3) next = { ...next, settings: { ...DEFAULT_SETTINGS, ...next.settings, night: true } };
        return next;
      },
      partialize: ({ storiesDone, chaptersDone, settings, owner }) => ({
        owner,
        storiesDone,
        chaptersDone,
        settings,
      }),
    }
  )
);
