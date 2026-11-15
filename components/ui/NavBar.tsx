"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

const LINKS = [
  { href: "/", label: "Home", icon: "🏡", match: (p: string) => p === "/" },
  { href: "/ashtavakra", label: "My Path", icon: "🪷", match: (p: string) => p === "/ashtavakra" || p.startsWith("/ashtavakra/stories") || p.startsWith("/ashtavakra/chapters") },
  { href: "/ashtavakra/words", label: "Words", icon: "📜", match: (p: string) => p.startsWith("/ashtavakra/words") },
  { href: "/ashtavakra/quiz", label: "Quiz", icon: "🌟", match: (p: string) => p.startsWith("/ashtavakra/quiz") },
  { href: "/settings", label: "Settings", icon: "⚙️", match: (p: string) => p.startsWith("/settings") },
];

function Diya() {
  return (
    <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden>
      <path d="M20 4 Q27 14 20 22 Q13 14 20 4Z" fill="#ffb02e" className="anim-bob" />
      <path d="M20 10 Q23 15 20 19 Q17 15 20 10Z" fill="#fff3a8" />
      <path d="M4 24 Q20 22 36 24 Q32 36 20 36 Q8 36 4 24Z" fill="#c9733a" />
      <path d="M4 24 Q20 28 36 24" stroke="#f3b56b" strokeWidth="2" fill="none" />
    </svg>
  );
}

export function NavBar() {
  const pathname = usePathname();
  return (
    <>
      <header className="sticky top-0 z-30 border-b-2 border-border bg-surface/85 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2">
          <Link href="/" className="flex items-center gap-2 rounded-xl">
            <Diya />
            <span className="font-display text-xl font-extrabold tracking-tight">
              Gurukul <span className="text-saffron">Stories</span>
            </span>
          </Link>
          <ul className="hidden items-center gap-1 sm:flex">
            {LINKS.map((l) => {
              const active = l.match(pathname);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "flex min-h-11 items-center gap-1 rounded-full px-3 font-display font-bold",
                      active ? "bg-saffron-soft text-foreground" : "text-muted hover:bg-surface-2 hover:text-foreground"
                    )}
                  >
                    <span aria-hidden>{l.icon}</span> {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
      {/* Thumb-friendly tab bar on phones */}
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden">
        <ul className="grid grid-cols-5">
          {LINKS.map((l) => {
            const active = l.match(pathname);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "flex min-h-14 flex-col items-center justify-center text-[11px] font-bold",
                    active ? "text-foreground" : "text-muted"
                  )}
                >
                  <span aria-hidden className={clsx("text-xl transition-transform", active && "scale-125")}>
                    {l.icon}
                  </span>
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
