"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { isStoryScreen } from "@/lib/routes";

export function Footer() {
  const pathname = usePathname();
  if (isStoryScreen(pathname)) return null;
  return (
    <footer className="mx-auto mb-24 mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 text-sm font-bold text-muted sm:mb-6">
      <span className="flex items-center gap-1 rounded-full bg-surface/85 py-1 pl-1 pr-3 backdrop-blur-sm">
        <Grandpa mood="blow-kiss" size={36} decorative />
        Made with love for little learners
      </span>
      <Link href="/grandpa" className="rounded-full bg-surface/85 px-3 py-2 underline backdrop-blur-sm">
        Grandpa’s sticker book
      </Link>
      <Link href="/about" className="rounded-full bg-surface/85 px-3 py-2 underline backdrop-blur-sm">
        For grown-ups
      </Link>
    </footer>
  );
}
