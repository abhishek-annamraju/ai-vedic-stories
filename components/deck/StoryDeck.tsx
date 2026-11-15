"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { clsx } from "clsx";
import type { Card, Deck, Imagined } from "@/lib/deck";
import type { GrandpaMood } from "@/lib/grandpa";
import { Narrator } from "@/components/grandpa/Narrator";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { SceneArt } from "@/components/scene/SceneArt";
import { Character } from "@/components/characters/Character";
import { Inline, RichText } from "@/components/ui/RichText";
import { ButtonLink } from "@/components/ui/Button";
import { Riddle, Ladder, Lights } from "@/components/stories/Interactive";
import { AnalogyVisual } from "@/components/visuals/AnalogyVisual";
import { useReadAloud } from "@/lib/useReadAloud";

/* ---------------- decoration ---------------- */

function Flourish() {
  return (
    <svg aria-hidden viewBox="0 0 220 20" className="mx-auto my-3 h-5 w-56 text-[#d9a441]">
      <path d="M10 10 H88 M132 10 H210" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="10" cy="10" r="2.5" fill="currentColor" />
      <circle cx="210" cy="10" r="2.5" fill="currentColor" />
      <path d="M110 2 C104 8 104 12 110 18 C116 12 116 8 110 2Z" fill="currentColor" />
      <path d="M110 10 C100 4 94 6 92 10 C94 14 100 16 110 10Z M110 10 C120 4 126 6 128 10 C126 14 120 16 110 10Z" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

/** A faint village and trees along the bottom of the parchment, like the mockup. */
function VillageSilhouette() {
  return (
    <svg aria-hidden viewBox="0 0 600 90" preserveAspectRatio="none" className="pointer-events-none absolute bottom-4 left-6 h-20 w-[calc(100%-3rem)] text-[#d9b06a] opacity-25">
      <path d="M0 90 V70 Q60 55 120 68 T240 64 T360 70 T480 62 T600 70 V90Z" fill="currentColor" />
      <circle cx="70" cy="48" r="20" fill="currentColor" />
      <rect x="66" y="55" width="8" height="20" fill="currentColor" />
      <circle cx="520" cy="44" r="24" fill="currentColor" />
      <circle cx="548" cy="54" r="16" fill="currentColor" />
      <rect x="516" y="58" width="8" height="18" fill="currentColor" />
      <path d="M380 70 V52 L410 32 L440 52 V70Z" fill="currentColor" />
      <path d="M370 54 L410 24 L450 54" stroke="currentColor" strokeWidth="6" fill="none" />
      <circle cx="300" cy="30" r="12" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

function Sparkles() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.5rem]">
      {["✨", "🌸", "⭐", "✨", "🪷", "🌼"].map((e, i) => (
        <motion.span
          key={i}
          className="absolute text-xl"
          style={{ left: `${8 + i * 16}%`, top: `${12 + ((i * 41) % 55)}%` }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0.6], y: [0, -26] }}
          transition={{ duration: 2, delay: 0.2 + i * 0.13 }}
        >
          {e}
        </motion.span>
      ))}
    </div>
  );
}

/** What Grandpa is imagining, in a thought bubble. */
function ThoughtBubble({ imagine, className, tail = true }: { imagine: Imagined; className?: string; tail?: boolean }) {
  const reduce = useReducedMotion();
  const key = `${imagine.scene}-${imagine.cast.join("-")}`;
  return (
    <div className={clsx("relative", className)}>
      <div className="relative overflow-hidden rounded-[2.75rem] border-4 border-white bg-white shadow-[0_12px_30px_-12px_rgba(0,0,0,0.35)]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={key}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <SceneArt scene={imagine.scene} cast={imagine.cast} speaker={imagine.speaker} className="h-full min-h-full rounded-none border-0" />
          </motion.div>
        </AnimatePresence>
      </div>
      {tail && (
        <>
          <span aria-hidden className="absolute -bottom-5 left-10 size-6 rounded-full border-4 border-white bg-white shadow" />
          <span aria-hidden className="absolute -bottom-10 left-5 size-3.5 rounded-full border-2 border-white bg-white shadow" />
        </>
      )}
    </div>
  );
}

/* ---------------- the card faces ---------------- */

function PartLabel({ deck, card }: { deck: Deck; card: Card }) {
  return (
    <div className="flex items-center justify-center gap-2 text-[#b98a3e]" aria-hidden>
      <span className="h-px w-8 bg-current sm:w-14" />
      <span className="rounded-full bg-[#fdebc8] px-3 py-0.5 font-display text-sm font-extrabold text-[#7a4e1c]">
        Part {card.part + 1} of {deck.parts.length}
      </span>
      <span className="h-px w-8 bg-current sm:w-14" />
    </div>
  );
}

