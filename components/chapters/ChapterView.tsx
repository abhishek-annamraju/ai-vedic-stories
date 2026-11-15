"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";
import type { Chapter } from "@/lib/content/types";
import { CHAPTERS } from "@/lib/content/ashtavakra";
import { RICHARDS_URL } from "@/lib/content/ashtavakra/chapters";
import { Character } from "@/components/characters/Character";
import { AnalogyVisual } from "@/components/visuals/AnalogyVisual";
import { ThinkingLamp } from "@/components/ui/ThinkingLamp";
import { Button, ButtonLink, Pill } from "@/components/ui/Button";
import { Inline, RichText } from "@/components/ui/RichText";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { Narrator } from "@/components/grandpa/Narrator";
import { OverviewDeck, overviewCards } from "./OverviewDeck";
import type { GrandpaMood } from "@/lib/grandpa";
import { AskGrandpaButton } from "@/components/chat/AskGrandpaButton";
import { useProgress } from "@/lib/progress-store";
import { useHasMounted } from "@/lib/useHasMounted";
import type { JourneyStop } from "@/lib/journey";

/** Wrap in quotes unless the line is already a quotation. */
const quoted = (t: string) => (/^["“]/.test(t) ? t : `“${t}”`);

const STEPS = [
  { key: "context", label: "Where are we?", icon: "🌳" },
  { key: "learn", label: "Learn", icon: "📜" },
  { key: "see", label: "See it", icon: "👀" },
  { key: "think", label: "Think", icon: "🪔" },
  { key: "try", label: "Try it", icon: "🧘" },
] as const;

function VerseCards({ chapter }: { chapter: Chapter }) {
  const [i, setI] = useState(0);
  const [sanskrit, setSanskrit] = useState(false);
  const reduce = useReducedMotion();
  const verses = chapter.keyVerses;
  const v = verses[i];
  return (
    <section aria-labelledby="key-verses">
      <div className="flex items-baseline justify-between gap-2">
        <h2 id="key-verses" className="flex items-center gap-2 font-display text-2xl font-extrabold">
          <Grandpa mood="magnifier" size={52} decorative /> Key verses
        </h2>
        <span className="text-sm font-bold text-muted">
          {i + 1} of {verses.length}
        </span>
      </div>
      {/* verse picker */}
      <div className="mt-2 flex flex-wrap gap-1.5" role="tablist" aria-label="Choose a verse">
        {verses.map((kv, k) => (
          <button
            key={kv.ref}
            role="tab"
            aria-selected={k === i}
            onClick={() => {
              setI(k);
              setSanskrit(false);
            }}
            className={clsx(
              "min-h-11 min-w-11 rounded-full border-2 px-3 text-sm font-extrabold",
              k === i ? "border-saffron bg-saffron-soft" : "border-border bg-surface-2 text-muted"
            )}
          >
            {kv.ref}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.blockquote
          key={v.ref}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -10 }}
          className="mt-3 rounded-3xl border-2 border-[#e9c27a] bg-[#fff3d4] p-5 text-[#4a2f1b] shadow-inner"
        >
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#8a6a4f]">
            Verse {v.ref} · {v.speaker} {v.speaker !== chapter.speaker && "asks"}
          </p>
          <p className="mt-2 font-display text-xl font-bold leading-snug sm:text-2xl">{v.paraphrase}</p>
          <p className="mt-1 text-xs text-[#8a6a4f]">In plain English (our paraphrase)</p>
          {v.richards && (
            <div className="mt-3 border-t border-[#e9c27a] pt-3">
              <p className="italic">“{v.richards}”</p>
              <p className="mt-1 text-xs text-[#8a6a4f]">John Richards’ translation (public domain)</p>
            </div>
          )}
          {sanskrit && v.sanskritIAST && (
            <p lang="sa-Latn" className="mt-3 border-t border-[#e9c27a] pt-3 italic leading-relaxed">
              {v.sanskritIAST}
            </p>
          )}
        </motion.blockquote>
      </AnimatePresence>

      <div className="mt-3 flex flex-wrap gap-2">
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
            Next verse →
          </Button>
        )}
      </div>
      <p className="mt-3 text-xs text-muted">Verse numbers can differ slightly between editions.</p>
      {chapter.verseCount > verses.length && (
        <p className="mt-1 text-sm">
          These are {verses.length} of the {chapter.verseCount} verses.{" "}
          <a href={RICHARDS_URL} target="_blank" rel="noreferrer" className="font-bold underline">
            Read the full chapter (Richards)
          </a>
        </p>
      )}
    </section>
  );
}

export function ChapterView({ chapter, next }: { chapter: Chapter; next: JourneyStop | null }) {
  const [step, setStep] = useState(0);
  const [thought, setThought] = useState(false);
  const [committed, setCommitted] = useState(false);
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
  const [idea, setIdea] = useState(0);
  const ideas = overviewCards(chapter.overview);
  const railMood: GrandpaMood =
    step === 0 ? "explain" : step === 1 ? ideas[idea]?.mood ?? "teaching" : step === 2 ? "painter" : step === 3 ? (thought ? "idea" : "wondering") : mounted && done ? "proud" : "meditating";

  return (
    <article className="mx-auto max-w-[90rem] px-4 py-6 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)_19rem] lg:gap-8 xl:grid-cols-[18rem_minmax(0,1fr)_22rem]">
      <aside className="hidden lg:block">
        <div className="sticky top-24 flex flex-col items-center gap-3">
          <Narrator mood={railMood} size={240} />
          <p className="rounded-2xl rounded-tl-sm border-2 border-border bg-surface px-4 py-3 text-center font-display text-lg font-bold leading-snug">
            <Inline text={quoted(chapter.inOneLine)} />
          </p>
        </div>
      </aside>
      <div className="min-w-0">
      <Link href="/ashtavakra" className="inline-flex min-h-11 items-center font-bold text-muted hover:text-foreground">
        ← Back to my path
      </Link>
      <header className="mt-2">
        <p className="font-bold text-muted">
          Chapter {chapter.number}
          {chapter.altTitles[0] && ` · ${chapter.altTitles[0].replace(/\s*\(.*\)$/, "")}`}
        </p>
        <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
          {chapter.title} {mounted && done && <span aria-label="finished">🪷</span>}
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
              <div className="flex flex-wrap items-center gap-2">
                <Pill tone={chapter.speaker === "Janaka" ? "river" : "saffron"}>🗣️ {chapter.speaker} speaks</Pill>
                <Pill tone="leaf">{chapter.verseCount} verses</Pill>
                {chapter.editionsDiffer && <Pill tone="lotus">📚 Editions differ</Pill>}
              </div>
              <div className="mt-4 flex items-end justify-center gap-2 rounded-3xl bg-leaf-soft p-3">
                <Character id={listenerId} size={88} decorative />
                <div className="relative">
                  <span aria-hidden className="absolute -top-3 right-1 rounded-full border-2 border-border bg-surface px-2">💬</span>
                  <Character id={speakerId} size={104} decorative />
                </div>
              </div>
              <p className="mt-4 rounded-2xl bg-saffron-soft p-4 font-display text-xl font-bold leading-snug">
                <span className="sr-only">In one line: </span><Inline text={quoted(chapter.inOneLine)} />
              </p>
              <h2 className="mt-5 flex items-center gap-2 font-display text-xl font-extrabold">
                <Grandpa mood="geography" size={52} decorative /> Where we are in the story
              </h2>
              <p className="mt-1 text-lg leading-relaxed">
                <Inline text={chapter.whereWeAre} />
              </p>
              {chapter.speakerNote && (
                <p className="mt-3 rounded-2xl bg-surface-2 p-3 text-sm text-muted">
                  <Inline text={chapter.speakerNote} />
                </p>
              )}
            </section>
          )}

          {step === 1 && (
            <section className="card space-y-6 p-5 sm:p-6">
              <div>
                <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold">
                  <Grandpa mood="reading" size={60} decorative /> The big idea
                </h2>
                <div className="mt-3">
                  <OverviewDeck overview={chapter.overview} index={idea} onIndex={(i) => setIdea(Math.max(0, Math.min(ideas.length - 1, i)))} />
                </div>
              </div>
              <VerseCards chapter={chapter} />
              {chapter.commentatorNotes.length > 0 && (
                <details className="rounded-2xl bg-surface-2 p-4">
                  <summary className="flex min-h-11 cursor-pointer items-center gap-2 font-bold">
                    <Grandpa mood="notes" size={44} decorative /> What teachers say
                  </summary>
                  <RichText blocks={chapter.commentatorNotes} size="base" className="mt-2" />
                </details>
              )}
            </section>
          )}

          {step === 2 && (
            <section className="card p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <Grandpa mood="painter" size={64} decorative />
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-muted">A picture to play with</p>
                  <h2 className="font-display text-2xl font-extrabold">{chapter.analogy.title}</h2>
                </div>
              </div>
              <p className="mb-4 mt-2 text-lg leading-relaxed">
                <Inline text={chapter.analogy.text} />
              </p>
              <AnalogyVisual spec={chapter.analogy.visual} />
            </section>
          )}

          {step === 3 && (
            <ThinkingLamp
              question={chapter.reflection.question}
              reveal={chapter.reflection.reveal}
              revealMood="teaching"
              onRevealed={() => setThought(true)}
            />
          )}

          {step === 4 && (
            <section className="card p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <Grandpa mood="meditating" size={72} decorative />
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-muted">Try it today</p>
                  <h2 className="font-display text-2xl font-extrabold">{chapter.practice.title}</h2>
                </div>
              </div>
              <p className="mt-3 text-lg leading-relaxed">
                <Inline text={chapter.practice.text} />
              </p>
              <div className="mt-6 flex flex-col items-center gap-3 text-center">
                {mounted && done ? (
                  <>
                    <Grandpa mood="proud" size={96} />
                    <p className="font-display text-xl font-bold">🪷 Chapter {chapter.number} is a lotus on your path.</p>
                    {next ? <ButtonLink href={next.href}>Next: {next.title} →</ButtonLink> : <ButtonLink href="/ashtavakra">See my whole path →</ButtonLink>}
                  </>
                ) : (
                  <>
                    <label className={clsx("flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 text-left text-lg", committed ? "border-leaf bg-leaf-soft" : "border-border bg-surface-2")}>
                      <input type="checkbox" className="size-6 accent-[var(--leaf)]" checked={committed} onChange={() => setCommitted(!committed)} />
                      <span>I tried this, or I’ll try it today.</span>
                    </label>
                    <Button variant="leaf" disabled={!committed} onClick={() => completeChapter(chapter.number, chapter.title, CHAPTERS.length)}>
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
      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-24 space-y-4">
          <div className="card p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-muted">This chapter</p>
            <div className="mt-2 flex items-end justify-center gap-1 rounded-2xl bg-leaf-soft p-2">
              <Character id={listenerId} size={70} decorative />
              <Character id={speakerId} size={84} decorative />
            </div>
            <ul className="mt-3 space-y-1 text-sm font-bold">
              <li>🗣️ {chapter.speaker} speaks{chapter.editionsDiffer && " (editions differ)"}</li>
              <li>📜 {chapter.verseCount} verses · {chapter.keyVerses.length} key verses here</li>
              {chapter.altTitles.length > 0 && <li className="text-muted">Also called: {chapter.altTitles.join(" · ")}</li>}
            </ul>
          </div>
          <nav aria-label="Lesson path" className="card p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-muted">Your lesson path</p>
            <ol className="mt-2 space-y-1">
              {STEPS.map((s, i) => (
                <li key={s.key}>
                  <button
                    onClick={() => (i <= step || done ? go(i) : undefined)}
                    disabled={!(i <= step || done)}
                    aria-current={i === step ? "step" : undefined}
                    className={clsx("flex min-h-11 w-full items-center gap-2 rounded-xl px-2 text-left font-bold disabled:opacity-50", i === step ? "bg-saffron-soft" : "hover:bg-surface-2")}
                  >
                    <span aria-hidden>{i < step ? "✅" : s.icon}</span> {s.label}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
          <div className="card flex flex-col items-center gap-2 p-4 text-center">
            <p className="text-sm font-bold text-muted">Stuck on something?</p>
            <AskGrandpaButton />
          </div>
        </div>
      </aside>
    </article>
  );
}
