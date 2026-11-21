"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";
import { JOURNEY, isDone, nextStop, type JourneyStop } from "@/lib/journey";
import { useProgress } from "@/lib/progress-store";
import { useHasMounted } from "@/lib/useHasMounted";
import { ButtonLink } from "@/components/ui/Button";
import { STORIES } from "@/lib/content/ashtavakra";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { useLang } from "@/lib/useLang";
import { chapterTitle, storyTitle } from "@/lib/story-titles";
import type { Lang } from "@/lib/i18n";
import { T, useTx } from "@/components/ui/T";

/** A stop's title in the reader's language. */
function titleIn(stop: JourneyStop, lang: Lang) {
  return stop.kind === "story" ? storyTitle(stop.id, lang, { title: stop.title, subtitle: stop.tagline }).title : chapterTitle(stop.number, lang, stop.title);
}
const isTold = (stop: JourneyStop, lang: Lang) => lang !== "en" && titleIn(stop, lang) !== stop.title;

const ROW = 140;
const OFFSETS = [0, 70, 96, 70, 0, -70, -96, -70];

function Trail({ count }: { count: number }) {
  const pts = Array.from({ length: count }, (_, i) => [160 + OFFSETS[i % OFFSETS.length], i * ROW + 40] as const);
  const d = pts.map(([x, y], i) => (i === 0 ? `M${x} ${y}` : `Q${pts[i - 1][0]} ${y - ROW / 2} ${x} ${y}`)).join(" ");
  return (
    <svg aria-hidden className="pointer-events-none absolute left-1/2 top-0" style={{ transform: "translateX(-50%) scaleX(var(--trail-k))" }} width="320" height={count * ROW} viewBox={`0 0 320 ${count * ROW}`}>
      <path d={d} stroke="var(--border)" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d={d} stroke="var(--surface)" strokeWidth="4" strokeDasharray="2 14" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Stop({ stop, i, state }: { stop: JourneyStop; i: number; state: "done" | "current" | "upcoming" }) {
  const reduce = useReducedMotion();
  const lang = useLang();
  const title = titleIn(stop, lang);
  const big = stop.kind === "chapter" && stop.number === 18;
  const tx = useTx();
  const label = stop.kind === "story" ? tx(`Story ${stop.index + 1}`, `కథ ${stop.index + 1}`) : tx(`Chapter ${stop.number}`, `అధ్యాయం ${stop.number}`);
  return (
    <li className="relative flex justify-center" style={{ height: ROW }}>
      <div className="relative flex w-40 flex-col items-center" style={{ transform: `translateX(calc(${OFFSETS[i % OFFSETS.length]}px * var(--trail-k)))` }}>
        {state === "current" && (
          <div className="absolute -left-14 top-0 z-10" aria-hidden>
            <Grandpa mood="point-with-kid" size={60} decorative />
          </div>
        )}
        <Link
          href={stop.href}
          aria-label={`${label}: ${title}${state === "done" ? tx(" (finished)", " (పూర్తయింది)") : state === "current" ? tx(" (up next)", " (తర్వాత ఇదే)") : ""}`}
          className="group flex flex-col items-center rounded-3xl"
        >
          <motion.span
            whileHover={reduce ? undefined : { scale: 1.08, y: -3 }}
            whileTap={reduce ? undefined : { scale: 0.95 }}
            className={clsx(
              "relative flex items-center justify-center rounded-full border-4 font-display font-extrabold shadow-[0_5px_0_rgba(0,0,0,0.12)]",
              big ? "size-20 text-2xl" : "size-16 text-xl",
              state === "done" && "border-leaf bg-leaf-soft",
              state === "current" && "border-saffron bg-saffron-soft",
              state === "upcoming" && "border-border bg-surface text-muted"
            )}
          >
            {state === "current" && !reduce && (
              <motion.span
                aria-hidden
                className="absolute inset-0 rounded-full border-4 border-saffron"
                animate={{ scale: [1, 1.35], opacity: [0.7, 0] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              />
            )}
            {state === "done" ? <span aria-hidden>🪷</span> : stop.kind === "story" ? <span aria-hidden>📖</span> : stop.number}
          </motion.span>
          <span className="mt-1.5 line-clamp-2 rounded-xl bg-surface/90 px-2 text-center font-display text-sm font-bold leading-tight group-hover:underline">
            <span lang={isTold(stop, lang) ? lang : undefined}>{title}</span>
          </span>
          {big && <span className="text-xs font-bold text-muted">100 verses!</span>}
        </Link>
      </div>
    </li>
  );
}

export function Section({ stops, startIndex, states }: { stops: JourneyStop[]; startIndex: number; states: Map<string, "done" | "current" | "upcoming"> }) {
  return (
    // --trail-k narrows the path's curves on very small phones so nothing pokes off the screen.
    <div className="relative overflow-x-clip [--trail-k:0.55] min-[380px]:[--trail-k:0.85] sm:[--trail-k:1]">
      <Trail count={stops.length} />
      <ol className="relative">
        {stops.map((s, k) => (
          <Stop key={s.href} stop={s} i={startIndex + k} state={states.get(s.href) ?? "upcoming"} />
        ))}
      </ol>
    </div>
  );
}

export function JourneyMap() {
  const mounted = useHasMounted();
  const lang = useLang();
  const storiesDone = useProgress((s) => s.storiesDone);
  const chaptersDone = useProgress((s) => s.chaptersDone);
  const sd = mounted ? storiesDone : [];
  const cd = mounted ? chaptersDone : [];
  const next = nextStop(sd, cd);

  const states = new Map(
    JOURNEY.map((s) => [s.href, isDone(s, sd, cd) ? "done" : s.href === next?.href ? "current" : "upcoming"] as const)
  );
  const stories = JOURNEY.filter((s) => s.kind === "story");
  const chapters = JOURNEY.filter((s) => s.kind === "chapter");
  const groveDone = sd.length === STORIES.length;
  const bloomed = sd.length + cd.length;
  const tx = useTx();

  return (
    <div>
      <section className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <Grandpa
          mood={!mounted ? "binoculars" : !next ? "party" : bloomed === 0 ? "storytime-kids" : "cheer"}
          size={84}
          className="self-center"
        />
        <div className="flex-1">
          <p className="font-display text-lg font-bold">
            🪷 <T en={`${bloomed} of ${JOURNEY.length} lotuses bloomed`} te={`${JOURNEY.length}లో ${bloomed} తామరలు పూశాయి`} />
          </p>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-surface-2 sm:w-72" role="progressbar" aria-valuemin={0} aria-valuemax={JOURNEY.length} aria-valuenow={bloomed} aria-label={tx("Path progress", "దారిలో ఎంత దూరం వచ్చావు")}>
            <motion.div className="h-full rounded-full bg-lotus" initial={false} animate={{ width: `${(bloomed / JOURNEY.length) * 100}%` }} />
          </div>
          <p className="mt-2 text-sm text-muted">
            <T en={`Stories ${sd.length}/${stories.length} · Chapters ${cd.length}/${chapters.length}`} te={`కథలు ${sd.length}/${stories.length} · అధ్యాయాలు ${cd.length}/${chapters.length}`} />
          </p>
        </div>
        {next ? (
          <ButtonLink href={next.href}><span>
            {bloomed === 0 ? "Start the adventure" : "Continue"}: <span lang={isTold(next, lang) ? lang : undefined}>{titleIn(next, lang)}</span> →
          </span></ButtonLink>
        ) : (
          <p className="font-display text-lg font-bold">
            <T en="You walked the whole path! 🎉" te="దారి మొత్తం నడిచేశావు! 🎉" />
          </p>
        )}
      </section>

      <div className="mx-auto mt-10 mb-6 flex max-w-md items-center gap-3 rounded-3xl bg-surface/85 px-4 py-3 text-center backdrop-blur-sm">
        <Grandpa mood="storybook" size={72} decorative />
        <div className="flex-1">
        <h2 className="font-display text-2xl font-extrabold">
          🌳 <T en="The Story Grove" te="కథల తోట" />
        </h2>
        <p className="text-muted">
          <T en="Meet Ashtavakra and King Janaka through their adventures." te="అష్టావక్రుడినీ జనక మహారాజునీ వాళ్ళ సాహసాల్లో కలుసుకో." />
        </p>
        </div>
      </div>
      <Section stops={stories} startIndex={0} states={states} />

      <div className={clsx("card mx-auto my-6 max-w-sm p-4 text-center", groveDone && "border-leaf")}>
        <Grandpa mood={groveDone ? "ta-da" : "telescope"} size={88} className="mx-auto" />
        <p className="font-display text-xl font-extrabold">
          <T en="Gate to Gita Hill" te="గీతా కొండ ద్వారం" />
        </p>
        <p className="text-sm text-muted">
          {groveDone ? (
            <T en="The gate is open! Now hear what Ashtavakra taught the king." te="ద్వారం తెరుచుకుంది! ఇప్పుడు అష్టావక్రుడు రాజుకు ఏం నేర్పించాడో విను." />
          ) : (
            <T en="Walk the Story Grove first for the best climb — or peek ahead any time." te="ముందు కథల తోటలో నడిస్తే కొండ ఎక్కడం సులువు — కావాలంటే ఎప్పుడైనా ముందుకు తొంగి చూడొచ్చు." />
          )}
        </p>
      </div>

      <div className="mx-auto mt-6 mb-6 flex max-w-md items-center gap-3 rounded-3xl bg-surface/85 px-4 py-3 text-center backdrop-blur-sm">
        <Grandpa mood="hiker" size={72} decorative />
        <div className="flex-1">
          <h2 className="font-display text-2xl font-extrabold">
            ⛰️ <T en="Gita Hill" te="గీతా కొండ" />
          </h2>
          <p className="text-muted">
            <T en="The 20 chapters of the Ashtavakra Gita — 298 verses." te="అష్టావక్ర గీతలోని 20 అధ్యాయాలు — 298 శ్లోకాలు." />
          </p>
        </div>
      </div>
      <Section stops={chapters} startIndex={stories.length} states={states} />
    </div>
  );
}