function CardFace({ deck, card, firstOfPart, revealed, onReveal, completed, next }: {
  deck: Deck;
  card: Card;
  firstOfPart: boolean;
  revealed: boolean;
  onReveal: () => void;
  completed: boolean;
  next?: { href: string; title: string };
}) {
  const b = card.body;
  const title = <h2 className="text-center font-story-title text-2xl font-bold leading-tight sm:text-[2rem]">{deck.parts[card.part]}</h2>;
  const prose = "font-story text-lg leading-relaxed sm:text-[1.35rem] lg:text-[1.45rem]";

  switch (b.type) {
    case "cover":
      return (
        <div className="relative py-4 text-center">
          <Sparkles />
          <p className="font-display text-base font-extrabold uppercase tracking-widest text-[#b98a3e]">Grandpa opens his story bag…</p>
          <h1 className="mt-3 font-story-title text-4xl font-bold leading-tight sm:text-5xl">{b.title}</h1>
          <Flourish />
          <p className="font-story text-xl italic sm:text-2xl">
            <Inline text={b.subtitle} />
          </p>
          {b.note && <p className="mt-4 inline-block rounded-full bg-[#fdebc8] px-4 py-1 text-sm font-bold text-[#7a4e1c]">{b.note}</p>}
        </div>
      );
    case "beat":
      if (b.kind === "dialogue")
        return (
          <div>
            {title}
            <Flourish />
            <div className="relative mx-auto max-w-2xl rounded-[2rem] rounded-bl-md border-2 border-[#9fd0ef] bg-[#eaf6fd] px-6 py-5">
              <span aria-hidden className="absolute -left-2 -top-6 font-story-title text-7xl leading-none text-[#4fb3d9]">“</span>
              <RichText blocks={b.blocks} className={clsx(prose, "font-semibold")} />
            </div>
          </div>
        );
      if (b.kind === "callout")
        return (
          <div className="text-center">
            {title}
            <Flourish />
            <p className="rounded-3xl bg-[#fdebc8] px-6 py-6 font-display text-2xl font-extrabold">
              <Inline text={b.blocks[0].slice(2)} />
            </p>
          </div>
        );
      return (
        <div>
          {title}
          <Flourish />
          <RichText
            blocks={b.blocks}
            className={clsx(
              prose,
              firstOfPart &&
                "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-story-title first-letter:text-7xl first-letter:font-bold first-letter:leading-[0.8] first-letter:text-[#d9772b]"
            )}
          />
        </div>
      );
    case "game":
      return (
        <div>
          {title}
          <Flourish />
          {b.page.kind === "riddle" && <Riddle page={b.page} />}
          {b.page.kind === "ladder" && <Ladder page={b.page} />}
          {b.page.kind === "lights" && <Lights page={b.page} />}
        </div>
      );
    case "verse":
      return (
        <div className="text-center">
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-[#b98a3e]">
            Verse {b.ref} · {b.who} says
          </p>
          <Flourish />
          <p className="mx-auto max-w-2xl font-story text-2xl leading-relaxed sm:text-[1.7rem]">{b.paraphrase}</p>
          {b.richards && <p className="mx-auto mt-4 max-w-xl font-story text-base italic text-[#7a5a3a]">“{b.richards}” — John Richards</p>}
          {b.iast && (
            <p lang="sa-Latn" className="mx-auto mt-3 max-w-xl font-story text-sm italic text-[#8a6a4f]">
              {b.iast}
            </p>
          )}
        </div>
      );
    case "picture":
      return (
        <div>
          <h2 className="text-center font-story-title text-2xl font-bold sm:text-3xl">{b.title}</h2>
          <Flourish />
          <p className={clsx(prose, "mb-5 text-center")}>
            <Inline text={b.text} />
          </p>
          <AnalogyVisual spec={b.visual} />
        </div>
      );
    case "question":
      return (
        <div className="text-center">
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-[#b98a3e]">Grandpa asks you</p>
          <Flourish />
          <p className="mx-auto max-w-2xl font-story text-2xl font-semibold leading-snug sm:text-[1.8rem]">
            <Inline text={b.question} />
          </p>
          {!revealed ? (
            <button onClick={onReveal} className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#f59e2c] px-6 font-display text-lg font-extrabold text-[#3a2210] shadow-[0_4px_0_#c97a14]">
              🤔 Hmm… tell me, Grandpa!
            </button>
          ) : (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              aria-live="polite"
              className="mx-auto mt-6 max-w-2xl rounded-3xl bg-[#e6f5df] p-5 text-left font-story text-lg leading-relaxed sm:text-xl"
            >
              <Inline text={b.reveal} />
            </motion.p>
          )}
        </div>
      );
    case "moral":
      return (
        <div>
          <h2 className="text-center font-story-title text-3xl font-bold">{b.title}</h2>
          <Flourish />
          <ol className="mx-auto max-w-2xl space-y-3">
            {b.items.map((t, i) => (
              <motion.li key={t} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.12 }} className="flex gap-3 font-story text-lg sm:text-xl">
                <span aria-hidden className="text-2xl">🪷</span>
                <span>
                  <Inline text={t} />
                </span>
              </motion.li>
            ))}
          </ol>
        </div>
      );
    case "try":
      return (
        <div className="text-center">
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-[#b98a3e]">Try this today</p>
          <h2 className="mt-1 font-story-title text-3xl font-bold">{b.title}</h2>
          <Flourish />
          <p className={clsx(prose, "mx-auto max-w-2xl")}>
            <Inline text={b.text} />
          </p>
        </div>
      );
    case "end":
      return (
        <div className="relative py-4 text-center">
          <Sparkles />
          <p className="font-story-title text-6xl font-bold text-[#d9772b]">The End</p>
          <Flourish />
          <motion.p initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.3 }} className="text-6xl" aria-hidden>
            🪷
          </motion.p>
          <p className="mt-2 font-story text-xl">{completed ? "A lotus has bloomed on your path!" : "A lotus blooms on your path!"}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {next && (
              <span className="inline-flex items-center gap-2">
                <Grandpa mood="kid-surprise" size={56} decorative />
                <ButtonLink href={next.href}>Up next: {next.title} →</ButtonLink>
              </span>
            )}
            <ButtonLink href="/ashtavakra" variant="soft">
              All stories
            </ButtonLink>
          </div>
        </div>
      );
  }
}

