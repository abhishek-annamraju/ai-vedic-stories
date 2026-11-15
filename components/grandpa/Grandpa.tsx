import Image from "next/image";
import { clsx } from "clsx";
import type { ReactNode } from "react";
import { GRANDPA, type GrandpaMood } from "@/lib/grandpa";

/** One Grandpa sticker. Pass `decorative` when the text next to it already says what he's doing. */
export function Grandpa({
  mood,
  size = 96,
  className,
  decorative = false,
  priority = false,
}: {
  mood: GrandpaMood;
  size?: number;
  className?: string;
  decorative?: boolean;
  priority?: boolean;
}) {
  const g = GRANDPA[mood];
  return (
    <Image
      src={g.src}
      alt={decorative ? "" : g.label}
      width={size}
      height={size}
      priority={priority}
      draggable={false}
      className={clsx("shrink-0 select-none object-contain drop-shadow-sm", className)}
      style={{ width: size, height: size }}
    />
  );
}

/** Grandpa with a speech bubble — for short narration lines. */
export function GrandpaSays({
  mood,
  children,
  size = 72,
  className,
  tone = "surface",
}: {
  mood: GrandpaMood;
  children: ReactNode;
  size?: number;
  className?: string;
  tone?: "surface" | "saffron" | "leaf";
}) {
  const bubble = { surface: "bg-surface", saffron: "bg-saffron-soft", leaf: "bg-leaf-soft" }[tone];
  return (
    <div className={clsx("flex items-end gap-2", className)}>
      <Grandpa mood={mood} size={size} decorative />
      <div className={clsx("relative mb-2 rounded-2xl rounded-bl-sm border-2 border-border px-3 py-2 font-display font-bold leading-snug", bubble)}>
        <span className="sr-only">Grandpa says: </span>
        {children}
      </div>
    </div>
  );
}
