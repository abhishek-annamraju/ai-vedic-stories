import { clsx } from "clsx";
import type { CharacterId, SceneId } from "@/lib/content/types";
import { Character, LOOKS } from "@/components/characters/Character";

const SKY: Record<SceneId, [string, string]> = {
  ashram: ["#c9ecff", "#fff4d8"],
  road: ["#bfe6ff", "#fff1d2"],
  gate: ["#ffd9a8", "#fff1d6"],
  court: ["#f6d7f0", "#fff0dc"],
  sea: ["#a9dcf7", "#e4f6ff"],
  river: ["#bfeaff", "#fdf6dc"],
  sky: ["#e6d9ff", "#ffe6f2"],
  north: ["#d3e8ff", "#f6fbff"],
  night: ["#1b2150", "#3a3f86"],
  fire: ["#ffb98a", "#ffe2b8"],
};

function Backdrop({ scene }: { scene: SceneId }) {
  const [top, bottom] = SKY[scene];
  const id = `sky-${scene}`;
  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#${id})`} />
      {scene === "ashram" && (
        <g>
          <circle cx="340" cy="44" r="20" fill="#ffd45a" />
          <path d="M0 170 Q200 140 400 170 V240 H0Z" fill="#9fd98f" />
          <g className="anim-sway">
            <circle cx="40" cy="110" r="34" fill="#5cb85c" />
            <rect x="34" y="130" width="12" height="44" rx="5" fill="#9a6a43" />
          </g>
          <g className="anim-sway" style={{ animationDelay: "-2s" }}>
            <circle cx="370" cy="120" r="28" fill="#4fa860" />
            <rect x="365" y="136" width="10" height="38" rx="5" fill="#9a6a43" />
          </g>
          <rect x="250" y="120" width="60" height="40" rx="5" fill="#e9c08a" />
          <path d="M240 126 Q280 78 320 126Z" fill="#c98b4a" />
        </g>
      )}
      {scene === "road" && (
        <g>
          <path d="M0 160 Q200 130 400 160 V240 H0Z" fill="#9fd98f" />
          <path d="M150 240 Q200 190 190 150 Q186 140 210 140 Q230 190 270 240Z" fill="#e8c48e" />
          {[30, 90, 330, 380].map((x, i) => (
            <g key={x} className="anim-sway" style={{ animationDelay: `${-i}s` }}>
              <circle cx={x} cy={118 + (i % 2) * 10} r="26" fill={i % 2 ? "#4fa860" : "#5cb85c"} />
              <rect x={x - 5} y={134 + (i % 2) * 10} width="10" height="32" rx="5" fill="#9a6a43" />
            </g>
          ))}
        </g>
      )}
      {scene === "gate" && (
        <g>
          <path d="M0 180 H400 V240 H0Z" fill="#e7cfa2" />
          <rect x="110" y="40" width="180" height="140" fill="#f3d9a6" />
          <path d="M150 180 V110 Q200 60 250 110 V180Z" fill="#8a5a36" />
          <rect x="90" y="30" width="40" height="150" rx="6" fill="#efb96a" />
          <rect x="270" y="30" width="40" height="150" rx="6" fill="#efb96a" />
          <path d="M84 30 Q110 0 136 30Z M264 30 Q290 0 316 30Z" fill="#ef7aa1" />
          <path d="M120 40 Q200 20 280 40" stroke="#ef7aa1" strokeWidth="5" fill="none" />
        </g>
      )}
      {scene === "court" && (
        <g>
          <path d="M0 180 H400 V240 H0Z" fill="#c9786a" />
          <path d="M100 240 L150 180 H250 L300 240Z" fill="#b9465a" />
          {[30, 120, 280, 370].map((x) => (
            <g key={x}>
              <rect x={x - 12} y="20" width="24" height="160" rx="4" fill="#f3d9a6" />
              <rect x={x - 16} y="16" width="32" height="10" rx="3" fill="#e9b832" />
            </g>
          ))}
          <path d="M150 0 Q200 50 250 0Z" fill="#ef7aa1" opacity="0.6" />
          <path d="M60 0 Q90 60 60 120 M340 0 Q310 60 340 120" stroke="#b9465a" strokeWidth="14" fill="none" opacity="0.5" />
          <rect x="180" y="120" width="40" height="60" rx="8" fill="#e9b832" />
          <circle cx="200" cy="112" r="16" fill="#e9b832" />
        </g>
      )}
      {scene === "sea" && (
        <g>
          <path d="M0 150 Q100 135 200 150 T400 150 V240 H0Z" fill="#4fb3d9" />
          <path d="M0 180 Q100 165 200 180 T400 180 V240 H0Z" fill="#3a9cc7" />
          <path d="M20 160 Q50 150 80 160 M260 170 Q290 160 320 170" stroke="#fff" strokeWidth="3" fill="none" className="anim-bob" />
          <path d="M0 200 H400 V240 H0Z" fill="#f1d9a8" />
        </g>
      )}
      {scene === "river" && (
        <g>
          <path d="M0 150 Q200 130 400 150 V240 H0Z" fill="#9fd98f" />
          <path d="M0 175 Q200 150 400 178 V215 Q200 195 0 220Z" fill="#6cc4e6" />
          <path d="M30 195 Q120 180 210 192" stroke="#fff" strokeWidth="3" strokeDasharray="10 16" fill="none" className="anim-shimmer" />
          {[70, 320].map((x) => (
            <g key={x} transform={`translate(${x} 190)`} className="anim-bob">
              <ellipse cx="0" cy="6" rx="16" ry="4" fill="#4caf6a" />
              <path d="M0 -8 Q5 0 0 5 Q-5 0 0 -8Z" fill="#ef7aa1" />
            </g>
          ))}
        </g>
      )}
      {scene === "sky" && (
        <g>
          {[
            [60, 60],
            [300, 40],
            [200, 100],
          ].map(([x, y], i) => (
            <g key={i} fill="#fff" opacity="0.85" className="anim-bob" style={{ animationDelay: `${-i}s` }}>
              <ellipse cx={x} cy={y} rx="40" ry="14" />
              <circle cx={x - 14} cy={y - 8} r="14" />
              <circle cx={x + 12} cy={y - 12} r="17" />
            </g>
          ))}
          <path d="M0 190 Q200 160 400 190 V240 H0Z" fill="#fff" opacity="0.9" />
          {[40, 140, 260, 360].map((x, i) => (
            <circle key={x} cx={x} cy={30 + i * 15} r="2.5" fill="#f4c542" className="anim-twinkle" style={{ animationDelay: `${i * 0.5}s` }} />
          ))}
        </g>
      )}
      {scene === "north" && (
        <g>
          <path d="M0 160 L70 60 L130 140 L200 40 L270 140 L330 70 L400 160 V240 H0Z" fill="#c8d8ec" />
          <path d="M70 60 L54 84 L86 84Z M200 40 L180 70 L220 70Z M330 70 L316 90 L344 90Z" fill="#fff" />
          <path d="M0 180 Q200 160 400 180 V240 H0Z" fill="#f4f8ff" />
          <rect x="250" y="120" width="60" height="50" rx="6" fill="#e6f4ff" stroke="#9fd0ef" strokeWidth="3" />
          <path d="M244 124 L280 92 L316 124Z" fill="#bfe6fb" />
        </g>
      )}
      {scene === "night" && (
        <g>
          <circle cx="330" cy="50" r="22" fill="#fff4c9" />
          <circle cx="342" cy="42" r="20" fill={top} />
          {Array.from({ length: 16 }, (_, i) => (
            <circle key={i} cx={(i * 71) % 400} cy={(i * 37) % 120} r="1.6" fill="#fff7d6" className="anim-twinkle" style={{ animationDelay: `${i * 0.3}s` }} />
          ))}
          <path d="M0 175 Q200 155 400 175 V240 H0Z" fill="#2a4a5c" />
          {Array.from({ length: 6 }, (_, i) => (
            <circle key={i} cx={40 + i * 64} cy={150 + (i % 3) * 14} r="3" fill="#fff59a" className="anim-firefly" style={{ animationDelay: `${i * 0.7}s` }} />
          ))}
        </g>
      )}
      {scene === "fire" && (
        <g>
          <path d="M0 140 H40 V100 H70 V130 H110 V90 L130 70 L150 90 V140 H200 V110 H240 V140 H290 V95 H330 V140 H400 V240 H0Z" fill="#a8664a" opacity="0.7" />
          {[50, 130, 230, 320].map((x, i) => (
            <path
              key={x}
              d={`M${x} 110 Q${x - 14} 80 ${x} 60 Q${x + 4} 80 ${x + 12} 72 Q${x + 18} 96 ${x} 110Z`}
              fill="#ff8a3d"
              className="anim-bob"
              style={{ animationDelay: `${i * 0.4}s`, animationDuration: "1.2s" }}
            />
          ))}
          <path d="M0 175 H400 V240 H0Z" fill="#e8c48e" />
        </g>
      )}
    </svg>
  );
}

export function SceneArt({
  scene,
  cast,
  speaker,
  className,
}: {
  scene: SceneId;
  cast: CharacterId[];
  speaker?: CharacterId;
  className?: string;
}) {
  const names = cast.map((c) => LOOKS[c].name).join(", ");
  return (
    <figure
      className={clsx("relative overflow-hidden rounded-[1.5rem] border-2 border-border", className)}
      aria-label={`Picture: ${names}`}
    >
      <Backdrop scene={scene} />
      <div className="relative flex h-full items-end justify-center gap-1 px-2 pb-2 sm:gap-4">
        {cast.map((id) => (
          <div key={id} className="relative flex flex-col items-center">
            {speaker === id && (
              <span
                aria-hidden
                className="absolute -top-2 right-0 rounded-full border-2 border-border bg-surface px-2 text-sm font-bold text-foreground shadow"
              >
                💬
              </span>
            )}
            <Character id={id} size={cast.length > 2 ? 84 : 104} decorative />
          </div>
        ))}
      </div>
      <figcaption className="sr-only">{names}</figcaption>
    </figure>
  );
}
