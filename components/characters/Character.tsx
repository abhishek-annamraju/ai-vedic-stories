import type { CharacterId } from "@/lib/content/types";

type Hair = "topknot" | "crown" | "turban" | "bun" | "jata" | "veil" | "flowers";
type Accessory = "staff-bent" | "staff" | "spear" | "book" | "sparkle" | "bow" | "pot" | "lotus";

interface Look {
  name: string;
  age: "child" | "adult" | "elder";
  skin: string;
  outfit: string;
  sash: string;
  hair: Hair;
  hairColor: string;
  beard?: "short" | "long";
  tilak?: boolean;
  bindi?: boolean;
  accessory?: Accessory;
  glow?: string;
  tilt?: number;
}

const DARK_HAIR = "#3b2416";
const WHITE_HAIR = "#f6f1e7";

export const LOOKS: Record<CharacterId, Look> = {
  ashtavakra: {
    name: "Ashtavakra",
    age: "child",
    skin: "#f2c18d",
    outfit: "#f59e2c",
    sash: "#fff6e0",
    hair: "topknot",
    hairColor: DARK_HAIR,
    tilak: true,
    accessory: "staff-bent",
    tilt: -6,
  },
  "ashtavakra-straight": {
    name: "Ashtavakra",
    age: "child",
    skin: "#f2c18d",
    outfit: "#f59e2c",
    sash: "#fff6e0",
    hair: "topknot",
    hairColor: DARK_HAIR,
    tilak: true,
    accessory: "staff",
  },
  janaka: {
    name: "King Janaka",
    age: "adult",
    skin: "#e9b07c",
    outfit: "#7a6ae0",
    sash: "#f4c542",
    hair: "crown",
    hairColor: DARK_HAIR,
    beard: "short",
  },
  uddalaka: {
    name: "Rishi Uddalaka",
    age: "elder",
    skin: "#eab585",
    outfit: "#fff8ea",
    sash: "#f59e2c",
    hair: "jata",
    hairColor: WHITE_HAIR,
    beard: "long",
    tilak: true,
    accessory: "pot",
  },
  kahoda: {
    name: "Kahoda",
    age: "adult",
    skin: "#eab082",
    outfit: "#f7d27a",
    sash: "#fff6e0",
    hair: "topknot",
    hairColor: DARK_HAIR,
    beard: "short",
    tilak: true,
    accessory: "book",
  },
  sujata: {
    name: "Sujata",
    age: "adult",
    skin: "#f0b98a",
    outfit: "#ef7aa1",
    sash: "#ffd36e",
    hair: "bun",
    hairColor: DARK_HAIR,
    bindi: true,
  },
  svetaketu: {
    name: "Svetaketu",
    age: "child",
    skin: "#efbc8c",
    outfit: "#ffe08a",
    sash: "#fff6e0",
    hair: "topknot",
    hairColor: "#4a2c1a",
    tilak: true,
    accessory: "book",
  },
  vandin: {
    name: "Vandin",
    age: "adult",
    skin: "#e2a777",
    outfit: "#3fa7a0",
    sash: "#d9f1fa",
    hair: "turban",
    hairColor: "#2f7f8f",
    beard: "short",
    accessory: "book",
  },
  gatekeeper: {
    name: "The gatekeeper",
    age: "adult",
    skin: "#d99b6a",
    outfit: "#d0623f",
    sash: "#f4c542",
    hair: "turban",
    hairColor: "#b84a2c",
    beard: "short",
    accessory: "spear",
  },
  apsara: {
    name: "An apsara",
    age: "adult",
    skin: "#f5c79c",
    outfit: "#b98cf0",
    sash: "#ffd6ec",
    hair: "flowers",
    hairColor: DARK_HAIR,
    bindi: true,
    accessory: "sparkle",
  },
  vyasa: {
    name: "Sage Vyasa",
    age: "elder",
    skin: "#b67a4c",
    outfit: "#f3b56b",
    sash: "#fff6e0",
    hair: "jata",
    hairColor: WHITE_HAIR,
    beard: "long",
    tilak: true,
    accessory: "book",
  },
  arjuna: {
    name: "Arjuna",
    age: "adult",
    skin: "#d9a06e",
    outfit: "#4caf6a",
    sash: "#f4c542",
    hair: "crown",
    hairColor: DARK_HAIR,
    accessory: "bow",
  },
  "old-woman": {
    name: "The old woman",
    age: "elder",
    skin: "#e7b88f",
    outfit: "#a8927a",
    sash: "#e9dcc9",
    hair: "veil",
    hairColor: "#ede3d3",
    accessory: "staff",
  },
  disa: {
    name: "Disa, goddess of the North",
    age: "adult",
    skin: "#f6d2ae",
    outfit: "#7cd3f2",
    sash: "#ffffff",
    hair: "crown",
    hairColor: "#3b3b6b",
    bindi: true,
    accessory: "sparkle",
    glow: "#bdf0ff",
  },
  sulabha: {
    name: "Sulabha the yogini",
    age: "adult",
    skin: "#e3aa7c",
    outfit: "#f08a3c",
    sash: "#fff1d6",
    hair: "bun",
    hairColor: DARK_HAIR,
    bindi: true,
    accessory: "lotus",
  },
  yajnavalkya: {
    name: "Sage Yajnavalkya",
    age: "elder",
    skin: "#e2aa7a",
    outfit: "#fbe3b5",
    sash: "#f59e2c",
    hair: "jata",
    hairColor: "#d9d4cc",
    beard: "long",
    tilak: true,
    accessory: "pot",
  },
  vadanya: {
    name: "Sage Vadanya",
    age: "elder",
    skin: "#e6ad7e",
    outfit: "#f6e7c8",
    sash: "#4fb3d9",
    hair: "jata",
    hairColor: "#e7e1d6",
    beard: "long",
    tilak: true,
    accessory: "staff",
  },
  scholar: {
    name: "A court scholar",
    age: "adult",
    skin: "#e4ab7a",
    outfit: "#e9dcc9",
    sash: "#b9465a",
    hair: "turban",
    hairColor: "#f4f1ea",
    beard: "short",
    accessory: "book",
  },
  beggar: {
    name: "Janaka as a beggar, in his dream",
    age: "adult",
    skin: "#d9a06e",
    outfit: "#a69580",
    sash: "#7d6e5c",
    hair: "topknot",
    hairColor: "#3b2416",
    beard: "short",
    accessory: "pot",
  },
  bhishma: {
    name: "Bhishma",
    age: "elder",
    skin: "#e3a978",
    outfit: "#f4f1ea",
    sash: "#e9b832",
    hair: "crown",
    hairColor: "#f6f1e7",
    beard: "long",
    accessory: "bow",
  },
  "listener-girl": {
    name: "A little girl listening",
    age: "child",
    skin: "#efbd90",
    outfit: "#ef7aa1",
    sash: "#ffd36e",
    hair: "bun",
    hairColor: "#3b2416",
    bindi: true,
  },
  student: {
    name: "A student",
    age: "child",
    skin: "#e8b285",
    outfit: "#fff3d6",
    sash: "#f59e2c",
    hair: "topknot",
    hairColor: DARK_HAIR,
    tilak: true,
    accessory: "book",
  },
};

