"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";
import type { Chapter } from "@/lib/content/types";
import { CHAPTERS } from "@/lib/content/ashtavakra";
import { Character } from "@/components/characters/Character";
import { AnalogyVisual } from "@/components/visuals/AnalogyVisual";
import { ThinkingLamp } from "@/components/ui/ThinkingLamp";
import { Button, ButtonLink, Pill } from "@/components/ui/Button";
import { useProgress } from "@/lib/progress-store";
import { useHasMounted } from "@/lib/useHasMounted";
import type { JourneyStop } from "@/lib/journey";

const STEPS = [
  { key: "context", label: "Where are we?", icon: "🌳" },
  { key: "learn", label: "Learn", icon: "📜" },
  { key: "see", label: "See it", icon: "👀" },
  { key: "think", label: "Think", icon: "🪔" },
  { key: "try", label: "Try it", icon: "🧘" },
] as const;

function SpeakerBadge({ chapter }: { chapter: Chapter }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Pill tone={chapter.speaker === "Janaka" ? "river" : "saffron"}>🗣️ {chapter.speaker} speaks</Pill>
      <Pill tone="leaf">{chapter.verseCount} verses</Pill>
      {chapter.editionsDiffer && <Pill tone="lotus">📚 Editions differ</Pill>}
    </div>
  );
}

function VerseCards({ chapter }: { chapter: Chapter }) {
  const [i, setI] = useState(0);
  const [sanskrit, setSanskrit] = useState(false);
  const reduce = useReducedMotion();
  const verses = chapter.keyVerses;
  if (verses.length === 0) {
    return (
      <p className="rounded-2xl bg-surface-2 p-4 text-muted">
        Key verses for this chapter are coming with the full content. For now, read the big idea above and try the picture next!
      </p>
    );
  }
  const v = verses[i];
  return (
    <div>
      <AnimatePresence mode="wait">
        <motion.blockquote
          key={v.ref}
          initial={reduce ? false : { opacity: 0, rotateY: -20 }}
          animate={{ opacity: 1, rotateY: 0 }}
          exit={reduce ? undefined : { opacity: 0, rotateY: 20 }}
          className="relative rounded-3xl border-2 border-[#e9c27a] bg-[#fff3d4] p-5 text-[#4a2f1b] shadow-inner"
        >
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#8a6a4f]">
            Verse {v.ref} · {v.speaker}
          </p>
          <p className="mt-2 font-display text-2xl font-bold leading-snug">“{v.translation}”</p>
          {sanskrit && v.sanskritIAST && (
            <p lang="sa-Latn" className="mt-3 border-t border-[#e9c27a] pt-3 italic leading-relaxed">
              {v.sanskritIAST}
            </p>
          )}
          <footer className="mt-3 text-xs text-[#8a6a4f]">Translation: John Richards (public domain)</footer>
        </motion.blockquote>
      </AnimatePresence>
      <p className="mt-4 flex gap-2 text-lg">
        <span aria-hidden>💡</span>
        <span>
          <strong>In other words:</strong> {v.gloss}
        </span>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {v.sanskritIAST && (
          <Button variant="soft" aria-pressed={sanskrit} onClick={() => setSanskrit(!sanskrit)}>
            {sanskrit ? "Hide Sanskrit" : "ॐ Show Sanskrit"}
          </Button>
        )}
        {verses.length > 1 && (
          <Button
            variant="soft"
            onClick={() => {
              setI((i + 1) % verses.length);
              setSanskrit(false);
            }}
          >
            Next verse ({((i + 1) % verses.length) + 1} of {verses.length}) →
          </Button>
        )}
      </div>
    </div>
  );
}

