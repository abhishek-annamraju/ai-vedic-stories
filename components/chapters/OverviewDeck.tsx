"use client";

import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { clsx } from "clsx";
import type { RichText as RichTextBlocks } from "@/lib/content/types";
import { RichText } from "@/components/ui/RichText";
import { Narrator } from "@/components/grandpa/Narrator";
import { Button } from "@/components/ui/Button";
import { moodForTeaching, splitBeats } from "@/lib/content/beats";
import type { GrandpaMood } from "@/lib/grandpa";

export function overviewCards(overview: RichTextBlocks): { blocks: RichTextBlocks; mood: GrandpaMood }[] {
  return splitBeats(overview).map((blocks, i) => ({ blocks, mood: moodForTeaching(blocks, i) }));
}

/** A chapter's "big idea", told one small card at a time with Grandpa reacting to each. */
export function OverviewDeck({
  overview,
  index,
  onIndex,
}: {
  overview: RichTextBlocks;
  index: number;
  onIndex: (i: number) => void;
}) {
  const cards = overviewCards(overview);
  const reduce = useReducedMotion();
  const card = cards[index];
  const last = index === cards.length - 1;

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if ((info.offset.x < -70 || info.velocity.x < -500) && !last) onIndex(index + 1);
    else if ((info.offset.x > 70 || info.velocity.x > 500) && index > 0) onIndex(index - 1);
  };

  return (
    <div>
      <div className="relative">
        <div aria-hidden className="absolute inset-x-3 -bottom-2 top-3 rotate-[1.2deg] rounded-[1.75rem] bg-surface-2" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={index}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: 160, rotate: 5, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -160, rotate: -5, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            drag={reduce ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={onDragEnd}
            aria-live="polite"
            className="relative flex min-h-56 touch-pan-y items-start gap-3 rounded-[1.75rem] border-2 border-[#e9c27a] bg-[#fff8e6] p-5 text-[#4a2f1b] sm:p-7"
          >
            <Narrator mood={card.mood} size={72} className="shrink-0 lg:hidden" />
            <RichText blocks={card.blocks} className="text-lg sm:text-xl" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-5 flex items-center justify-between gap-2">
        <Button variant="soft" onClick={() => onIndex(index - 1)} disabled={index === 0} aria-label="Previous idea">
          ←
        </Button>
        <div className="flex min-w-0 flex-wrap justify-center gap-1.5" aria-label={`Idea ${index + 1} of ${cards.length}`}>
          {cards.map((_, i) => (
            <button
              key={i}
              onClick={() => onIndex(i)}
              aria-label={`Idea ${i + 1}`}
              aria-current={i === index}
              className={clsx("size-3 rounded-full transition-all", i === index ? "w-7 bg-saffron" : i < index ? "bg-leaf" : "bg-border")}
            />
          ))}
        </div>
        <Button variant={last ? "soft" : "primary"} onClick={() => onIndex(index + 1)} disabled={last} aria-label="Next idea">
          {last ? "✓" : "Next →"}
        </Button>
      </div>
    </div>
  );
}