function HairBack({ look }: { look: Look }) {
  const c = look.hairColor;
  switch (look.hair) {
    case "bun":
    case "flowers":
      return <path d="M28 56 Q26 92 34 100 L44 84 Z M92 56 Q94 92 86 100 L76 84 Z" fill={c} />;
    case "jata":
      return <path d="M27 58 Q22 96 32 104 L40 80 Z M93 58 Q98 96 88 104 L80 80 Z" fill={c} />;
    case "veil":
      return <path d="M24 60 Q20 30 60 22 Q100 30 96 60 L100 112 Q60 104 20 112 Z" fill={c} />;
    default:
      return null;
  }
}

function HairFront({ look }: { look: Look }) {
  const c = look.hairColor;
  const cap = <path d="M28 56 Q28 24 60 24 Q92 24 92 56 Q84 40 60 40 Q36 40 28 56 Z" fill={c} />;
  switch (look.hair) {
    case "topknot":
      return (
        <g>
          {cap}
          <circle cx="60" cy="20" r="8" fill={c} />
          <circle cx="60" cy="20" r="3" fill="#f59e2c" opacity="0.6" />
        </g>
      );
    case "crown":
      return (
        <g>
          {cap}
          <path d="M34 38 L38 16 L48 28 L60 8 L72 28 L82 16 L86 38 Q60 32 34 38 Z" fill="#f4c542" stroke="#d99a1e" strokeWidth="1.5" />
          <circle cx="60" cy="26" r="4" fill="#ef4d6b" />
          <circle cx="44" cy="31" r="2.2" fill="#4fb3d9" />
          <circle cx="76" cy="31" r="2.2" fill="#4fb3d9" />
        </g>
      );
    case "turban":
      return (
        <g>
          <path d="M26 52 Q22 16 60 14 Q98 16 94 52 Q80 38 60 38 Q40 38 26 52 Z" fill={c} />
          <path d="M32 40 Q60 22 88 40" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" fill="none" />
          <circle cx="60" cy="24" r="4" fill="#f4c542" />
        </g>
      );
    case "bun":
      return (
        <g>
          <circle cx="60" cy="20" r="11" fill={c} />
          {cap}
        </g>
      );
    case "flowers":
      return (
        <g>
          <circle cx="60" cy="20" r="11" fill={c} />
          {cap}
          <circle cx="47" cy="17" r="4" fill="#ffd6ec" />
          <circle cx="73" cy="17" r="4" fill="#fff6a8" />
          <circle cx="60" cy="9" r="4" fill="#ffffff" />
        </g>
      );
    case "jata":
      return (
        <g>
          {cap}
          <ellipse cx="60" cy="16" rx="11" ry="13" fill={c} />
          <path d="M53 12 Q60 6 67 12 M52 20 Q60 14 68 20" stroke="#cfc6b6" strokeWidth="1.5" fill="none" />
        </g>
      );
    case "veil":
      return <path d="M30 52 Q32 28 60 26 Q88 28 90 52 Q80 40 60 40 Q40 40 30 52 Z" fill={c} />;
  }
}