export function ChapterView({ chapter, next }: { chapter: Chapter; next: JourneyStop | null }) {
  const [step, setStep] = useState(0);
  const [thought, setThought] = useState(false);
  const [tried, setTried] = useState<number[]>([]);
  const reduce = useReducedMotion();
  const mounted = useHasMounted();
  const done = useProgress((s) => s.chaptersDone.includes(chapter.number));
  const completeChapter = useProgress((s) => s.completeChapter);
  const speakerId = chapter.speaker === "Janaka" ? "janaka" : "ashtavakra";
  const listenerId = chapter.speaker === "Janaka" ? "ashtavakra" : "janaka";

  const go = (n: number) => {
    setStep(n);
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  const canNext = step !== 3 || thought;

  return (
    <article className="mx-auto max-w-3xl px-4 py-6">
      <Link href="/ashtavakra" className="inline-flex min-h-11 items-center font-bold text-muted hover:text-foreground">
        ← Back to my path
      </Link>
      <header className="mt-2">
        <p className="font-bold text-muted">
          Chapter {chapter.number} · {chapter.title}
        </p>
        <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
          {chapter.kidTitle} {mounted && done && <span aria-label="finished">🪷</span>}
        </h1>
      </header>

      {/* Stepper */}
      <ol className="mt-4 grid grid-cols-5 gap-1.5" aria-label="Lesson steps">
        {STEPS.map((s, i) => (
          <li key={s.key}>
            <button
              onClick={() => (i <= step || done ? go(i) : undefined)}
              aria-current={i === step ? "step" : undefined}
              disabled={!(i <= step || done)}
              className={clsx(
                "flex min-h-14 w-full flex-col items-center justify-center rounded-2xl border-2 text-[11px] font-bold sm:text-sm",
                i === step ? "border-saffron bg-saffron-soft" : i < step ? "border-leaf bg-leaf-soft" : "border-border bg-surface text-muted"
              )}
            >
              <span aria-hidden className="text-xl">{i < step ? "✅" : s.icon}</span>
              {s.label}
            </button>
          </li>
        ))}
      </ol>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -14 }}
          transition={{ duration: 0.22 }}
          className="mt-5"
        >
          {step === 0 && (
            <section className="card p-5 sm:p-6">
              <SpeakerBadge chapter={chapter} />
              <div className="mt-4 flex items-end justify-center gap-2 rounded-3xl bg-leaf-soft p-3">
                <Character id={listenerId} size={88} decorative />
                <div className="relative">
                  <span aria-hidden className="absolute -top-3 right-1 rounded-full border-2 border-border bg-surface px-2">💬</span>
                  <Character id={speakerId} size={104} decorative />
                </div>
              </div>
              <p className="mt-4 text-lg leading-relaxed">{chapter.context}</p>
              {chapter.speakerNote && <p className="mt-3 rounded-2xl bg-surface-2 p-3 text-sm text-muted">{chapter.speakerNote}</p>}
            </section>
          )}

          {step === 1 && (
            <section className="card space-y-5 p-5 sm:p-6">
              <div>
                <h2 className="font-display text-2xl font-extrabold">The big idea</h2>
                <p className="mt-2 text-lg leading-relaxed">{chapter.overview}</p>
              </div>
              <VerseCards chapter={chapter} />
              {chapter.commentatorNotes && chapter.commentatorNotes.length > 0 && (
                <details className="rounded-2xl bg-surface-2 p-4">
                  <summary className="min-h-11 cursor-pointer font-bold">📚 Going deeper (for grown-ups)</summary>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                    {chapter.commentatorNotes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </details>
              )}
            </section>
          )}

          {step === 2 && (
            <section className="card p-5 sm:p-6">
              <h2 className="font-display text-2xl font-extrabold">{chapter.analogy.title}</h2>
              <p className="mt-2 mb-4 text-lg leading-relaxed">{chapter.analogy.text}</p>
              <AnalogyVisual spec={chapter.analogy.visual} />
            </section>
          )}

          {step === 3 && (
            <ThinkingLamp
              question={chapter.reflection.question}
              reveal={chapter.reflection.reveal}
              guide={chapter.speaker === "Janaka" ? "janaka" : "ashtavakra"}
              onRevealed={() => setThought(true)}
            />
          )}

          {step === 4 && (
            <section className="card p-5 sm:p-6">
              <p className="text-sm font-bold uppercase tracking-wider text-muted">Try it today</p>
              <h2 className="font-display text-2xl font-extrabold">🧘 {chapter.practice.title}</h2>
              <ol className="mt-4 space-y-2">
                {chapter.practice.steps.map((s, i) => {
                  const checked = tried.includes(i);
                  return (
                    <li key={s}>
                      <label className={clsx("flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 text-lg", checked ? "border-leaf bg-leaf-soft" : "border-border bg-surface-2")}>
                        <input
                          type="checkbox"
                          className="size-6 accent-[var(--leaf)]"
                          checked={checked}
                          onChange={() => setTried(checked ? tried.filter((t) => t !== i) : [...tried, i])}
                        />
                        <span>{s}</span>
                      </label>
                    </li>
                  );
                })}
              </ol>
              <div className="mt-6 flex flex-col items-center gap-3 text-center">
                {mounted && done ? (
                  <>
                    <p className="font-display text-xl font-bold">🪷 Chapter {chapter.number} is a lotus on your path.</p>
                    {next ? <ButtonLink href={next.href}>Next: {next.title} →</ButtonLink> : <ButtonLink href="/ashtavakra">See my whole path →</ButtonLink>}
                  </>
                ) : (
                  <>
                    <p className="text-muted">
                      {tried.length === chapter.practice.steps.length ? "Well done! You tried every step." : "Tick each step as you try it."}
                    </p>
                    <Button variant="leaf" disabled={tried.length === 0} onClick={() => completeChapter(chapter.number, chapter.kidTitle, CHAPTERS.length)}>
                      🪷 I learned this chapter
                    </Button>
                  </>
                )}
              </div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      <nav aria-label="Lesson steps" className="mt-6 flex items-center justify-between gap-3">
        <Button variant="soft" onClick={() => go(step - 1)} disabled={step === 0}>
          ← Back
        </Button>
        {step < STEPS.length - 1 && (
          <Button onClick={() => go(step + 1)} disabled={!canNext}>
            {canNext ? `${STEPS[step + 1].label} →` : "Light the lamp first"}
          </Button>
        )}
      </nav>
    </article>
  );
}
