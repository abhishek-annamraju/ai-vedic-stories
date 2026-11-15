"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "./Button";
import { Inline } from "./RichText";
import { Grandpa } from "@/components/grandpa/Grandpa";
import type { GrandpaMood } from "@/lib/grandpa";

const THINK_MS = 4000;

/**
 * Think-before-reveal. The child lights a little lamp and gets a few quiet seconds to think (the lamp
 * flame grows while they do) before the guru's answer can be revealed. They can also type their own idea.
 */
export function ThinkingLamp({
  question,
  reveal,
  revealMood = "teaching",
  onRevealed,
  bare = false,
}: {
  /** Drop the card frame when the lamp already sits inside a card. */
  bare?: boolean;
  question: string;
  reveal: string;
  /** Grandpa's face when he gives the answer. */
  revealMood?: GrandpaMood;
  onRevealed?: () => void;
}) {
  const [phase, setPhase] = useState<"idle" | "thinking" | "ready" | "revealed">("idle");
  const [idea, setIdea] = useState("");
  const reduce = useReducedMotion();

  useEffect(() => {
    if (phase !== "thinking") return;
    const t = setTimeout(() => setPhase("ready"), THINK_MS);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <section aria-labelledby="think-q" className={bare ? "" : "card p-5 sm:p-6"}>
      <div className="flex items-start gap-3">
        <Grandpa
          mood={phase === "idle" ? "wondering" : phase === "thinking" ? "pondering-idea" : "idea"}
          size={80}
          decorative
        />
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-muted">Think about it</p>
          <h2 id="think-q" className="mt-1 font-display text-xl font-bold leading-snug sm:text-2xl">
            <Inline text={question} />
          </h2>
        </div>
      </div>

      <label className="mt-4 block text-sm font-bold text-muted" htmlFor="my-idea">
        My idea (you can also just think it!)
      </label>
      <textarea
        id="my-idea"
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        rows={2}
        className="mt-1 w-full rounded-2xl border-2 border-border bg-surface-2 p-3 text-base"
        placeholder="I think…"
      />

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <div className="relative h-16 w-14" aria-hidden>
          <svg viewBox="0 0 40 50" className="h-full w-full">
            <motion.path
              d="M20 4 Q29 18 20 30 Q11 18 20 4Z"
              fill="#ffb02e"
              style={{ transformOrigin: "20px 30px" }}
              initial={false}
              animate={{
                scale: phase === "idle" ? 0.25 : phase === "thinking" ? 1 : 1.1,
                opacity: phase === "idle" ? 0.4 : 1,
              }}
              transition={{ duration: phase === "thinking" && !reduce ? THINK_MS / 1000 : 0.3, ease: "easeInOut" }}
            />
            <path d="M4 34 Q20 32 36 34 Q32 48 20 48 Q8 48 4 34Z" fill="#c9733a" />
          </svg>
        </div>
        {phase === "idle" && (
          <Button onClick={() => setPhase("thinking")}>🪔 Light the thinking lamp</Button>
        )}
        {phase === "thinking" && <p className="font-display text-lg font-bold text-muted">Think… think… think…</p>}
        {phase === "ready" && (
          <Button
            variant="leaf"
            onClick={() => {
              setPhase("revealed");
              onRevealed?.();
            }}
          >
            See what Grandpa says
          </Button>
        )}
      </div>

      <div aria-live="polite">
        <AnimatePresence>
          {phase === "revealed" && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 flex items-end gap-3 rounded-3xl bg-leaf-soft p-4"
            >
              <Grandpa mood={revealMood} size={72} decorative />
              <div>
                {idea.trim() && (
                  <p className="mb-2 text-sm text-muted">
                    You thought: <span className="italic">“{idea.trim()}”</span>
                  </p>
                )}
                <p className="text-lg leading-relaxed"><Inline text={reveal} /></p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
