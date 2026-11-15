/**
 * The living gurukul forest behind every page: swaying trees, drifting clouds, birds and butterflies by
 * day, moon, stars and fireflies by night. Pure SVG + CSS animation (see globals.css), paused by
 * Calm mode or the OS reduce-motion setting. Decorative only.
 */

function Tree({ x, y, s = 1, delay = 0, tone = "var(--tree)" }: { x: number; y: number; s?: number; delay?: number; tone?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="anim-sway" style={{ animationDelay: `${delay}s` }}>
        <rect x="-7" y="-40" width="14" height="44" rx="6" fill="var(--trunk)" />
        <circle cx="0" cy="-70" r="40" fill={tone} />
        <circle cx="-28" cy="-52" r="26" fill={tone} />
        <circle cx="28" cy="-52" r="26" fill={tone} />
        <circle cx="-12" cy="-82" r="10" fill="#fff" opacity="0.12" />
        <circle cx="16" cy="-62" r="4" fill="#ef7aa1" opacity="0.8" />
        <circle cx="-20" cy="-48" r="4" fill="#f59e2c" opacity="0.8" />
      </g>
    </g>
  );
}

function Palm({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="anim-sway" style={{ animationDelay: `${delay}s` }}>
        <path d="M-4 0 Q-10 -60 4 -120 L10 -120 Q2 -60 6 0 Z" fill="var(--trunk)" />
        {[-60, -25, 10, 45, 80, 115].map((a) => (
          <ellipse key={a} cx="7" cy="-122" rx="38" ry="9" fill="var(--tree-dark)" transform={`rotate(${a} 7 -122) translate(26 0)`} />
        ))}
      </g>
    </g>
  );
}

function Hut({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-40" y="-46" width="80" height="46" rx="6" fill="#e9c08a" />
      <path d="M-58 -40 Q0 -100 58 -40 Z" fill="#c98b4a" />
      <path d="M-46 -48 Q0 -90 46 -48" stroke="#a96f35" strokeWidth="3" fill="none" />
      <rect x="-12" y="-28" width="24" height="28" rx="12" fill="#7a4e2c" />
      <circle cx="-26" cy="-26" r="6" fill="#ffe08a" />
    </g>
  );
}

