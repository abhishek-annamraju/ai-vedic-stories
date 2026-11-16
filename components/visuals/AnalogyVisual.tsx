"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";
import type { VisualSpec } from "@/lib/content/types";
import { Button } from "@/components/ui/Button";
import { Grandpa } from "@/components/grandpa/Grandpa";
import type { GrandpaMood } from "@/lib/grandpa";
import { T, useTx } from "@/components/ui/T";
import { useLang } from "@/lib/useLang";
import { useHasMounted } from "@/lib/useHasMounted";

/* Every picture is a small experiment: the child changes something, and one sentence underneath says
   what to notice right now. The thing the chapter points at (screen, gold, sky, ocean…) never changes.
   Every word is in the reader's language except the buttons, which stay English. */

function Frame({ children, notice, controls, grandpa }: { children: ReactNode; notice: string; controls?: ReactNode; grandpa: GrandpaMood }) {
  const lang = useLang();
  const mounted = useHasMounted();
  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl border-2 border-border bg-river-soft">{children}</div>
      {controls && <div className="mt-4 flex flex-wrap items-center gap-3">{controls}</div>}
      <div className="mt-3 flex items-center gap-2 rounded-2xl bg-saffron-soft px-2 py-2">
        <Grandpa mood={grandpa} size={60} />
        <p aria-live="polite" lang={lang === "te" ? "te" : undefined} data-lang-pending={mounted ? undefined : ""} className="font-display text-lg font-bold">
          {notice}
        </p>
      </div>
    </div>
  );
}

function Slider({ label, value, onChange, left, right }: { label: ReactNode; value: number; onChange: (v: number) => void; left: string; right: string }) {
  return (
    <label className="block w-full">
      <span className="font-display font-bold">{label}</span>
      <span className="mt-1 flex items-center gap-3">
        <span aria-hidden className="text-2xl">{left}</span>
        <input type="range" min={0} max={100} value={value} onChange={(e) => onChange(Number(e.target.value))} className="h-11 w-full accent-[var(--saffron)]" />
        <span aria-hidden className="text-2xl">{right}</span>
      </span>
    </label>
  );
}

function wavePath(amp: number, bottom = 240) {
  let d = "M0 120";
  for (let x = 0; x <= 400; x += 10) d += ` L${x} ${(120 - amp * Math.sin((x / 400) * Math.PI * 4)).toFixed(1)}`;
  return `${d} L400 ${bottom} L0 ${bottom} Z`;
}

