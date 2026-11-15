"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";
import type { CharacterId, VisualSpec } from "@/lib/content/types";
import { Button } from "@/components/ui/Button";
import { Character } from "@/components/characters/Character";
import { Grandpa } from "@/components/grandpa/Grandpa";
import type { GrandpaMood } from "@/lib/grandpa";

/* Every picture is a small experiment: the child changes something, and one sentence underneath says
   what to notice right now. The thing the chapter points at (screen, gold, sky, ocean…) never changes. */

function Frame({ children, notice, controls, grandpa }: { children: ReactNode; notice: string; controls?: ReactNode; grandpa: GrandpaMood }) {
  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl border-2 border-border bg-river-soft">{children}</div>
      {controls && <div className="mt-4 flex flex-wrap items-center gap-3">{controls}</div>}
      <div className="mt-3 flex items-center gap-2 rounded-2xl bg-saffron-soft px-2 py-2">
        <Grandpa mood={grandpa} size={60} />
        <p aria-live="polite" className="font-display text-lg font-bold">
          {notice}
        </p>
      </div>
    </div>
  );
}

function Slider({ label, value, onChange, left, right }: { label: string; value: number; onChange: (v: number) => void; left: string; right: string }) {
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
  { emoji: "🔥", label: "A fire!" },
  { emoji: "🌊", label: "A flood!" },
  { emoji: "💞", label: "A love story" },
  { emoji: "⚔️", label: "A war" },
];
function Screen() {
  const [i, setI] = useState(-1);
  const [shown, setShown] = useState(0);
  const reduce = useReducedMotion();
  const film = i >= 0 ? FILM[i] : null;
  return (
    <Frame
      grandpa={!film ? "camera" : "laugh"}
      notice={
        !film
          ? "The screen is blank. Play the film and watch the screen carefully."
          : `${film.label} The screen: not burned, not wet, not in love, not hurt. ${shown} scene${shown > 1 ? "s" : ""}, screen unchanged.`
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
                <div className="font-bold text-[#4a2f1b]">{film.label}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <span className="rounded-full bg-leaf-soft px-3 py-1 text-sm font-bold">You are the screen ✓ still the same</span>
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
function Gold() {
  const [shape, setShape] = useState<keyof typeof SHAPES>("Bangle");
  const reduce = useReducedMotion();
  return (
    <Frame
      grandpa={shape === "Melt it all" ? "starstruck" : "ok"}
      notice={shape === "Melt it all" ? "Melted down: only gold. It was gold all along." : `Shape: ${shape}. Made of: still gold!`}
      controls={(Object.keys(SHAPES) as (keyof typeof SHAPES)[]).map((s) => (
        <Button key={s} variant={s === shape ? "primary" : "soft"} aria-pressed={s === shape} onClick={() => setShape(s)}>
          {s}
        </Button>
      ))}
    >
      <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label={`Gold shaped as: ${shape}`}>
        <rect width="400" height="220" fill="#fff6e0" />
        <AnimatePresence mode="wait">
          <motion.g key={shape} initial={reduce ? false : { scale: 0.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={reduce ? undefined : { scale: 0.2, opacity: 0 }} style={{ transformOrigin: "200px 110px" }}>
            {SHAPES[shape]}
          </motion.g>
        </AnimatePresence>
        <rect x="150" y="186" width="100" height="26" rx="13" fill="#e9b832" />
        <text x="200" y="204" textAnchor="middle" fontSize="13" fontWeight="800" fill="#5a3a10">GOLD ✓</text>
      </svg>
    </Frame>
  );
}

/* ---------- Ch 4 · Sky and smoke / Ch 6 · Space in a room ---------- */
function Space({ mode }: { mode: "room" | "smoke" }) {
  const [down, setDown] = useState(false);
  const [puffs, setPuffs] = useState<number[]>([]);
  const reduce = useReducedMotion();
  if (mode === "room") {
    return (
      <Frame
        grandpa={down ? "shrug" : "wondering"}
        notice={down ? "The walls are gone. Was the space damaged? Not at all — it’s exactly where it was." : "The walls don’t make new space. They just go around space that was already there."}
        controls={
          <Button onClick={() => setDown(!down)} variant={down ? "soft" : "primary"}>
            {down ? "🧱 Build the room again" : "🔨 Knock down the walls"}
          </Button>
        }
      >
        <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label={down ? "Open space where the room was" : "A room standing in open space"}>
          <rect width="400" height="220" fill="#cdeeff" />
          <rect x="140" y="80" width="120" height="100" fill="#fff" opacity="0.45" />
          <text x="200" y="135" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2b6f8f">space</text>
          <text x="60" y="40" fontSize="13" fontWeight="700" fill="#2b6f8f">space</text>
          <text x="320" y="200" fontSize="13" fontWeight="700" fill="#2b6f8f">space</text>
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
     
      notice={puffs.length === 0 ? "Puff some smoke into the sky. Will the sky get dirty?" : `${puffs.length} puff${puffs.length > 1 ? "s" : ""} of smoke… and the sky is still perfectly clear!`}
      controls={<Button onClick={() => setPuffs([...puffs, Date.now()].slice(-8))}>💨 Puff smoke</Button>}
    >
      <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label="Clear sky with smoke drifting through">
        <rect width="400" height="220" fill="#cdeeff" />
        <AnimatePresence>
          {puffs.map((p, i) => (
            <motion.circle key={p} cx={80 + ((i * 53) % 240)} r="22" fill="#9aa3ad" initial={{ cy: 210, opacity: 0.8 }} animate={{ cy: -30, opacity: 0 }} transition={{ duration: reduce ? 0.4 : 3.5, ease: "easeOut" }} />
          ))}
        </AnimatePresence>
        <rect x="270" y="14" width="120" height="28" rx="14" fill="#fff" />
        <text x="330" y="33" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2f8a4d">Sky: still clear</text>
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
  return (
    <Frame
      grandpa={wind < 40 ? "serene" : "brave"}
      notice={wind < 40 ? "A gentle breeze. The boat drifts. Deep down, the water is still." : "A storm! Waves crash and the boat rocks — and a hundred feet down, the water is perfectly still."}
      controls={<Slider label="Storm on the surface" value={wind} onChange={setWind} left="🍃" right="🌪️" />}
    >
      <svg viewBox="0 0 400 240" className="block w-full" role="img" aria-label={`A boat rocking ${Math.round(tilt)} degrees above a calm deep sea`}>
        <rect width="400" height="240" fill="#d9f1fa" />
        <path d={wavePath(amp * 0.5)} fill="#4fb3d9" transform="translate(0 -10)" />
        <rect x="0" y="170" width="400" height="70" fill="#1f6f99" />
        <text x="200" y="215" textAnchor="middle" fontSize="14" fontWeight="800" fill="#d9f1fa">Deep sea: still 😌</text>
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
function LetGo({ labels, icon, prompt, centerBefore, centerAfter, settled }: Extract<VisualSpec, { kind: "let-go" }>) {
  const [gone, setGone] = useState<string[]>([]);
  const left = labels.filter((l) => !gone.includes(l));
  const done = left.length === 0;
  const reduce = useReducedMotion();
  return (
    <Frame
      grandpa={done ? "content-glow" : "worried"}
      notice={done ? settled : `${prompt} ${left.length} left.`}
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
                aria-label={`${label}. Tap to let it go.`}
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
  return (
    <Frame
      grandpa={cubes.length === 0 ? "wondering" : stirs > 0 ? "chuckle" : "delighted"}
      notice={cubes.length === 0 ? "Drop a sugar cube into the warm milk. You don’t need to push it." : stirs > 0 ? "Stirring hard didn’t make it melt any faster. Just let it rest." : "Watch… it melts on its own. No effort needed. That’s “dissolve”."}
      controls={
        <>
          <Button onClick={() => setCubes([...cubes, Date.now()].slice(-4))}>🧊 Drop a sugar cube</Button>
          {cubes.length > 0 && <Button variant="soft" onClick={() => setStirs(stirs + 1)}>🥄 Stir really hard</Button>}
        </>
      }
    >
      <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label="A cup of warm milk with sugar melting">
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
  return (
    <Frame
      grandpa={open ? "chuckle" : tugs > 0 ? "grumpy" : "puzzled"}
      notice={open ? "The hand slides out. Nothing was holding the monkey — only its own grip." : tugs > 0 ? `Pulled ${tugs} time${tugs > 1 ? "s" : ""}… still stuck! The fist is too big for the jar’s neck.` : "The monkey grabbed the nuts and now its fist is stuck. What will free it?"}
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
const CHORES = ["Homework", "Tidy room", "Practise music", "Feed the cat", "Pack bag", "Water plants", "Write to Grandma", "Fold clothes", "Clean shoes", "Read a chapter", "Sweep the porch", "Help with dinner"];
function Todo() {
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
      grandpa={doneCount === 0 ? "writing" : doneCount > 3 ? "overwhelmed" : "phew"} notice={doneCount === 0 ? "Tick things off the list. When will it be finished?" : `You finished ${doneCount}… and the list has ${items.length} things on it! It never ends. Find peace while doing.`}>
      <div className="bg-[#fffdf7] p-4">
        <p className="font-display text-lg font-extrabold">📝 To do</p>
        <ul className="mt-2 space-y-1.5">
          <AnimatePresence initial={false}>
            {items.slice(0, 6).map((x) => (
              <motion.li key={x.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <button onClick={() => tick(x.id)} className="flex min-h-11 w-full items-center gap-3 rounded-xl border-2 border-border bg-surface-2 px-3 text-left font-bold">
                  <span aria-hidden className="size-5 rounded border-2 border-muted" /> {x.t}
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {items.length > 6 && <p className="mt-2 text-sm font-bold text-muted">…and {items.length - 6} more</p>}
        {doneCount > 0 && <p className="mt-3 rounded-xl bg-leaf-soft p-2 text-center font-bold">And I am at peace now, before finishing any of this. 😌</p>}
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
  return (
    <Frame
      grandpa={complain ? "sad-tear" : sky === 0 ? "laugh" : "umbrella"}
      notice={complain ? "“Why me? It shouldn’t rain!” — the rain didn’t stop. Only the misery got added." : sky === 0 ? "Change the weather. Then try complaining about it." : "The weather happens. You can carry an umbrella — and stay at peace."}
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
          <span aria-hidden className="text-4xl">{sky > 0 ? "☂️" : ""}</span>
          <Character id="student" size={80} decorative />
          <span className="rounded-full bg-surface px-3 py-1 text-sm font-bold">{complain ? "😣 + 😣 misery" : "😌 at peace"}</span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Ch 12 · Muddy water settling ---------- */
function Mud() {
  const [mud, setMud] = useState(0.85);
  useEffect(() => {
    if (mud <= 0.02) return;
    const t = setTimeout(() => setMud((m) => Math.max(0, m - 0.05)), 250);
    return () => clearTimeout(t);
  }, [mud]);
  return (
    <Frame
      grandpa={mud > 0.6 ? "puzzled" : mud > 0.05 ? "wondering" : "serene"}
      notice={mud > 0.6 ? "Cloudy! Now… stop stirring, and just watch." : mud > 0.05 ? "The mud is sinking by itself. You don’t have to do anything." : "Clear. It settled all on its own."}
      controls={<Button variant="soft" onClick={() => setMud(Math.min(1, mud + 0.4))}>🥄 Stir harder</Button>}
    >
      <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label={`A glass of water, ${Math.round(mud * 100)}% cloudy`}>
        <rect width="400" height="220" fill="#fff6e0" />
        <path d="M140 30 L260 30 L248 200 L152 200 Z" fill="#d9f1fa" stroke="#9fc4d4" strokeWidth="4" />
        <path d="M143 50 L257 50 L248 198 L152 198 Z" fill="#8a6a43" opacity={mud * 0.85} />
        <path d="M152 198 L248 198 L249 190 L151 190Z" fill="#8a6a43" opacity={0.9 - mud * 0.6} />
      </svg>
    </Frame>
  );
}

/* ---------- Ch 13 · A child at play ---------- */
function Happily({ who, actions }: { who: CharacterId; actions: { label: string; emoji: string }[] }) {
  const [i, setI] = useState<number | null>(null);
  const a = i === null ? null : actions[i];
  return (
    <Frame
      grandpa={a ? "silly" : "delighted"}
      notice={a ? `${a.label} — happily. No “Am I doing enough?” Just this.` : "Pick what the child does next. Watch what stays the same."}
      controls={actions.map((x, k) => (
        <Button key={x.label} variant={k === i ? "primary" : "soft"} aria-pressed={k === i} onClick={() => setI(k)}>
          {x.emoji} {x.label}
        </Button>
      ))}
    >
      <div className="flex h-52 items-end justify-center gap-4 bg-[#e8f6dc] p-4">
        <AnimatePresence mode="wait">
          {a && (
            <motion.span key={a.label} aria-hidden initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="mb-16 text-6xl">
              {a.emoji}
            </motion.span>
          )}
        </AnimatePresence>
        <div className="flex flex-col items-center">
          <Character id={who} size={86} decorative />
          <span className="rounded-full bg-surface px-3 py-1 text-sm font-bold">Happy ✓</span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Ch 14 · Waking from a dream ---------- */
function Dream() {
  const [awake, setAwake] = useState(false);
  const reduce = useReducedMotion();
  return (
    <Frame
      grandpa={awake ? "phew" : "sleeping"}
      notice={awake ? "Awake! No need to escape the tiger or fight it. The whole problem is simply gone — and you’re still here." : "Shh… a dream of a big scary tiger. It feels so real…"}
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
          <Character id="janaka" size={86} decorative />
          <span className="rounded-full bg-surface px-3 py-1 text-sm font-bold">{awake ? "The dreamer: awake ✓" : "Zzz…"}</span>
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
  return (
    <Frame
      grandpa={letGo ? "sleeping" : tries === 0 ? "attention" : "overwhelmed"}
      notice={letGo ? "Zzz… Sleep came the moment you stopped trying." : tries === 0 ? "Help the child fall asleep. Try hard!" : `Trying harder… now even MORE awake (${awake}%)!`}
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
        <div className="h-3 w-48 overflow-hidden rounded-full bg-white/30" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={letGo ? 0 : awake} aria-label="How awake">
          <div className="h-full rounded-full bg-[#ffd45a] transition-all" style={{ width: `${letGo ? 0 : awake}%` }} />
        </div>
        <span className="text-sm font-bold text-white">{letGo ? "asleep" : "how awake"}</span>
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
  return (
    <Frame
      grandpa={storm ? "umbrella" : things.length ? "content-glow" : "daydream"}
      notice={things.length === 0 ? "Add things to the sky. Watch the lake." : storm ? "The storm ruffles the surface — but deep down, the lake is still and clear." : "The lake shows everything perfectly — without grabbing it or pushing it away."}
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
        <div className="flex h-1/4 items-center justify-center bg-[#1f6f99] font-bold text-[#d9f1fa]">Deep down: still and clear 😌</div>
      </div>
    </Frame>
  );
}

/* ---------- Ch 19 · Pulling out thorns ---------- */
function Thorns({ labels }: { labels: string[] }) {
  const [pulled, setPulled] = useState<string[]>([]);
  const left = labels.filter((l) => !pulled.includes(l));
  return (
    <Frame
      grandpa={left.length === 0 ? "phew" : "worried"}
      notice={left.length === 0 ? "Ahh. All the thorns are out. You can still think — the thoughts just don’t stab any more." : `Each opinion we cling to is a little thorn. Pull them out! ${left.length} left.`}
      controls={pulled.length > 0 ? <Button variant="soft" onClick={() => setPulled([])}>↺ Start again</Button> : null}
    >
      <div className="flex flex-col items-center gap-3 p-4">
        <div aria-hidden className="text-6xl">{left.length === 0 ? "😊" : left.length > 2 ? "😣" : "😕"}</div>
        <div className="flex flex-wrap justify-center gap-2">
          {labels.map((l) =>
            pulled.includes(l) ? (
              <span key={l} className="rounded-full bg-leaf-soft px-4 py-2 text-sm font-bold line-through opacity-70">🌿 {l}</span>
            ) : (
              <button key={l} onClick={() => setPulled([...pulled, l])} className="min-h-11 rounded-full border-2 border-[#b9465a] bg-lotus-soft px-4 py-2 font-bold" aria-label={`Thorn: ${l}. Pull it out with the tweezers.`}>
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
const ROLES: { role: string; id: CharacterId }[] = [
  { role: "the king", id: "janaka" },
  { role: "the beggar", id: "beggar" },
  { role: "the sage", id: "uddalaka" },
];
function Play() {
  const [i, setI] = useState(0);
  const [curtain, setCurtain] = useState(false);
  const r = ROLES[i];
  return (
    <Frame
      grandpa={curtain ? "ta-da" : "sparkle-wink"}
      notice={curtain ? "The curtain falls. “Were you the king or the beggar?” The actor smiles — the question no longer applies." : `The actor is playing ${r.role}. Change the role, then let the curtain fall.`}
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
          <Character id={curtain ? "student" : r.id} size={90} decorative />
          <span className="rounded-full bg-surface px-3 py-1 text-sm font-bold">{curtain ? "The actor, as themselves ✓" : `Playing ${r.role}`}</span>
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
      return <Happily who={spec.who} actions={spec.actions} />;
    case "dream":
      return <Dream />;
    case "sleep":
      return <Sleep />;
    case "lake":
      return <Lake />;
    case "thorns":
      return <Thorns labels={spec.labels} />;
    case "play":
      return <Play />;
  }
}