export function ForestBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg className="h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--sky-top)" }} />
            <stop offset="1" style={{ stopColor: "var(--sky-bottom)" }} />
          </linearGradient>
          <radialGradient id="sunGlow">
            <stop offset="0" stopColor="#fff3b0" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fff3b0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#sky)" />

        {/* Day sky */}
        <g className="only-day">
          <circle cx="1180" cy="150" r="150" fill="url(#sunGlow)" />
          <g className="anim-spin">
            {Array.from({ length: 12 }, (_, i) => (
              <rect key={i} x="1176" y="60" width="8" height="26" rx="4" fill="#ffc94a" transform={`rotate(${i * 30} 1180 150)`} />
            ))}
          </g>
          <circle cx="1180" cy="150" r="52" fill="#ffd45a" />
          <circle cx="1164" cy="142" r="5" fill="#7a4e2c" />
          <circle cx="1196" cy="142" r="5" fill="#7a4e2c" />
          <path d="M1166 162 Q1180 174 1194 162" stroke="#7a4e2c" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="1154" cy="158" rx="7" ry="4" fill="#ff9f7a" opacity="0.7" />
          <ellipse cx="1206" cy="158" rx="7" ry="4" fill="#ff9f7a" opacity="0.7" />

          {[
            { y: 120, s: 1, d: 0 },
            { y: 220, s: 0.7, d: -30 },
            { y: 80, s: 0.55, d: -50 },
          ].map((c, i) => (
            <g key={i} className="anim-drift" style={{ animationDelay: `${c.d}s` }}>
              <g transform={`translate(0 ${c.y}) scale(${c.s})`} fill="#ffffff" opacity="0.9">
                <ellipse cx="0" cy="0" rx="70" ry="26" />
                <circle cx="-30" cy="-14" r="28" />
                <circle cx="20" cy="-22" r="34" />
              </g>
            </g>
          ))}

          {[0, -9, -17].map((d, i) => (
            <g key={i} className="anim-fly" style={{ animationDelay: `${d}s` }}>
              <g transform={`translate(0 ${260 + i * 40})`}>
                <g className="anim-flap">
                  <path d="M-12 0 Q-6 -8 0 0 Q6 -8 12 0" stroke="#5a3a24" strokeWidth="3" fill="none" strokeLinecap="round" />
                </g>
              </g>
            </g>
          ))}
        </g>

        {/* Night sky */}
        <g className="only-night">
          <circle cx="1180" cy="150" r="56" fill="#fff4c9" />
          <circle cx="1206" cy="134" r="50" fill="var(--sky-top)" />
          {Array.from({ length: 40 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 337) % 1440}
              cy={(i * 131) % 380}
              r={i % 3 === 0 ? 2.5 : 1.5}
              fill="#fff7d6"
              className="anim-twinkle"
              style={{ animationDelay: `${(i % 7) * 0.4}s` }}
            />
          ))}
        </g>

        {/* Hills */}
        <path d="M0 560 Q240 440 480 520 T960 500 T1440 480 V900 H0 Z" fill="var(--hill-far)" />
        <Hut x={1010} y={520} />
        <path d="M0 640 Q300 560 640 620 T1440 600 V900 H0 Z" fill="var(--hill-near)" />

        {/* Trees */}
        <Palm x={60} y={640} s={1.1} delay={-1} />
        <Tree x={180} y={650} s={1.2} delay={-2} />
        <Tree x={330} y={600} s={0.8} delay={-0.5} tone="var(--tree-dark)" />
        <Tree x={760} y={610} s={0.9} delay={-3} />
        <Palm x={1290} y={620} s={0.9} delay={-2.5} />
        <Tree x={1380} y={660} s={1.25} delay={-1.5} tone="var(--tree-dark)" />

        {/* River */}
        <path d="M0 790 Q360 740 720 780 T1440 760 V900 H0 Z" fill="var(--river)" opacity="0.85" />
        <path
          d="M40 820 Q360 790 720 815 T1400 800"
          stroke="#ffffff"
          strokeOpacity="0.55"
          strokeWidth="4"
          strokeDasharray="20 40"
          fill="none"
          className="anim-shimmer"
        />
        {[220, 640, 1100].map((x, i) => (
          <g key={x} transform={`translate(${x} ${830 - i * 6})`} className="anim-bob" style={{ animationDelay: `${i * 0.7}s` }}>
            <ellipse cx="0" cy="8" rx="26" ry="7" fill="#4caf6a" />
            <path d="M0 -14 Q8 -2 0 6 Q-8 -2 0 -14Z" fill="#ef7aa1" />
            <path d="M-14 -4 Q-2 -2 0 6 Q-12 6 -14 -4Z" fill="#f7a1bf" />
            <path d="M14 -4 Q2 -2 0 6 Q12 6 14 -4Z" fill="#f7a1bf" />
          </g>
        ))}

        {/* Butterflies (day) and fireflies (night) */}
        <g className="only-day">
          {[
            { x: 420, y: 560, c: "#ef7aa1", d: 0 },
            { x: 900, y: 520, c: "#f59e2c", d: -3 },
            { x: 1200, y: 600, c: "#7a6ae0", d: -6 },
          ].map((b) => (
            <g key={b.x} transform={`translate(${b.x} ${b.y})`}>
              <g className="anim-flutter" style={{ animationDelay: `${b.d}s` }}>
                <g className="anim-flap" style={{ animationDuration: "0.35s" }}>
                  <ellipse cx="-7" cy="0" rx="8" ry="10" fill={b.c} />
                  <ellipse cx="7" cy="0" rx="8" ry="10" fill={b.c} />
                </g>
                <rect x="-1.5" y="-7" width="3" height="14" rx="1.5" fill="#4a2f1b" />
              </g>
            </g>
          ))}
        </g>
        <g className="only-night">
          {Array.from({ length: 18 }, (_, i) => (
            <circle
              key={i}
              cx={60 + ((i * 263) % 1340)}
              cy={480 + ((i * 97) % 300)}
              r="4"
              fill="#fff59a"
              className="anim-firefly"
              style={{ animationDelay: `${(i % 6) * 0.8}s`, filter: "drop-shadow(0 0 6px #fff59a)" }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
