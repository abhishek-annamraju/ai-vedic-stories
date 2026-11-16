"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useProgress, type Milestone } from "@/lib/progress-store";
import { Grandpa } from "@/components/grandpa/Grandpa";
import type { GrandpaMood } from "@/lib/grandpa";
import type { Lang } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";
import { chapterTitle, storyTitle } from "@/lib/story-titles";

function copy(m: Milestone, lang: Lang): { title: string; body: string; big: boolean; mood: GrandpaMood } {
  const te = lang === "te";
  switch (m.kind) {
    case "story": {
      const t = storyTitle(m.id, lang, { title: m.title, subtitle: "" }).title;
      return te
        ? { title: "తామర పువ్వు పూసింది! 🪷", body: `“${t}” కథ పూర్తి చేశావు. ఇప్పుడది నీ దారిలో మెరుస్తోంది.`, big: false, mood: "delighted" }
        : { title: "A lotus blooms! 🪷", body: `You finished “${t}”. It now glows on your path.`, big: false, mood: "delighted" };
    }
    case "chapter": {
      const t = chapterTitle(m.number, lang, m.title);
      return te
        ? { title: `${m.number}వ అధ్యాయం విన్నావు! 🪷`, body: `“${t}” ఇప్పుడు నీ దారిలో ఒక తామర పువ్వు.`, big: false, mood: "proud" }
        : { title: `Chapter ${m.number} learned! 🪷`, body: `“${t}” is now a lotus on your path.`, big: false, mood: "proud" };
    }
    case "grove-complete":
      return {
        title: te ? "కథల తోట మొత్తం నడిచేశావు!" : "You walked the whole Story Grove!",
        body: te
          ? "ఇప్పుడు నీకు అష్టావక్రుడూ, జనక మహారాజూ బాగా తెలుసు. గీతా కొండ దారి నీ కోసం ఎదురుచూస్తోంది."
          : "You know Ashtavakra and King Janaka now. The path up Gita Hill is waiting for you.",
        big: true,
        mood: "hero",
      };
    case "gita-complete":
      return {
        title: te ? "అష్టావక్ర గీత మొత్తం పూర్తి చేశావు!" : "You finished the whole Ashtavakra Gita!",
        body: te
          ? "20 అధ్యాయాలు, 298 శ్లోకాలు. జనకుడిలాగే నువ్వు కూడా బోధ మొత్తం విన్నావు. ఎంత అద్భుతం!"
          : "All 20 chapters and 298 verses. Like Janaka, you have heard the whole teaching. How wonderful you are!",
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

  const lang = useLang();
  const c = celebration ? copy(celebration, lang) : null;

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
