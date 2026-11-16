"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { LanguageToggle } from "./LanguageToggle";

const LINKS = [
  { href: "/", label: "Home", icon: "🏡", match: (p: string) => p === "/" },
  { href: "/ashtavakra", label: "My Path", icon: "🪷", match: (p: string) => p === "/ashtavakra" || p.startsWith("/ashtavakra/stories") || p.startsWith("/ashtavakra/chapters") },
  { href: "/me", label: "Me", icon: "🎒", match: (p: string) => p.startsWith("/me") },
  { href: "/settings", label: "Settings", icon: "⚙️", match: (p: string) => p.startsWith("/settings") },
];

export function NavBar() {
  const pathname = usePathname();
  return (
    <>
      <header className="sticky top-0 z-30 border-b-2 border-border bg-surface/85 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2">
          <Link href="/" className="flex items-center gap-2 rounded-xl">
            <Grandpa mood="portrait" size={40} decorative priority />
            <span className="font-display text-xl font-extrabold leading-none tracking-tight">
              Grandpa’s <span className="text-saffron">Story Bag</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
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
          <LanguageToggle />
          </div>
        </nav>
      </header>
      {/* Thumb-friendly tab bar on phones */}
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden">
        <ul className="grid grid-cols-4">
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
