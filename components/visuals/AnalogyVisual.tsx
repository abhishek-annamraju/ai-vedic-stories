"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";
import type { VisualSpec } from "@/lib/content/types";
import { Button } from "@/components/ui/Button";
import { Character } from "@/components/characters/Character";

/** Shared frame: the picture, then one sentence telling the child what to notice right now. */
function Frame({ children, notice, controls }: { children: ReactNode; notice: string; controls: ReactNode }) {
  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl border-2 border-border bg-river-soft">{children}</div>
      <div className="mt-4 flex flex-wrap items-center gap-3">{controls}</div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-saffron-soft px-4 py-3 font-display text-lg font-bold">
        {notice}
      </p>
    </div>
  );
}

function Slider({ label, value, onChange, left, right }: { label: string; value: number; onChange: (v: number) => void; left: string; right: string }) {
  return (
    <label className="block w-full">
      <span className="font-display font-bold">{label}</span>
      <span className="mt-1 flex items-center gap-3">
        <span aria-hidden className="text-2xl">{left}</span>
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-11 w-full accent-[var(--saffron)]"
        />
        <span aria-hidden className="text-2xl">{right}</span>
      </span>
    </label>
  );
}

/* ---------------- Witness: the scenes change, the watcher doesn't ---------------- */
const SCENES = [
  { emoji: "🐯", label: "A tiger roars!" },
  { emoji: "🌧️", label: "It’s raining." },
  { emoji: "🎉", label: "A party!" },
  { emoji: "😢", label: "A sad puppet." },
  { emoji: "🌈", label: "A rainbow!" },
];
function Witness() {
  const [i, setI] = useState(0);
  const [changes, setChanges] = useState(0);
  const reduce = useReducedMotion();
  return (
    <Frame
      notice={changes === 0 ? "Tap “Change the show” and watch carefully." : `The show changed ${changes} time${changes > 1 ? "s" : ""}. The watcher changed 0 times!`}
      controls={
        <Button
          onClick={() => {
            setI((i + 1) % SCENES.length);
            setChanges(changes + 1);
          }}
        >
          🎭 Change the show
        </Button>
      }
    >
      <div className="flex flex-col items-center gap-2 p-4 sm:flex-row sm:justify-around">
        <div className="relative flex h-40 w-56 items-center justify-center rounded-2xl border-4 border-[#b9465a] bg-[#fff1d6]">
          <div aria-hidden className="absolute inset-x-0 top-0 h-5 rounded-t-lg bg-[#b9465a]" />
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={reduce ? false : { scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? undefined : { scale: 0.4, opacity: 0 }}
              className="text-center"
            >
              <div className="text-6xl" aria-hidden>{SCENES[i].emoji}</div>
              <div className="font-bold">{SCENES[i].label}</div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex flex-col items-center">
          <Character id="student" size={90} decorative />
          <span className="rounded-full bg-leaf-soft px-3 py-1 text-sm font-bold">The watcher: still here ✓</span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------------- Waves are water ---------------- */
function wavePath(amp: number, phase = 0) {
  let d = "M0 120";
  for (let x = 0; x <= 400; x += 10) {
    const y = 120 - amp * Math.sin((x / 400) * Math.PI * 4 + phase);
    d += ` L${x} ${y.toFixed(1)}`;
  }
  return d + " L400 220 L0 220 Z";
}
function Wave() {
  const [wind, setWind] = useState(30);
  const amp = (wind / 100) * 50;
  const crests = [50, 250].map((x) => ({ x, y: 120 - amp }));
  return (
    <Frame
      notice={wind < 5 ? "Calm water. No waves — still all water." : wind < 60 ? "Little waves rise and fall… but every wave is still water!" : "Big waves! Crash, splash — and it’s still all water."}
      controls={<Slider label="Wind" value={wind} onChange={setWind} left="🍃" right="🌬️" />}
    >
      <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label={`Ocean with waves of height ${Math.round(amp)}`}>
        <rect width="400" height="220" fill="#d9f1fa" />
        <path d={wavePath(amp)} fill="#4fb3d9" />
        <path d={wavePath(amp * 0.6, 1)} fill="#3a9cc7" opacity="0.6" />
        {amp > 4 &&
          crests.map((c) => (
            <g key={c.x}>
              <rect x={c.x - 34} y={c.y - 34} width="68" height="22" rx="11" fill="#fff" />
              <text x={c.x} y={c.y - 18} textAnchor="middle" fontSize="13" fontWeight="700" fill="#2b6f8f">
                💧 water
              </text>
            </g>
          ))}
      </svg>
    </Frame>
  );
}

/* ---------------- Rope or snake? ---------------- */
function RopeSnake() {
  const [light, setLight] = useState(10);
  const isRope = light >= 60;
  const dark = 0.75 * (1 - light / 100);
  return (
    <Frame
      notice={isRope ? "It was a rope all along! Nothing changed except your seeing. 😌" : light < 30 ? "Eek! In the dark it looks like a snake… 🐍 Try more light." : "Hmm… something looks different. More light!"}
      controls={<Slider label="Lamp light" value={light} onChange={setLight} left="🌑" right="🪔" />}
    >
      <svg viewBox="0 0 400 200" className="block w-full" role="img" aria-label={isRope ? "A coiled rope on a path" : "Something like a snake on a dark path"}>
        <rect width="400" height="200" fill="#e8c48e" />
        <path
          d="M60 150 Q110 100 160 140 T260 130 T340 90"
          stroke={isRope ? "#b98a4a" : "#3f7a46"}
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
        />
        {isRope ? (
          <path d="M60 150 Q110 100 160 140 T260 130 T340 90" stroke="#8a6230" strokeWidth="16" strokeDasharray="4 10" fill="none" />
        ) : (
          <g>
            <circle cx="344" cy="86" r="14" fill="#3f7a46" />
            <circle cx="349" cy="82" r="3" fill="#fff" />
            <path d="M356 92 l12 4 m-12 -4 l12 -2" stroke="#e0314f" strokeWidth="2" />
          </g>
        )}
        <rect width="400" height="200" fill="#0b0f2a" opacity={dark} />
      </svg>
    </Frame>
  );
}

/* ---------------- Space and the jar / smoke ---------------- */
function Space({ mode }: { mode: "jar" | "smoke" }) {
  const [broken, setBroken] = useState(false);
  const [puffs, setPuffs] = useState<number[]>([]);
  const reduce = useReducedMotion();
  if (mode === "jar") {
    return (
      <Frame
        notice={broken ? "The jar is gone — and the space is exactly where it was!" : "See the space inside the jar? Is it different from the sky around it?"}
        controls={
          <Button onClick={() => setBroken(!broken)} variant={broken ? "soft" : "primary"}>
            {broken ? "🏺 Make a new jar" : "🔨 Break the jar"}
          </Button>
        }
      >
        <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label={broken ? "Open sky where the jar was" : "A jar sitting in open sky"}>
          <rect width="400" height="220" fill="#cdeeff" />
          <rect x="155" y="70" width="90" height="100" rx="20" fill="#fff" opacity="0.5" />
          <text x="200" y="125" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2b6f8f">
            space
          </text>
          {!broken ? (
            <path d="M160 60 Q150 70 160 80 Q130 110 150 170 Q200 185 250 170 Q270 110 240 80 Q250 70 240 60 Z" fill="none" stroke="#c07a3f" strokeWidth="8" />
          ) : (
            [0, 1, 2, 3].map((i) => (
              <motion.path
                key={i}
                d="M0 0 l18 -8 l6 16 z"
                fill="#c07a3f"
                initial={reduce ? false : { x: 190, y: 120, rotate: 0 }}
                animate={{ x: 140 + i * 40, y: 196, rotate: i * 70 }}
                transition={{ duration: 0.6 }}
              />
            ))
          )}
          <text x="70" y="40" fontSize="13" fontWeight="700" fill="#2b6f8f">space</text>
          <text x="320" y="200" fontSize="13" fontWeight="700" fill="#2b6f8f">space</text>
        </svg>
      </Frame>
    );
  }
  return (
    <Frame
      notice={puffs.length === 0 ? "Puff some smoke into the sky. Will the sky get dirty?" : `${puffs.length} puff${puffs.length > 1 ? "s" : ""} of smoke… and the sky is still 100% clean!`}
      controls={
        <Button onClick={() => setPuffs([...puffs, Date.now()].slice(-8))}>💨 Puff smoke</Button>
      }
    >
      <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label="Clear sky with smoke drifting through">
        <rect width="400" height="220" fill="#cdeeff" />
        <AnimatePresence>
          {puffs.map((p, i) => (
            <motion.circle
              key={p}
              cx={80 + ((i * 53) % 240)}
              r="22"
              fill="#9aa3ad"
              initial={{ cy: 210, opacity: 0.8 }}
              animate={{ cy: -30, opacity: 0 }}
              transition={{ duration: reduce ? 0.4 : 3.5, ease: "easeOut" }}
            />
          ))}
        </AnimatePresence>
        <rect x="270" y="14" width="120" height="28" rx="14" fill="#fff" />
        <text x="330" y="33" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2f8a4d">
          Sky: 100% clean
        </text>
      </svg>
    </Frame>
  );
}

/* ---------------- Gold and its shapes ---------------- */
const SHAPES = {
  Bracelet: <circle cx="200" cy="110" r="60" fill="none" stroke="#e9b832" strokeWidth="18" />,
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
  Coin: (
    <g>
      <circle cx="200" cy="110" r="56" fill="#e9b832" />
      <circle cx="200" cy="110" r="44" fill="none" stroke="#c99212" strokeWidth="4" />
    </g>
  ),
} as const;
function Gold() {
  const [shape, setShape] = useState<keyof typeof SHAPES>("Bracelet");
  const [count, setCount] = useState(0);
  const reduce = useReducedMotion();
  return (
    <Frame
      notice={`Shape: ${shape}. What is it made of? Still gold! ${count > 0 ? `(${count} new shape${count > 1 ? "s" : ""}, same gold.)` : ""}`}
      controls={(Object.keys(SHAPES) as (keyof typeof SHAPES)[]).map((s) => (
        <Button
          key={s}
          variant={s === shape ? "primary" : "soft"}
          aria-pressed={s === shape}
          onClick={() => {
            if (s !== shape) setCount(count + 1);
            setShape(s);
          }}
        >
          {s}
        </Button>
      ))}
    >
      <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label={`A gold ${shape.toLowerCase()}`}>
        <rect width="400" height="220" fill="#fff6e0" />
        <AnimatePresence mode="wait">
          <motion.g
            key={shape}
            initial={reduce ? false : { scale: 0.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={reduce ? undefined : { scale: 0.2, opacity: 0 }}
            style={{ transformOrigin: "200px 110px" }}
          >
            {SHAPES[shape]}
          </motion.g>
        </AnimatePresence>
        <rect x="150" y="186" width="100" height="26" rx="13" fill="#e9b832" />
        <text x="200" y="204" textAnchor="middle" fontSize="13" fontWeight="800" fill="#5a3a10">
          GOLD ✓
        </text>
      </svg>
    </Frame>
  );
}

/* ---------------- Boat on the deep ocean ---------------- */
function Boat() {
  const [wind, setWind] = useState(20);
  const amp = (wind / 100) * 26;
  const tilt = (wind / 100) * 22;
  const reduce = useReducedMotion();
  return (
    <Frame
      notice={wind < 40 ? "A gentle breeze. The boat drifts. The deep ocean is calm." : "Stormy wind! The boat rocks — but the deep ocean is still calm. 😌"}
      controls={<Slider label="Wind" value={wind} onChange={setWind} left="🍃" right="🌪️" />}
    >
      <svg viewBox="0 0 400 240" className="block w-full" role="img" aria-label={`A boat rocking ${Math.round(tilt)} degrees above a calm deep ocean`}>
        <rect width="400" height="240" fill="#d9f1fa" />
        <path d={wavePath(amp * 0.5).replace("L400 220 L0 220", "L400 240 L0 240")} fill="#4fb3d9" transform="translate(0 -10)" />
        <rect x="0" y="170" width="400" height="70" fill="#1f6f99" />
        <text x="200" y="215" textAnchor="middle" fontSize="14" fontWeight="800" fill="#d9f1fa">
          Deep ocean: calm 😌
        </text>
        <motion.g
          style={{ transformOrigin: "200px 110px" }}
          animate={reduce ? { rotate: tilt / 2 } : { rotate: [-tilt, tilt, -tilt] }}
          transition={reduce ? { duration: 0 } : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M150 100 L250 100 L232 126 L168 126 Z" fill="#9a6a43" />
          <line x1="200" y1="100" x2="200" y2="40" stroke="#5a3a24" strokeWidth="4" />
          <path d="M202 44 L240 90 L202 90 Z" fill="#fff" />
        </motion.g>
      </svg>
    </Frame>
  );
}

/* ---------------- Clouds drifting away from the sun ---------------- */
function Clouds({ labels, settled }: { labels: string[]; settled: string }) {
  const [gone, setGone] = useState<string[]>([]);
  const left = labels.filter((l) => !gone.includes(l));
  const done = left.length === 0;
  const reduce = useReducedMotion();
  return (
    <Frame
      notice={done ? `☀️ ${settled}` : `Tap a cloud to let it float away. ${left.length} left.`}
      controls={
        gone.length > 0 ? (
          <Button variant="soft" onClick={() => setGone([])}>
            ☁️ Bring the clouds back
          </Button>
        ) : null
      }
    >
      <div className="relative h-56 sm:h-64">
        <div
          aria-hidden
          className={clsx(
            "absolute left-1/2 top-1/2 flex size-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ffd45a] text-5xl transition-shadow",
            done && "shadow-[0_0_60px_20px_#ffe48a]"
          )}
        >
          {done ? "😊" : "😶"}
        </div>
        <AnimatePresence>
          {left.map((label) => {
            const i = labels.indexOf(label);
            const pos = [
              "left-[4%] top-[8%]",
              "right-[4%] top-[14%]",
              "left-[10%] bottom-[10%]",
              "right-[8%] bottom-[6%]",
            ][i % 4];
            return (
              <motion.button
                key={label}
                onClick={() => setGone([...gone, label])}
                className={clsx(
                  "absolute flex min-h-14 min-w-28 items-center justify-center rounded-full border-2 border-white bg-white/95 px-4 font-display text-base font-bold text-[#4a5568] shadow-md",
                  pos
                )}
                initial={false}
                exit={reduce ? { opacity: 0 } : { x: i % 2 ? 300 : -300, opacity: 0 }}
                transition={{ duration: 0.8 }}
                aria-label={`Cloud: ${label}. Tap to let it float away.`}
              >
                ☁️ {label}
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
    </Frame>
  );
}

/* ---------------- Tweezers pulling thorns ---------------- */
function Thorns({ labels }: { labels: string[] }) {
  const [pulled, setPulled] = useState<string[]>([]);
  const left = labels.filter((l) => !pulled.includes(l));
  return (
    <Frame
      notice={left.length === 0 ? "Ahh, relief! All the thorns of opinion are out. 😊" : `Ouch! Use the tweezers on each thorn. ${left.length} left.`}
      controls={
        pulled.length > 0 ? (
          <Button variant="soft" onClick={() => setPulled([])}>
            Start again
          </Button>
        ) : null
      }
    >
      <div className="flex flex-col items-center gap-3 p-4">
        <div aria-hidden className="text-6xl">{left.length === 0 ? "😊" : left.length > 2 ? "😣" : "😕"}</div>
        <div className="flex flex-wrap justify-center gap-2">
          {labels.map((l) =>
            pulled.includes(l) ? (
              <span key={l} className="rounded-full bg-leaf-soft px-4 py-2 text-sm font-bold line-through opacity-70">
                🌿 {l}
              </span>
            ) : (
              <button
                key={l}
                onClick={() => setPulled([...pulled, l])}
                className="min-h-11 rounded-full border-2 border-[#b9465a] bg-lotus-soft px-4 py-2 font-bold"
                aria-label={`Thorn: ${l}. Pull it out with the tweezers.`}
              >
                🌵 {l} <span aria-hidden>· 🪡 pull</span>
              </button>
            )
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ---------------- Dream and waking ---------------- */
function Dream() {
  const [awake, setAwake] = useState(false);
  const reduce = useReducedMotion();
  return (
    <Frame
      notice={awake ? "Awake! The dream tiger is gone — and you, the dreamer, are still here." : "Shh… someone is dreaming of a big tiger! It feels so real…"}
      controls={
        <Button onClick={() => setAwake(!awake)} variant={awake ? "soft" : "primary"}>
          {awake ? "😴 Go back to sleep" : "⏰ Wake up!"}
        </Button>
      }
    >
      <div className={clsx("relative flex h-56 items-end justify-center gap-6 p-4 transition-colors", awake ? "bg-[#fff6e0]" : "bg-[#2b2f6b]")}>
        <AnimatePresence>
          {!awake && (
            <motion.div
              initial={reduce ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              exit={reduce ? { opacity: 0 } : { scale: 0, opacity: 0 }}
              className="absolute right-6 top-4 flex size-28 items-center justify-center rounded-full bg-white/90 text-5xl"
              aria-hidden
            >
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

export function AnalogyVisual({ spec }: { spec: VisualSpec }) {
  switch (spec.kind) {
    case "witness":
      return <Witness />;
    case "wave":
      return <Wave />;
    case "rope-snake":
      return <RopeSnake />;
    case "space":
      return <Space mode={spec.mode} />;
    case "gold":
      return <Gold />;
    case "boat":
      return <Boat />;
    case "clouds":
      return <Clouds labels={spec.labels} settled={spec.settled} />;
    case "thorns":
      return <Thorns labels={spec.labels} />;
    case "dream":
      return <Dream />;
  }
}