/* ---------- Ch 1 · The cinema screen ---------- */
const FILM = [
  { emoji: "🔥", label: "A fire!", te: "మంటలు!" },
  { emoji: "🌊", label: "A flood!", te: "వరద!" },
  { emoji: "💞", label: "A love story", te: "ఒక ప్రేమ కథ" },
  { emoji: "⚔️", label: "A war", te: "ఒక యుద్ధం" },
];
function Screen() {
  const [i, setI] = useState(-1);
  const [shown, setShown] = useState(0);
  const reduce = useReducedMotion();
  const tx = useTx();
  const film = i >= 0 ? FILM[i] : null;
  return (
    <Frame
      grandpa={!film ? "camera" : "laugh"}
      notice={
        !film
          ? tx("The screen is blank. Play the film and watch the screen carefully.", "తెర ఖాళీగా ఉంది. సినిమా వేసి తెరను జాగ్రత్తగా చూడు.")
          : tx(
              `${film.label} The screen: not burned, not wet, not in love, not hurt. ${shown} scene${shown > 1 ? "s" : ""}, screen unchanged.`,
              `${film.te} తెర మాత్రం: కాలలేదు, తడవలేదు, ప్రేమలో పడలేదు, దెబ్బ తగలలేదు. ${shown > 1 ? `${shown} సీన్లు అయ్యాయి` : "ఒక్క సీను అయింది"}, తెర అలాగే ఉంది.`
            )
      }
      controls={
        <>
          <Button
            onClick={() => {
              setI((i + 1) % FILM.length);
              setShown(shown + 1);
            }}
          >
            🎬 {film ? "Next scene" : "Play the film"}
          </Button>
          {film && (
            <Button variant="soft" onClick={() => setI(-1)}>
              ⏹ The film ends
            </Button>
          )}
        </>
      }
    >
      <div className="flex flex-col items-center gap-3 bg-[#2b2140] p-4">
        <div className="relative flex h-40 w-full max-w-sm items-center justify-center rounded-lg border-4 border-[#e9dcc9] bg-white">
          <AnimatePresence mode="wait">
            {film && (
              <motion.div key={i} initial={reduce ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? undefined : { opacity: 0 }} className="text-center">
                <div aria-hidden className="text-6xl">{film.emoji}</div>
                <div className="font-bold text-[#4a2f1b]">
                  <T en={film.label} te={film.te} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <span className="rounded-full bg-leaf-soft px-3 py-1 text-sm font-bold">
          <T en="You are the screen ✓ still the same" te="నువ్వే ఆ తెర ✓ అలాగే ఉన్నావు" />
        </span>
      </div>
    </Frame>
  );
}

/* ---------- Ch 2, 15 · Gold and jewellery ---------- */
const SHAPES = {
  Bangle: <circle cx="200" cy="110" r="60" fill="none" stroke="#e9b832" strokeWidth="18" />,
  Ring: (
    <g>
      <circle cx="200" cy="120" r="40" fill="none" stroke="#e9b832" strokeWidth="10" />
      <path d="M190 72 l10 -14 l10 14 l-10 10z" fill="#ef7aa1" />
    </g>
  ),
  Necklace: (
    <g>
      <path d="M120 50 Q200 190 280 50" fill="none" stroke="#e9b832" strokeWidth="8" />
      <circle cx="200" cy="140" r="16" fill="#e9b832" />
    </g>
  ),
  "Melt it all": <ellipse cx="200" cy="150" rx="70" ry="22" fill="#e9b832" />,
} as const;
const SHAPE_TE: Record<keyof typeof SHAPES, string> = { Bangle: "గాజు", Ring: "ఉంగరం", Necklace: "గొలుసు", "Melt it all": "కరిగిన ముద్ద" };
function Gold() {
  const [shape, setShape] = useState<keyof typeof SHAPES>("Bangle");
  const reduce = useReducedMotion();
  const tx = useTx();
  return (
    <Frame
      grandpa={shape === "Melt it all" ? "starstruck" : "ok"}
      notice={
        shape === "Melt it all"
          ? tx("Melted down: only gold. It was gold all along.", "కరిగిస్తే: బంగారం మాత్రమే మిగిలింది. మొదటి నుంచీ అది బంగారమే.")
          : tx(`Shape: ${shape}. Made of: still gold!`, `ఆకారం: ${SHAPE_TE[shape]}. దేనితో చేసింది: ఇంకా బంగారమే!`)
      }
      controls={(Object.keys(SHAPES) as (keyof typeof SHAPES)[]).map((s) => (
        <Button key={s} variant={s === shape ? "primary" : "soft"} aria-pressed={s === shape} onClick={() => setShape(s)}>
          {s}
        </Button>
      ))}
    >
      <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label={tx(`Gold shaped as: ${shape}`, `${SHAPE_TE[shape]} ఆకారంలో బంగారం`)}>
        <rect width="400" height="220" fill="#fff6e0" />
        <AnimatePresence mode="wait">
          <motion.g key={shape} initial={reduce ? false : { scale: 0.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={reduce ? undefined : { scale: 0.2, opacity: 0 }} style={{ transformOrigin: "200px 110px" }}>
            {SHAPES[shape]}
          </motion.g>
        </AnimatePresence>
        <rect x="150" y="186" width="100" height="26" rx="13" fill="#e9b832" />
        <text x="200" y="204" textAnchor="middle" fontSize="13" fontWeight="800" fill="#5a3a10">{tx("GOLD ✓", "బంగారం ✓")}</text>
      </svg>
    </Frame>
  );
}

/* ---------- Ch 4 · Sky and smoke / Ch 6 · Space in a room ---------- */
function Space({ mode }: { mode: "room" | "smoke" }) {
  const [down, setDown] = useState(false);
  const [puffs, setPuffs] = useState<number[]>([]);
  const reduce = useReducedMotion();
  const tx = useTx();
  if (mode === "room") {
    return (
      <Frame
        grandpa={down ? "shrug" : "wondering"}
        notice={
          down
            ? tx("The walls are gone. Was the space damaged? Not at all — it’s exactly where it was.", "గోడలు పోయాయి. ఖాళీ చోటు ఏమైనా పాడైందా? అస్సలు లేదు — అది ఎక్కడ ఉండేదో అక్కడే ఉంది.")
            : tx("The walls don’t make new space. They just go around space that was already there.", "గోడలు కొత్త చోటును తయారు చేయవు. ముందే ఉన్న ఖాళీ చోటు చుట్టూ నిలబడతాయి, అంతే.")
        }
        controls={
          <Button onClick={() => setDown(!down)} variant={down ? "soft" : "primary"}>
            {down ? "🧱 Build the room again" : "🔨 Knock down the walls"}
          </Button>
        }
      >
        <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label={down ? tx("Open space where the room was", "గది ఉన్న చోట ఇప్పుడు ఖాళీ చోటు") : tx("A room standing in open space", "ఖాళీ చోటులో నిలబడిన ఒక గది")}>
          <rect width="400" height="220" fill="#cdeeff" />
          <rect x="140" y="80" width="120" height="100" fill="#fff" opacity="0.45" />
          <text x="200" y="135" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2b6f8f">{tx("space", "ఖాళీ చోటు")}</text>
          <text x="60" y="40" fontSize="13" fontWeight="700" fill="#2b6f8f">{tx("space", "ఖాళీ చోటు")}</text>
          <text x="320" y="200" fontSize="13" fontWeight="700" fill="#2b6f8f">{tx("space", "ఖాళీ చోటు")}</text>
          {!down ? (
            <g fill="none" stroke="#c07a3f" strokeWidth="8" strokeLinejoin="round">
              <path d="M140 180 V80 L200 40 L260 80 V180" />
              <line x1="130" y1="180" x2="270" y2="180" />
            </g>
          ) : (
            [0, 1, 2, 3, 4].map((i) => (
              <motion.rect key={i} width="22" height="10" fill="#c07a3f" initial={reduce ? false : { x: 190, y: 100, rotate: 0 }} animate={{ x: 120 + i * 36, y: 200, rotate: i * 40 }} transition={{ duration: 0.6 }} />
            ))
          )}
        </svg>
      </Frame>
    );
  }
  return (
    <Frame
      grandpa={puffs.length ? "hug-world" : "wondering"}
     
      notice={
        puffs.length === 0
          ? tx("Puff some smoke into the sky. Will the sky get dirty?", "ఆకాశంలోకి కొంచెం పొగ ఊదు. ఆకాశం మురికి అవుతుందా?")
          : tx(
              `${puffs.length} puff${puffs.length > 1 ? "s" : ""} of smoke… and the sky is still perfectly clear!`,
              `${puffs.length > 1 ? `${puffs.length} సార్లు` : "ఒక్కసారి"} పొగ ఊదావు… అయినా ఆకాశం ఇంకా పూర్తిగా శుభ్రంగా ఉంది!`
            )
      }
      controls={<Button onClick={() => setPuffs([...puffs, Date.now()].slice(-8))}>💨 Puff smoke</Button>}
    >
      <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label={tx("Clear sky with smoke drifting through", "పొగ తేలిపోతున్న శుభ్రమైన ఆకాశం")}>
        <rect width="400" height="220" fill="#cdeeff" />
        <AnimatePresence>
          {puffs.map((p, i) => (
            <motion.circle key={p} cx={80 + ((i * 53) % 240)} r="22" fill="#9aa3ad" initial={{ cy: 210, opacity: 0.8 }} animate={{ cy: -30, opacity: 0 }} transition={{ duration: reduce ? 0.4 : 3.5, ease: "easeOut" }} />
          ))}
        </AnimatePresence>
        <rect x="270" y="14" width="120" height="28" rx="14" fill="#fff" />
        <text x="330" y="33" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2f8a4d">{tx("Sky: still clear", "ఆకాశం: శుభ్రమే")}</text>
      </svg>
    </Frame>
  );
}

/* ---------- Ch 7 · The deep sea ---------- */
function Boat() {
  const [wind, setWind] = useState(20);
  const amp = (wind / 100) * 26;
  const tilt = (wind / 100) * 22;
  const reduce = useReducedMotion();
  const tx = useTx();
  return (
    <Frame
      grandpa={wind < 40 ? "serene" : "brave"}
      notice={
        wind < 40
          ? tx("A gentle breeze. The boat drifts. Deep down, the water is still.", "చల్లని చిరుగాలి. పడవ మెల్లగా తేలుతోంది. లోతుల్లో నీళ్లు కదలకుండా ఉన్నాయి.")
          : tx(
              "A storm! Waves crash and the boat rocks — and a hundred feet down, the water is perfectly still.",
              "తుఫాను! అలలు ఎగసి పడుతున్నాయి, పడవ ఊగుతోంది — కానీ వంద అడుగుల లోతులో నీళ్లు అస్సలు కదలకుండా ఉన్నాయి."
            )
      }
      controls={<Slider label={<T en="Storm on the surface" te="నీళ్ల పైన తుఫాను" />} value={wind} onChange={setWind} left="🍃" right="🌪️" />}
    >
      <svg viewBox="0 0 400 240" className="block w-full" role="img" aria-label={tx(`A boat rocking ${Math.round(tilt)} degrees above a calm deep sea`, `ప్రశాంతమైన లోతైన సముద్రం పైన ${Math.round(tilt)} డిగ్రీలు ఊగుతున్న పడవ`)}>
        <rect width="400" height="240" fill="#d9f1fa" />
        <path d={wavePath(amp * 0.5)} fill="#4fb3d9" transform="translate(0 -10)" />
        <rect x="0" y="170" width="400" height="70" fill="#1f6f99" />
        <text x="200" y="215" textAnchor="middle" fontSize="14" fontWeight="800" fill="#d9f1fa">{tx("Deep sea: still 😌", "లోతైన సముద్రం: ప్రశాంతం 😌")}</text>
        <motion.g style={{ transformOrigin: "200px 110px" }} animate={reduce ? { rotate: tilt / 2 } : { rotate: [-tilt, tilt, -tilt] }} transition={reduce ? { duration: 0 } : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}>
          <path d="M150 100 L250 100 L232 126 L168 126 Z" fill="#9a6a43" />
          <line x1="200" y1="100" x2="200" y2="40" stroke="#5a3a24" strokeWidth="4" />
          <path d="M202 44 L240 90 L202 90 Z" fill="#fff" />
        </motion.g>
      </svg>
    </Frame>
  );
}

/* ---------- Ch 3, 10 · tap things to let them go ---------- */
function LetGo({ labels, icon, prompt, centerBefore, centerAfter, settled, te }: Extract<VisualSpec, { kind: "let-go" }>) {
  const [gone, setGone] = useState<string[]>([]);
  const left = labels.filter((l) => !gone.includes(l));
  const done = left.length === 0;
  const reduce = useReducedMotion();
  const tx = useTx();
  return (
    <Frame
      grandpa={done ? "content-glow" : "worried"}
      notice={done ? tx(settled, te?.settled ?? settled) : tx(`${prompt} ${left.length} left.`, `${te?.prompt ?? prompt} ఇంకా ${left.length} ఉన్నాయి.`)}
      controls={gone.length > 0 ? <Button variant="soft" onClick={() => setGone([])}>↺ Start again</Button> : null}
    >
      <div className="relative h-60 sm:h-64">
        <div aria-hidden className={clsx("absolute left-1/2 top-1/2 flex size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ffd45a] text-5xl transition-shadow", done && "shadow-[0_0_60px_20px_#ffe48a]")}>
          {done ? centerAfter : centerBefore}
        </div>
        <AnimatePresence>
          {left.map((label) => {
            const i = labels.indexOf(label);
            const pos = ["left-[3%] top-[6%]", "right-[3%] top-[12%]", "left-[6%] bottom-[8%]", "right-[5%] bottom-[5%]"][i % 4];
            return (
              <motion.button
                key={label}
                onClick={() => setGone([...gone, label])}
                className={clsx("absolute flex min-h-12 max-w-[46%] items-center justify-center gap-1 rounded-full border-2 border-white bg-white/95 px-3 py-1 font-display text-sm font-bold text-[#4a5568] shadow-md sm:text-base", pos)}
                initial={false}
                exit={reduce ? { opacity: 0 } : { x: i % 2 ? 300 : -300, opacity: 0 }}
                transition={{ duration: 0.8 }}
                aria-label={tx(`${label}. Tap to let it go.`, `${label} — ${te?.labels?.[i] ?? label}. వదిలేయడానికి నొక్కు.`)}
              >
                <span aria-hidden>{icon}</span> {label}
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
    </Frame>
  );
}

/* ---------- Ch 5 · Sugar in warm milk ---------- */
function Sugar() {
  const [cubes, setCubes] = useState<number[]>([]);
  const [stirs, setStirs] = useState(0);
  const reduce = useReducedMotion();
  const MELT = reduce ? 0.2 : 4;
  const tx = useTx();
  return (
    <Frame
      grandpa={cubes.length === 0 ? "wondering" : stirs > 0 ? "chuckle" : "delighted"}
      notice={
        cubes.length === 0
          ? tx("Drop a sugar cube into the warm milk. You don’t need to push it.", "గోరువెచ్చని పాలలో ఒక పంచదార ముక్క వెయ్యి. దాన్ని నొక్కాల్సిన పని లేదు.")
          : stirs > 0
            ? tx("Stirring hard didn’t make it melt any faster. Just let it rest.", "గట్టిగా కలిపినా అది ఇంకా తొందరగా కరగలేదు. అలా వదిలేయ్, చాలు.")
            : tx("Watch… it melts on its own. No effort needed. That’s “dissolve”.", "చూడు… అది దానంతట అదే కరిగిపోతోంది. ఏ కష్టమూ అక్కర్లేదు. దాన్నే “కరగడం” అంటారు.")
      }
      controls={
        <>
          <Button onClick={() => setCubes([...cubes, Date.now()].slice(-4))}>🧊 Drop a sugar cube</Button>
          {cubes.length > 0 && <Button variant="soft" onClick={() => setStirs(stirs + 1)}>🥄 Stir really hard</Button>}
        </>
      }
    >
      <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label={tx("A cup of warm milk with sugar melting", "పంచదార కరుగుతున్న గోరువెచ్చని పాల కప్పు")}>
        <rect width="400" height="220" fill="#fff6e0" />
        <path d="M120 60 L280 60 L265 200 L135 200 Z" fill="#fffdf7" stroke="#c9a46a" strokeWidth="5" />
        <path d="M125 90 L275 90 L265 196 L135 196 Z" fill="#fff3dc" />
        <path d="M280 90 Q330 100 300 150" fill="none" stroke="#c9a46a" strokeWidth="6" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${170 + i * 30} 50 q8 -14 0 -26`} stroke="#d9c6a6" strokeWidth="3" fill="none" className="anim-bob" style={{ animationDelay: `${i * 0.4}s` }} />
        ))}
        {cubes.map((c, i) => (
          <motion.rect key={c} x={160 + i * 22} width="20" height="20" rx="3" fill="#ffffff" stroke="#e0d6c4" strokeWidth="2" initial={{ y: 20, opacity: 1, scale: 1 }} animate={{ y: 140, opacity: 0, scale: 0.2 }} transition={{ duration: MELT, ease: "easeIn" }} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
        ))}
      </svg>
    </Frame>
  );
}

/* ---------- Ch 8 · The monkey and the jar ---------- */
function Monkey() {
  const [open, setOpen] = useState(false);
  const [tugs, setTugs] = useState(0);
  const reduce = useReducedMotion();
  const tx = useTx();
  return (
    <Frame
      grandpa={open ? "chuckle" : tugs > 0 ? "grumpy" : "puzzled"}
      notice={
        open
          ? tx("The hand slides out. Nothing was holding the monkey — only its own grip.", "చెయ్యి సర్రున బయటికి వచ్చేసింది. కోతిని ఏదీ పట్టుకోలేదు — దాని పట్టే దాన్ని ఆపింది.")
          : tugs > 0
            ? tx(
                `Pulled ${tugs} time${tugs > 1 ? "s" : ""}… still stuck! The fist is too big for the jar’s neck.`,
                `${tugs > 1 ? `${tugs} సార్లు` : "ఒక్కసారి"} లాగావు… ఇంకా ఇరుక్కునే ఉంది! పిడికిలి జాడీ మూతి కంటే పెద్దగా ఉంది.`
              )
            : tx("The monkey grabbed the nuts and now its fist is stuck. What will free it?", "కోతి గింజలను గుప్పిట పట్టింది, ఇప్పుడు దాని పిడికిలి ఇరుక్కుపోయింది. దాన్ని ఏది విడిపిస్తుంది?")
      }
      controls={
        open ? (
          <Button variant="soft" onClick={() => { setOpen(false); setTugs(0); }}>↺ Grab the nuts again</Button>
        ) : (
          <>
            <Button variant="soft" onClick={() => setTugs(tugs + 1)}>💪 Pull harder</Button>
            <Button onClick={() => setOpen(true)}>🖐️ Open the hand</Button>
          </>
        )
      }
    >
      <div className="relative flex h-56 items-end justify-center gap-2 bg-[#e8f6dc] p-4">
        <motion.div aria-hidden className="text-7xl" animate={tugs && !open && !reduce ? { x: [0, -8, 0] } : { x: 0 }} key={tugs}>
          {open ? "🐒" : "🙈"}
        </motion.div>
        <div className="relative">
          <svg viewBox="0 0 100 140" width="100" height="140" aria-hidden>
            <path d="M35 10 h30 v20 q30 10 30 50 v40 q0 15 -15 15 h-60 q-15 0 -15 -15 v-40 q0 -40 30 -50z" fill="#d9eef7" stroke="#7bb5c9" strokeWidth="4" />
            {[30, 50, 70].map((x) => <ellipse key={x} cx={x} cy="115" rx="9" ry="6" fill="#a8743f" />)}
          </svg>
          <span aria-hidden className={clsx("absolute left-1/2 -translate-x-1/2 text-3xl transition-all", open ? "-top-10" : "top-8")}>
            {open ? "🖐️" : "✊"}
          </span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Ch 9 · The to-do list that never ends ---------- */
const CHORES = [
  { en: "Homework", te: "హోంవర్క్" },
  { en: "Tidy room", te: "గది సర్దడం" },
  { en: "Practise music", te: "సంగీతం సాధన" },
  { en: "Feed the cat", te: "పిల్లికి అన్నం పెట్టడం" },
  { en: "Pack bag", te: "బ్యాగు సర్దడం" },
  { en: "Water plants", te: "మొక్కలకు నీళ్లు పోయడం" },
  { en: "Write to Grandma", te: "అమ్మమ్మకు ఉత్తరం రాయడం" },
  { en: "Fold clothes", te: "బట్టలు మడతపెట్టడం" },
  { en: "Clean shoes", te: "బూట్లు తుడవడం" },
  { en: "Read a chapter", te: "పుస్తకంలో ఒక భాగం చదవడం" },
  { en: "Sweep the porch", te: "వరండా ఊడ్చడం" },
  { en: "Help with dinner", te: "రాత్రి వంటలో సాయం చేయడం" },
];
function Todo() {
  const tx = useTx();
  const [items, setItems] = useState(CHORES.slice(0, 3).map((t, i) => ({ t, id: i })));
  const [doneCount, setDone] = useState(0);
  const [next, setNext] = useState(3);
  const tick = (id: number) => {
    const fresh = [CHORES[next % CHORES.length], CHORES[(next + 1) % CHORES.length]].map((t, k) => ({ t, id: next + k + 100 * (doneCount + 1) }));
    setItems([...items.filter((x) => x.id !== id), ...(doneCount % 2 === 0 ? fresh : fresh.slice(0, 1))]);
    setNext(next + 2);
    setDone(doneCount + 1);
  };
  return (
    <Frame
      grandpa={doneCount === 0 ? "writing" : doneCount > 3 ? "overwhelmed" : "phew"} notice={doneCount === 0 ? tx("Tick things off the list. When will it be finished?", "లిస్టులో పనులకు టిక్ పెట్టు. ఇది ఎప్పుడు అయిపోతుంది?") : tx(`You finished ${doneCount}… and the list has ${items.length} things on it! It never ends. Find peace while doing.`, `నువ్వు ${doneCount} పనులు చేశావు… అయినా లిస్టులో ఇంకా ${items.length} పనులు ఉన్నాయి! ఇది ఎప్పటికీ అయిపోదు. పని చేస్తూనే ప్రశాంతంగా ఉండు.`)}>
      <div className="bg-surface p-4">
        <p className="font-display text-lg font-extrabold">
          <T en="📝 To do" te="📝 చేయాల్సిన పనులు" />
        </p>
        <ul className="mt-2 space-y-1.5">
          <AnimatePresence initial={false}>
            {items.slice(0, 6).map((x) => (
              <motion.li key={x.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <button onClick={() => tick(x.id)} className="flex min-h-11 w-full items-center gap-3 rounded-xl border-2 border-border bg-surface-2 px-3 text-left font-bold">
                  <span aria-hidden className="size-5 rounded border-2 border-muted" /> <T en={x.t.en} te={x.t.te} />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {items.length > 6 && (
          <p className="mt-2 text-sm font-bold text-muted">
            <T en={`…and ${items.length - 6} more`} te={`…ఇంకా ${items.length - 6} ఉన్నాయి`} />
          </p>
        )}
        {doneCount > 0 && (
          <p className="mt-3 rounded-xl bg-leaf-soft p-2 text-center font-bold">
            <T en="And I am at peace now, before finishing any of this. 😌" te="ఇందులో ఏదీ పూర్తి కాకముందే, నేను ఇప్పుడే ప్రశాంతంగా ఉన్నాను. 😌" />
          </p>
        )}
      </div>
    </Frame>
  );
}

/* ---------- Ch 11 · Weather ---------- */
const SKIES = [
  { k: "Sunny", emoji: "☀️", bg: "#cdeeff" },
  { k: "Rain", emoji: "🌧️", bg: "#b8c7d6" },
  { k: "Storm", emoji: "⛈️", bg: "#8d9bb0" },
] as const;
function Weather() {
  const [sky, setSky] = useState(0);
  const [complain, setComplain] = useState(false);
  const s = SKIES[sky];
  const tx = useTx();
  return (
    <Frame
      grandpa={complain ? "sad-tear" : sky === 0 ? "wink-point" : "approve"}
      notice={
        complain
          ? tx("“Why me? It shouldn’t rain!” — the rain didn’t stop. Only the misery got added.", "“నాకే ఎందుకు? వాన పడకూడదు!” — వాన ఆగలేదు. ఇంకో బాధ మాత్రం తోడైంది.")
          : sky === 0
            ? tx("Change the weather. Then try complaining about it.", "వాతావరణం మార్చు. తర్వాత దాని గురించి గొణిగి చూడు.")
            : tx("The weather happens. You can carry an umbrella — and stay at peace.", "వాతావరణం దాని పని అది చేస్తుంది. నువ్వు గొడుగు పట్టుకోవచ్చు — ప్రశాంతంగా ఉండొచ్చు.")
      }
      controls={
        <>
          {SKIES.map((x, i) => (
            <Button key={x.k} variant={i === sky ? "primary" : "soft"} aria-pressed={i === sky} onClick={() => setSky(i)}>
              {x.emoji} {x.k}
            </Button>
          ))}
          <Button variant={complain ? "primary" : "soft"} aria-pressed={complain} onClick={() => setComplain(!complain)}>
            😤 Complain about it
          </Button>
        </>
      }
    >
      <div className="relative flex h-52 items-end justify-center gap-6 p-4 transition-colors" style={{ background: s.bg }}>
        <span aria-hidden className="absolute right-6 top-4 text-6xl">{s.emoji}</span>
        <div className="flex flex-col items-center">
          <Grandpa mood={complain ? "grumpy" : sky > 0 ? "umbrella" : "laugh"} size={120} />
          <span className="rounded-full bg-surface px-3 py-1 text-sm font-bold">{complain ? <T en="😣 + 😣 misery" te="😣 + 😣 బాధ" /> : <T en="😌 at peace" te="😌 ప్రశాంతంగా" />}</span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Ch 12 · Muddy water settling ---------- */
function Mud() {
  const [mud, setMud] = useState(0.85);
  const tx = useTx();
  useEffect(() => {
    if (mud <= 0.02) return;
    const t = setTimeout(() => setMud((m) => Math.max(0, m - 0.05)), 250);
    return () => clearTimeout(t);
  }, [mud]);
  return (
    <Frame
      grandpa={mud > 0.6 ? "puzzled" : mud > 0.05 ? "wondering" : "serene"}
      notice={
        mud > 0.6
          ? tx("Cloudy! Now… stop stirring, and just watch.", "బురదగా ఉంది! ఇప్పుడు… కలపడం ఆపు, ఊరికే చూడు.")
          : mud > 0.05
            ? tx("The mud is sinking by itself. You don’t have to do anything.", "బురద దానంతట అదే కిందికి దిగుతోంది. నువ్వు ఏమీ చేయక్కర్లేదు.")
            : tx("Clear. It settled all on its own.", "తేటగా అయింది. బురదంతా దానంతట అదే అడుగుకు చేరింది.")
      }
      controls={<Button variant="soft" onClick={() => setMud(Math.min(1, mud + 0.4))}>🥄 Stir harder</Button>}
    >
      <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label={tx(`A glass of water, ${Math.round(mud * 100)}% cloudy`, `ఒక గ్లాసు నీళ్లు, ${Math.round(mud * 100)}% బురదగా`)}>
        <rect width="400" height="220" fill="#fff6e0" />
        <path d="M140 30 L260 30 L248 200 L152 200 Z" fill="#d9f1fa" stroke="#9fc4d4" strokeWidth="4" />
        <path d="M143 50 L257 50 L248 198 L152 198 Z" fill="#8a6a43" opacity={mud * 0.85} />
        <path d="M152 198 L248 198 L249 190 L151 190Z" fill="#8a6a43" opacity={0.9 - mud * 0.6} />
      </svg>
    </Frame>
  );
}

/* ---------- Ch 13 · A child at play ---------- */
function Happily({ actions, te }: Extract<VisualSpec, { kind: "happily" }>) {
  const [i, setI] = useState<number | null>(null);
  const a = i === null ? null : actions[i];
  const aTe = i === null || !a ? "" : (te?.options?.[i] ?? a.label);
  const tx = useTx();
  return (
    <Frame
      grandpa={a ? "silly" : "attention"}
      notice={
        a
          ? tx(`${a.label} — happily. No “Am I doing enough?” Just this.`, `${aTe} — సంతోషంగా. “నేను సరిపడా చేస్తున్నానా?” అనే బెంగ లేదు. ఇదొక్కటే.`)
          : tx("Pick what the child does next. Watch what stays the same.", "చిన్నారి తర్వాత ఏం చేయాలో ఎంచుకో. ఏది మారకుండా ఉందో చూడు.")
      }
      controls={actions.map((x, k) => (
        <Button key={x.label} variant={k === i ? "primary" : "soft"} aria-pressed={k === i} onClick={() => setI(k)}>
          {x.label}
        </Button>
      ))}
    >
      <div className="flex h-52 flex-col items-center justify-end bg-[#e8f6dc] p-4">
        <AnimatePresence mode="wait">
          <motion.div key={a?.label ?? "start"} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}>
            <Grandpa mood={a ? a.mood : "delighted"} size={130} />
          </motion.div>
        </AnimatePresence>
        <span className="rounded-full bg-surface px-3 py-1 text-sm font-bold">{a ? <T en={`${a.label} — happy ✓`} te={`${aTe} — సంతోషం ✓`} /> : <T en="Happy ✓" te="సంతోషం ✓" />}</span>
      </div>
    </Frame>
  );
}

/* ---------- Ch 14 · Waking from a dream ---------- */
function Dream() {
  const [awake, setAwake] = useState(false);
  const reduce = useReducedMotion();
  const tx = useTx();
  return (
    <Frame
      grandpa={awake ? "phew" : "sleeping"}
      notice={
        awake
          ? tx(
              "Awake! No need to escape the tiger or fight it. The whole problem is simply gone — and you’re still here.",
              "మెలకువ వచ్చింది! పులి నుంచి పారిపోవాల్సిన పని లేదు, దానితో పోట్లాడాల్సిన పనీ లేదు. సమస్య మొత్తం మాయమైపోయింది — నువ్వు మాత్రం ఇక్కడే ఉన్నావు."
            )
          : tx("Shh… a dream of a big scary tiger. It feels so real…", "ష్… పెద్ద భయంకరమైన పులి కల. అది అచ్చం నిజంలాగే అనిపిస్తోంది…")
      }
      controls={
        <Button onClick={() => setAwake(!awake)} variant={awake ? "soft" : "primary"}>
          {awake ? "😴 Go back to sleep" : "⏰ Wake up!"}
        </Button>
      }
    >
      <div className={clsx("relative flex h-56 items-end justify-center gap-6 p-4 transition-colors", awake ? "bg-[#fff6e0]" : "bg-[#2b2f6b]")}>
        <AnimatePresence>
          {!awake && (
            <motion.div initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} exit={reduce ? { opacity: 0 } : { scale: 0, opacity: 0 }} className="absolute right-6 top-4 flex size-28 items-center justify-center rounded-full bg-white/90 text-5xl" aria-hidden>
              🐯💭
            </motion.div>
          )}
        </AnimatePresence>
        <div className="flex flex-col items-center">
          <Grandpa mood={awake ? "wake-up" : "starry-night"} size={130} />
          <span className="rounded-full bg-surface px-3 py-1 text-sm font-bold">{awake ? <T en="The dreamer: awake ✓" te="కల కన్నవాళ్లు: మేలుకున్నారు ✓" /> : "Zzz…"}</span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Ch 16 · Trying to fall asleep ---------- */
function Sleep() {
  const [tries, setTries] = useState(0);
  const [letGo, setLetGo] = useState(false);
  const awake = Math.min(100, 30 + tries * 15);
  const tx = useTx();
  return (
    <Frame
      grandpa={letGo ? "sleeping" : tries === 0 ? "attention" : "overwhelmed"}
      notice={
        letGo
          ? tx("Zzz… Sleep came the moment you stopped trying.", "Zzz… ప్రయత్నం ఆపిన వెంటనే నిద్ర వచ్చేసింది.")
          : tries === 0
            ? tx("Help the child fall asleep. Try hard!", "చిన్నారికి నిద్ర పట్టేలా సాయం చెయ్యి. గట్టిగా ప్రయత్నించు!")
            : tx(`Trying harder… now even MORE awake (${awake}%)!`, `ఇంకా గట్టిగా ప్రయత్నిస్తున్నావు… ఇప్పుడు ఇంకా ఎక్కువ మెలకువ వచ్చేసింది (${awake}%)!`)
      }
      controls={
        letGo ? (
          <Button variant="soft" onClick={() => { setLetGo(false); setTries(0); }}>↺ Wake up</Button>
        ) : (
          <>
            <Button variant="soft" onClick={() => setTries(tries + 1)}>😤 Try harder to sleep</Button>
            <Button onClick={() => setLetGo(true)}>😌 Stop trying</Button>
          </>
        )
      }
    >
      <div className={clsx("flex h-52 flex-col items-center justify-center gap-3 p-4 transition-colors", letGo ? "bg-[#2b2f6b]" : "bg-[#3f4690]")}>
        <span aria-hidden className="text-7xl">{letGo ? "😴" : tries > 2 ? "😵" : "😳"}</span>
        <div className="h-3 w-48 overflow-hidden rounded-full bg-white/30" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={letGo ? 0 : awake} aria-label={tx("How awake", "ఎంత మెలకువగా ఉంది")}>
          <div className="h-full rounded-full bg-[#ffd45a] transition-all" style={{ width: `${letGo ? 0 : awake}%` }} />
        </div>
        <span className="text-sm font-bold text-white">{letGo ? <T en="asleep" te="నిద్రపోయింది" /> : <T en="how awake" te="ఎంత మెలకువ" />}</span>
      </div>
    </Frame>
  );
}

/* ---------- Ch 17, 18 · The clear, deep lake ---------- */
const SKY_THINGS = [
  { k: "Cloud", emoji: "☁️" },
  { k: "Bird", emoji: "🕊️" },
  { k: "Storm", emoji: "⛈️" },
] as const;
function Lake() {
  const [things, setThings] = useState<string[]>([]);
  const storm = things.includes("Storm");
  const tx = useTx();
  return (
    <Frame
      grandpa={storm ? "umbrella" : things.length ? "content-glow" : "daydream"}
      notice={
        things.length === 0
          ? tx("Add things to the sky. Watch the lake.", "ఆకాశంలో ఏమైనా పెట్టు. చెరువును చూడు.")
          : storm
            ? tx("The storm ruffles the surface — but deep down, the lake is still and clear.", "తుఫాను పైన నీళ్లను కుదిపేస్తుంది — కానీ లోతుల్లో చెరువు కదలకుండా, తేటగా ఉంది.")
            : tx("The lake shows everything perfectly — without grabbing it or pushing it away.", "చెరువు అన్నిటినీ చక్కగా చూపిస్తుంది — దేన్నీ పట్టుకోదు, దేన్నీ తోసేయదు.")
      }
      controls={
        <>
          {SKY_THINGS.map((t) => (
            <Button key={t.k} variant={things.includes(t.k) ? "primary" : "soft"} aria-pressed={things.includes(t.k)} onClick={() => setThings(things.includes(t.k) ? things.filter((x) => x !== t.k) : [...things, t.k])}>
              {t.emoji} {t.k}
            </Button>
          ))}
        </>
      }
    >
      <div className="relative h-60 overflow-hidden">
        <div className="flex h-1/2 items-center justify-around bg-[#cdeeff] text-4xl" aria-hidden>
          {SKY_THINGS.filter((t) => things.includes(t.k)).map((t) => <span key={t.k}>{t.emoji}</span>)}
        </div>
        <div className={clsx("relative flex h-1/4 items-center justify-around bg-[#7cc6e8] text-4xl", storm && "anim-bob")} aria-hidden>
          {SKY_THINGS.filter((t) => things.includes(t.k)).map((t) => (
            <span key={t.k} className="-scale-y-100 opacity-60">{t.emoji}</span>
          ))}
        </div>
        <div className="flex h-1/4 items-center justify-center bg-[#1f6f99] font-bold text-[#d9f1fa]">
          <T en="Deep down: still and clear 😌" te="లోతుల్లో: కదలకుండా, తేటగా 😌" />
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Ch 19 · Pulling out thorns ---------- */
function Thorns({ labels, te }: Extract<VisualSpec, { kind: "thorns" }>) {
  const [pulled, setPulled] = useState<string[]>([]);
  const left = labels.filter((l) => !pulled.includes(l));
  const tx = useTx();
  const teOf = (l: string) => te?.labels?.[labels.indexOf(l)] ?? l;
  return (
    <Frame
      grandpa={left.length === 0 ? "phew" : "worried"}
      notice={
        left.length === 0
          ? tx("Ahh. All the thorns are out. You can still think — the thoughts just don’t stab any more.", "హమ్మయ్య. ముళ్లన్నీ బయటికి వచ్చేశాయి. నువ్వు ఇంకా ఆలోచించొచ్చు — ఆ ఆలోచనలు ఇక గుచ్చుకోవు, అంతే.")
          : tx(`Each opinion we cling to is a little thorn. Pull them out! ${left.length} left.`, `మనం గట్టిగా పట్టుకునే ప్రతి అభిప్రాయం ఒక చిన్న ముల్లు. వాటిని పీకేయ్! ఇంకా ${left.length} ఉన్నాయి.`)
      }
      controls={pulled.length > 0 ? <Button variant="soft" onClick={() => setPulled([])}>↺ Start again</Button> : null}
    >
      <div className="flex flex-col items-center gap-3 p-4">
        <div aria-hidden className="text-6xl">{left.length === 0 ? "😊" : left.length > 2 ? "😣" : "😕"}</div>
        <div className="flex flex-wrap justify-center gap-2">
          {labels.map((l) =>
            pulled.includes(l) ? (
              <span key={l} className="rounded-full bg-leaf-soft px-4 py-2 text-sm font-bold line-through opacity-70">
                🌿 <T en={l} te={teOf(l)} />
              </span>
            ) : (
              <button key={l} onClick={() => setPulled([...pulled, l])} className="min-h-11 rounded-full border-2 border-[#b9465a] bg-lotus-soft px-4 py-2 font-bold" aria-label={tx(`Thorn: ${l}. Pull it out with the tweezers.`, `ముల్లు: ${l} — ${teOf(l)}. పట్టకారుతో పీకేయ్.`)}>
                🌵 {l} <span aria-hidden>· pull</span>
              </button>
            )
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Ch 20 · After the play ---------- */
const ROLES: { role: string; te: string; mood: GrandpaMood }[] = [
  { role: "the king", te: "రాజు", mood: "king" },
  { role: "the beggar", te: "బిచ్చగాడు", mood: "please" },
  { role: "the sage", te: "ఋషి", mood: "meditating" },
];
function Play() {
  const [i, setI] = useState(0);
  const [curtain, setCurtain] = useState(false);
  const r = ROLES[i];
  const tx = useTx();
  return (
    <Frame
      grandpa={curtain ? "ta-da" : "sparkle-wink"}
      notice={
        curtain
          ? tx(
              "The curtain falls. “Were you the king or the beggar?” The actor smiles — the question no longer applies.",
              "తెర పడింది. “నువ్వు రాజువా, బిచ్చగాడివా?” నటుడు నవ్వుతాడు — ఇక ఆ ప్రశ్నకు అర్థమే లేదు."
            )
          : tx(`The actor is playing ${r.role}. Change the role, then let the curtain fall.`, `నటుడు ఇప్పుడు ${r.te} వేషం వేస్తున్నాడు. వేషం మార్చు, తర్వాత తెర దించు.`)
      }
      controls={
        curtain ? (
          <Button variant="soft" onClick={() => setCurtain(false)}>🎭 Raise the curtain</Button>
        ) : (
          <>
            <Button variant="soft" onClick={() => setI((i + 1) % ROLES.length)}>🔄 Next role</Button>
            <Button onClick={() => setCurtain(true)}>🟥 Curtain falls</Button>
          </>
        )
      }
    >
      <div className={clsx("relative flex h-56 items-end justify-center p-4", curtain ? "bg-[#fff6e0]" : "bg-[#3a2140]")}>
        {!curtain && <div aria-hidden className="absolute inset-x-0 top-0 h-6 bg-[#b9465a]" />}
        <div className="flex flex-col items-center">
          <Grandpa mood={curtain ? "namaste" : r.mood} size={130} />
          <span className="rounded-full bg-surface px-3 py-1 text-sm font-bold">{curtain ? <T en="The actor, as themselves ✓" te="నటుడు, తనలాగే తాను ✓" /> : <T en={`Playing ${r.role}`} te={`${r.te} వేషంలో`} />}</span>
        </div>
      </div>
    </Frame>
  );
}

export function AnalogyVisual({ spec }: { spec: VisualSpec }) {
  switch (spec.kind) {
    case "screen":
      return <Screen />;
    case "gold":
      return <Gold />;
    case "space":
      return <Space mode={spec.mode} />;
    case "boat":
      return <Boat />;
    case "let-go":
      return <LetGo {...spec} />;
    case "sugar":
      return <Sugar />;
    case "monkey":
      return <Monkey />;
    case "todo":
      return <Todo />;
    case "weather":
      return <Weather />;
    case "mud":
      return <Mud />;
    case "happily":
      return <Happily {...spec} />;
    case "dream":
      return <Dream />;
    case "sleep":
      return <Sleep />;
    case "lake":
      return <Lake />;
    case "thorns":
      return <Thorns {...spec} />;
    case "play":
      return <Play />;
  }
}
