"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";
import { QUIZ } from "@/lib/content/ashtavakra";
import { Button } from "@/components/ui/Button";
import { useProgress } from "@/lib/progress-store";
import { useHasMounted } from "@/lib/useHasMounted";
import { Grandpa } from "@/components/grandpa/Grandpa";
import type { GrandpaMood } from "@/lib/grandpa";

// Different happy faces for right answers; gentle, never-shaming ones for misses.
const RIGHT: GrandpaMood[] = ["thumbs-up", "yay", "starstruck", "cheer", "sparkle-wink", "lol"];
const NOT_YET: GrandpaMood[] = ["psst", "wink-point", "wondering"];

export function Quiz() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const recordQuiz = useProgress((s) => s.recordQuiz);
  const best = useProgress((s) => s.quizBest);
  const mounted = useHasMounted();
  const reduce = useReducedMotion();

  if (finished) {
    return (
      <div className="card mt-6 p-6 text-center">
        <Grandpa
          mood={score === QUIZ.length ? "party" : score >= QUIZ.length / 2 ? "proud" : "namaste-wink"}
          size={120}
          className="mx-auto"
        />
        <p className="mt-2 font-display text-2xl font-extrabold">
          You got {score} of {QUIZ.length}!
        </p>
        <p className="mt-1 text-muted">
          {score === QUIZ.length ? "Every single one — like a true rishi!" : "Every question you missed is a story waiting to be re-read."}
        </p>
        <Button
          className="mt-5"
          onClick={() => {
            setI(0);
            setPicked(null);
            setScore(0);
            setFinished(false);
          }}
        >
          Try again
        </Button>
      </div>
    );
  }

  const q = QUIZ[i];
  const answered = picked !== null;
  const correct = picked === q.answer;

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between text-sm font-bold text-muted">
        <span>
          Question {i + 1} of {QUIZ.length}
        </span>
        {mounted && best !== null && <span>Best: {best}/{QUIZ.length}</span>}
      </div>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-surface-2">
        <div className="h-full rounded-full bg-saffron transition-all" style={{ width: `${(i / QUIZ.length) * 100}%` }} />
      </div>

      <fieldset className="card mt-4 p-5 sm:p-6">
        <legend className="sr-only">Question {i + 1}</legend>
        <p className="font-display text-2xl font-bold leading-snug">{q.question}</p>
        <div className="mt-4 grid gap-2">
          {q.options.map((opt, k) => {
            const isAnswer = k === q.answer;
            const isPicked = k === picked;
            return (
              <motion.button
                key={opt}
                disabled={answered}
                onClick={() => {
                  setPicked(k);
                  if (k === q.answer) setScore(score + 1);
                }}
                animate={answered && isPicked && !isAnswer && !reduce ? { x: [0, -6, 6, 0] } : undefined}
                className={clsx(
                  "flex min-h-14 items-center gap-3 rounded-2xl border-2 px-4 text-left text-lg font-bold transition",
                  !answered && "border-border bg-surface-2 hover:border-saffron",
                  answered && isAnswer && "border-leaf bg-leaf-soft",
                  answered && isPicked && !isAnswer && "border-lotus bg-lotus-soft",
                  answered && !isPicked && !isAnswer && "border-border opacity-60"
                )}
              >
                <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface font-display">
                  {answered && isAnswer ? "✓" : String.fromCharCode(65 + k)}
                </span>
                {opt}
              </motion.button>
            );
          })}
        </div>

        <div aria-live="polite">
          {answered && (
            <motion.div initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={clsx("mt-4 flex items-start gap-3 rounded-2xl p-4", correct ? "bg-leaf-soft" : "bg-saffron-soft")}>
              <Grandpa mood={correct ? RIGHT[i % RIGHT.length] : NOT_YET[i % NOT_YET.length]} size={72} />
              <div>
              <p className="font-display text-lg font-extrabold">{correct ? "Yes! 🎉" : "Not quite — here’s the secret:"}</p>
              <p className="mt-1 text-lg">{q.why}</p>
              {!correct && q.link && (
                <Link href={q.link.href} className="mt-2 inline-flex min-h-11 items-center font-bold underline">
                  Revisit: {q.link.label}
                </Link>
              )}
              </div>
            </motion.div>
          )}
        </div>
      </fieldset>

      <div className="mt-4 flex justify-end">
        <Button
          disabled={!answered}
          onClick={() => {
            if (i === QUIZ.length - 1) {
              recordQuiz(score, QUIZ.length);
              setFinished(true);
            } else {
              setI(i + 1);
              setPicked(null);
            }
          }}
        >
          {i === QUIZ.length - 1 ? "See my score" : "Next question →"}
        </Button>
      </div>
    </div>
  );
}