function Accessory({ look }: { look: Look }) {
  switch (look.accessory) {
    case "staff-bent":
      // A walking stick with eight little bends — a gentle nod to his name.
      return (
        <polyline
          points="98,158 94,148 100,138 94,128 100,118 94,108 100,98 94,88 98,78"
          fill="none"
          stroke="#9a6a43"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "staff":
      return <line x1="97" y1="158" x2="97" y2="78" stroke="#9a6a43" strokeWidth="4" strokeLinecap="round" />;
    case "spear":
      return (
        <g>
          <line x1="100" y1="160" x2="100" y2="50" stroke="#7a5233" strokeWidth="4" strokeLinecap="round" />
          <path d="M100 34 L107 52 L93 52 Z" fill="#c9d3dc" stroke="#8a97a3" strokeWidth="1" />
        </g>
      );
    case "book":
      return (
        <g>
          <rect x="42" y="114" width="36" height="10" rx="3" fill="#e8c27a" stroke="#b98a3e" strokeWidth="1.5" />
          <line x1="48" y1="119" x2="72" y2="119" stroke="#b98a3e" strokeWidth="1" />
        </g>
      );
    case "pot":
      return (
        <g>
          <path d="M14 126 Q14 142 24 142 Q34 142 34 126 Q34 118 24 118 Q14 118 14 126 Z" fill="#c07a3f" />
          <path d="M20 118 Q24 110 30 112" stroke="#c07a3f" strokeWidth="3" fill="none" />
        </g>
      );
    case "sparkle":
      return (
        <g fill="#ffe27a" className="anim-twinkle">
          <path d="M14 70 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" />
          <path d="M104 50 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" />
          <path d="M100 108 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" />
        </g>
      );
    case "bow":
      return (
        <g>
          <path d="M100 70 Q122 112 100 154" stroke="#9a6a43" strokeWidth="4" fill="none" strokeLinecap="round" />
          <line x1="100" y1="70" x2="100" y2="154" stroke="#e9dcc9" strokeWidth="1.5" />
        </g>
      );
    case "lotus":
      return (
        <g transform="translate(60 118)">
          <path d="M0 -12 Q7 -2 0 6 Q-7 -2 0 -12Z" fill="#ef7aa1" />
          <path d="M-12 -4 Q-2 -2 0 6 Q-10 6 -12 -4Z" fill="#f7a1bf" />
          <path d="M12 -4 Q2 -2 0 6 Q10 6 12 -4Z" fill="#f7a1bf" />
        </g>
      );
    default:
      return null;
  }
}

export function Character({
  id,
  size = 120,
  className,
  decorative = false,
  bob = true,
}: {
  id: CharacterId;
  size?: number;
  className?: string;
  decorative?: boolean;
  bob?: boolean;
}) {
  const look = LOOKS[id];
  const scale = look.age === "child" ? 0.84 : 1;
  // Scale around the feet so children stand on the same ground line as adults.
  const t = `translate(${60 * (1 - scale)} ${162 * (1 - scale)}) scale(${scale})`;
  const tilt = look.tilt ? `rotate(${look.tilt} 60 160)` : undefined;

  return (
    <svg
      viewBox="0 0 120 170"
      width={size}
      height={(size * 170) / 120}
      className={className}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : look.name}
    >
      <ellipse cx="60" cy="162" rx="30" ry="5" fill="#000" opacity="0.12" />
      <g className={bob ? "anim-breathe" : undefined}>
        <g transform={t}>
          <g transform={tilt}>
            {look.glow && <circle cx="60" cy="90" r="64" fill={look.glow} opacity="0.55" />}
            <HairBack look={look} />
            {/* legs */}
            <rect x="45" y="142" width="12" height="18" rx="6" fill={look.skin} />
            <rect x="63" y="142" width="12" height="18" rx="6" fill={look.skin} />
            {/* body */}
            <path d="M38 92 Q60 84 82 92 L92 148 Q60 158 28 148 Z" fill={look.outfit} />
            <path d="M44 92 L82 142" stroke={look.sash} strokeWidth="5" strokeLinecap="round" opacity="0.9" />
            {/* arms */}
            <path d="M40 98 Q28 110 30 124" stroke={look.outfit} strokeWidth="11" strokeLinecap="round" fill="none" />
            <path d="M80 98 Q92 110 90 124" stroke={look.outfit} strokeWidth="11" strokeLinecap="round" fill="none" />
            <circle cx="30" cy="126" r="6.5" fill={look.skin} />
            <circle cx="90" cy="126" r="6.5" fill={look.skin} />
            <Accessory look={look} />
            {/* head */}
            <circle cx="28" cy="62" r="6" fill={look.skin} />
            <circle cx="92" cy="62" r="6" fill={look.skin} />
            <circle cx="60" cy="58" r="32" fill={look.skin} />
            <HairFront look={look} />
            {/* face */}
            <g className="anim-blink">
              <ellipse cx="48" cy="61" rx="3.8" ry="4.8" fill="#3b2a1a" />
              <ellipse cx="72" cy="61" rx="3.8" ry="4.8" fill="#3b2a1a" />
              <circle cx="49.3" cy="59.3" r="1.3" fill="#fff" />
              <circle cx="73.3" cy="59.3" r="1.3" fill="#fff" />
            </g>
            <ellipse cx="41" cy="71" rx="5.5" ry="3.2" fill="#ff8fa6" opacity="0.55" />
            <ellipse cx="79" cy="71" rx="5.5" ry="3.2" fill="#ff8fa6" opacity="0.55" />
            {look.age === "elder" && (
              <path d="M40 50 Q48 46 54 50 M66 50 Q72 46 80 50" stroke={look.hairColor} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            )}
            {look.tilak && (
              <g>
                <rect x="58.5" y="40" width="3" height="9" rx="1.5" fill="#e94e3c" />
                <path d="M54 42 Q60 38 66 42" stroke="#fff8ea" strokeWidth="1.5" fill="none" opacity="0.9" />
              </g>
            )}
            {look.bindi && <circle cx="60" cy="47" r="2.3" fill="#e0314f" />}
            {look.beard === "long" && (
              <path d="M36 70 Q38 106 60 114 Q82 106 84 70 Q74 82 60 82 Q46 82 36 70 Z" fill={look.hairColor} />
            )}
            {look.beard === "short" && (
              <path d="M48 75 Q60 70 72 75 Q66 79 60 77 Q54 79 48 75 Z" fill={look.hairColor} />
            )}
            <path
              d={look.beard === "long" ? "M54 78 Q60 82 66 78" : look.beard === "short" ? "M54 80 Q60 84 66 80" : "M53 74 Q60 80 67 74"}
              stroke="#7a3b2a"
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