/* ---------------- the deck ---------------- */

export function StoryDeck({
  deck,
  next,
  completed,
  onComplete,
}: {
  deck: Deck;
  next?: { href: string; title: string };
  completed: boolean;
  onComplete: () => void;
}) {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [revealed, setRevealed] = useState<number[]>([]);
  const reduce = useReducedMotion();
  const reader = useReadAloud();
  const card = deck.cards[index];
  const last = deck.cards.length - 1;

  const go = useCallback((to: number) => {
    if (to < 0 || to > last) return;
    setState(([cur]) => [to, to > cur ? 1 : -1]);
  }, [last]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, [role=dialog]")) return;
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  // Reaching "The End" is finishing the story.
  useEffect(() => {
    if (card.body.type === "end" && !completed) onComplete();
  }, [card, completed, onComplete]);

  const { speak } = reader;
  useEffect(() => speak(card.speak), [card, speak]);

  // Keep the card's top in view on small screens.
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const top = stageRef.current?.getBoundingClientRect().top;
    if (top !== undefined && top < 72) window.scrollBy({ top: top - 96, behavior: reduce ? "auto" : "smooth" });
  }, [index, reduce]);

  const isRevealed = revealed.includes(index);
  const mood: GrandpaMood = card.body.type === "question" && isRevealed ? deck.answerMood : card.mood;
  const firstOfPart = index === 0 || deck.cards[index - 1].part !== card.part || deck.cards[index - 1].body.type === "cover";
  const interactive = card.body.type === "game" || card.body.type === "picture";

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70 || info.velocity.x < -500) go(index + 1);
    else if (info.offset.x > 70 || info.velocity.x > 500) go(index - 1);
  };

  // A gentle page-turn: the card swings in from the side.
  const variants = {
    enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * 140, rotateY: d * -28, rotate: d * 2, scale: 0.94 }),
    center: { opacity: 1, x: 0, rotateY: 0, rotate: 0, scale: 1 },
    exit: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * -140, rotateY: d * 28, rotate: d * -2, scale: 0.94 }),
  };

  // Dots: one per part; the current one stretches and fills as Grandpa tells it.
  const partCards = deck.cards.filter((c) => c.part === card.part && c.body.type !== "cover");
  const partProgress = partCards.length ? (partCards.indexOf(card) + 1) / partCards.length : 0;

  const arrow = (side: "left" | "right"): ReactNode => {
    const disabled = side === "left" ? index === 0 : index === last;
    return (
      <button
        onClick={() => go(side === "left" ? index - 1 : index + 1)}
        disabled={disabled}
        aria-label={side === "left" ? "Previous card" : "Next card"}
        className={clsx(
          "absolute top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white text-2xl font-black shadow-lg transition hover:scale-110 disabled:opacity-0 sm:size-14",
          side === "left" ? "-left-4 bg-[#fdf4e3] text-[#7a4e1c] sm:-left-7" : "-right-4 bg-[#f59e2c] text-white sm:-right-7"
        )}
      >
        {side === "left" ? "‹" : "›"}
      </button>
    );
  };

  return (
    <section aria-label={deck.title} className="mx-auto max-w-[96rem] overflow-x-clip px-4 pb-6 pt-3 sm:px-8">
      <Link href="/ashtavakra" className="inline-flex min-h-11 items-center rounded-full bg-surface/85 px-3 font-bold text-muted backdrop-blur-sm hover:text-foreground">
        ← All stories
      </Link>

      <div className="mt-2 grid items-center gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-10">
        {/* Grandpa under the tree, imagining the story, with the children listening */}
        <div className="relative hidden h-[34rem] lg:block" aria-hidden>
          <ThoughtBubble imagine={card.imagine} className="absolute right-0 top-0 h-52 w-[22rem] xl:w-[26rem]" />
          <div className="absolute bottom-6 left-0 right-0 h-16 rounded-[50%] bg-[repeating-linear-gradient(90deg,#e9a36b_0_14px,#f3c48d_14px_28px,#d9774f_28px_34px)] opacity-80" />
          <div className="absolute bottom-10 left-2">
            <Narrator mood={mood} size={300} />
          </div>
          <div className="absolute bottom-8 right-6 flex items-end gap-1">
            <Character id="student" size={92} decorative />
            <Character id="listener-girl" size={92} decorative />
          </div>
        </div>

        {/* The story card */}
        <div className="min-w-0">
          {/* phones: what Grandpa is imagining, then Grandpa peeking over the card */}
          <ThoughtBubble imagine={card.imagine} tail={false} className="mx-auto h-36 max-w-md sm:h-44 lg:hidden" />

          <div ref={stageRef} className="relative mt-12 lg:mt-0" style={{ perspective: 1600 }}>
            <div aria-hidden className="absolute inset-x-4 -bottom-3 top-4 rotate-[1.2deg] rounded-[2.5rem] bg-[#f3dcae]/80" />
            <div className="absolute -top-12 left-3 z-10 lg:hidden" aria-hidden>
              <Narrator mood={mood} size={84} />
            </div>
            {arrow("left")}
            {arrow("right")}
            <AnimatePresence custom={dir} mode="popLayout" initial={false}>
              <motion.article
                key={index}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                drag={!interactive && !reduce ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.45}
                onDragEnd={onDragEnd}
                aria-live="polite"
                aria-roledescription="story card"
                className={clsx(
                  "parchment relative flex min-h-[24rem] touch-pan-y flex-col justify-center overflow-hidden px-6 pb-24 pt-10 sm:px-14 lg:min-h-[30rem]",
                  !interactive && "cursor-grab active:cursor-grabbing"
                )}
              >
                {card.body.type !== "cover" && card.body.type !== "end" && (
                  <div className="mb-3">
                    <PartLabel deck={deck} card={card} />
                  </div>
                )}
                <CardFace
                  deck={deck}
                  card={card}
                  firstOfPart={firstOfPart}
                  revealed={isRevealed}
                  onReveal={() => setRevealed([...revealed, index])}
                  completed={completed}
                  next={next}
                />
                <VillageSilhouette />
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Read to me · dots · Next */}
          <div className="mt-8 flex items-center justify-between gap-3">
            {reader.supported ? (
              <button
                onClick={() => reader.setOn(!reader.on)}
                aria-pressed={reader.on}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#ecc98a] bg-[#fffaf0] py-1 pl-1 pr-4 font-display font-extrabold text-[#4a2f1b] shadow-sm"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-[#f59e2c] text-lg text-white">{reader.on ? "🔊" : "▶"}</span>
                <span className="hidden sm:inline">{reader.on ? "Reading aloud" : "Read to me"}</span>
              </button>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-2 rounded-full bg-[#fffaf0] px-3 py-2 shadow-sm" role="group" aria-label="Parts of the story">
              {deck.parts.map((p, i) => {
                const here = i === card.part;
                return (
                  <button
                    key={p}
                    onClick={() => go(deck.cards.findIndex((c) => c.part === i && c.body.type !== "cover"))}
                    aria-label={`Part ${i + 1}: ${p}`}
                    aria-current={here}
                    className={clsx("relative h-3.5 overflow-hidden rounded-full transition-all duration-300", here ? "w-10 bg-[#f3dcae]" : i < card.part ? "w-3.5 bg-[#f59e2c]" : "w-3.5 bg-[#e6d8bf]")}
                  >
                    {here && <span className="absolute inset-y-0 left-0 rounded-full bg-[#f59e2c] transition-all duration-300" style={{ width: `${Math.max(0.25, partProgress) * 100}%` }} />}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => go(index + 1)}
              disabled={index === last}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#f59e2c] px-6 font-display text-lg font-extrabold text-[#3a2210] shadow-[0_4px_0_#c97a14] transition active:translate-y-[2px] disabled:opacity-40"
            >
              {card.body.type === "cover" ? "Begin" : "Next"} →
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            Card {index + 1} of {deck.cards.length}
          </p>
        </div>
      </div>
    </section>
  );
}
