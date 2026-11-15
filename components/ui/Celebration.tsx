"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useProgress, type Milestone } from "@/lib/progress-store";
import { Grandpa } from "@/components/grandpa/Grandpa";
import type { GrandpaMood } from "@/lib/grandpa";

function copy(m: Milestone): { title: string; body: string; big: boolean; mood: GrandpaMood } {
  switch (m.kind) {
    case "story":
      return { title: "A lotus blooms! 🪷", body: `You finished “${m.title}”. It now glows on your path.`, big: false, mood: "delighted" };
    case "chapter":
      return { title: `Chapter ${m.number} learned! 🪷`, body: `“${m.title}” is now a lotus on your path.`, big: false, mood: "proud" };
    case "quiz":
      return { title: "Quiz complete! 🌟", body: `You answered ${m.score} of ${m.total} correctly.`, big: false, mood: "cheer" };
    case "grove-complete":
      return {
        title: "You walked the whole Story Grove!",
        body: "You know Ashtavakra and King Janaka now. The path up Gita Hill is waiting for you.",
        big: true,
        mood: "hero",
      };
    case "gita-complete":
      return {
        title: "You finished the whole Ashtavakra Gita!",
        body: "All 20 chapters and 298 verses. Like Janaka, you have heard the whole teaching. How wonderful you are!",
        big: true,
        mood: "birthday",
      };
  }
}

/** Short, non-blocking celebration. Small for a story/chapter, bigger only for whole-path milestones. */
export function Celebration() {
  const celebration = useProgress((s) => s.celebration);
  const clear = useProgress((s) => s.clearCelebration);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!celebration) return;
    const big = celebration.kind === "grove-complete" || celebration.kind === "gita-complete";
    const t = setTimeout(clear, big ? 7000 : 3500);
    return () => clearTimeout(t);
  }, [celebration, clear]);

  const c = celebration ? copy(celebration) : null;

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-40 flex justify-center px-4 sm:bottom-6">
      <AnimatePresence>
        {c && (
          <motion.div
            key={c.title}
            role="status"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className={`pointer-events-auto card relative flex max-w-md items-center gap-3 overflow-hidden ${c.big ? "p-6" : "p-4"}`}
          >
            {c.big && !reduce && (
              <div aria-hidden className="absolute inset-0">
                {Array.from({ length: 12 }, (_, i) => (
                  <motion.span
                    key={i}
                    className="absolute text-xl"
                    style={{ left: `${(i * 83) % 100}%`, top: "-10%" }}
                    animate={{ y: [0, 220], rotate: [0, 180], opacity: [1, 0] }}
                    transition={{ duration: 2.4, delay: i * 0.12 }}
                  >
                    🌸
                  </motion.span>
                ))}
              </div>
            )}
            <motion.span
              aria-hidden
              initial={reduce ? false : { scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.1 }}
            >
              <Grandpa mood={c.mood} size={c.big ? 96 : 64} decorative />
            </motion.span>
            <div className="relative">
              <p className={`font-display font-extrabold ${c.big ? "text-xl" : "text-lg"}`}>{c.title}</p>
              <p className="text-sm text-muted">{c.body}</p>
            </div>
            <button
              onClick={clear}
              className="relative ml-1 flex size-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-surface-2"
              aria-label="Close"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
