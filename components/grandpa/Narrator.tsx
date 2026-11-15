"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";
import { Grandpa } from "./Grandpa";
import type { GrandpaMood } from "@/lib/grandpa";

/** Grandpa pops in with each new feeling. */
export function Narrator({ mood, size, className }: { mood: GrandpaMood; size: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={clsx("relative", className)} style={{ width: size, height: size }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={mood}
          className="absolute inset-0"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.55, rotate: -14, y: 14 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8, transition: { duration: 0.12 } }}
          transition={{ type: "spring", stiffness: 380, damping: 16 }}
        >
          <Grandpa mood={mood} size={size} className="anim-bob" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

