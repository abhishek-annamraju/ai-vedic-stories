"use client";

import { clsx } from "clsx";
import { motion, type HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

const VARIANTS = {
  primary: "bg-saffron text-[#3a2210] shadow-[0_4px_0_#c97a14] hover:brightness-105 active:translate-y-[2px] active:shadow-[0_2px_0_#c97a14]",
  leaf: "bg-leaf text-white shadow-[0_4px_0_#2f8a4d] hover:brightness-105 active:translate-y-[2px] active:shadow-[0_2px_0_#2f8a4d]",
  soft: "bg-surface-2 text-foreground border-2 border-border hover:bg-saffron-soft",
  ghost: "text-muted hover:text-foreground hover:bg-surface-2",
} as const;

export type ButtonVariant = keyof typeof VARIANTS;

const BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2 font-display text-base font-bold transition disabled:cursor-not-allowed disabled:opacity-50";

export function Button({
  className,
  variant = "primary",
  ...props
}: HTMLMotionProps<"button"> & { variant?: ButtonVariant }) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={clsx(BASE, VARIANTS[variant], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={clsx(BASE, VARIANTS[variant], className)}>
      {children}
    </Link>
  );
}

export function Pill({ className, children, tone = "saffron" }: { className?: string; children: ReactNode; tone?: "saffron" | "leaf" | "lotus" | "river" }) {
  const tones = {
    saffron: "bg-saffron-soft text-foreground",
    leaf: "bg-leaf-soft text-foreground",
    lotus: "bg-lotus-soft text-foreground",
    river: "bg-river-soft text-foreground",
  };
  return (
    <span className={clsx("inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold", tones[tone], className)}>
      {children}
    </span>
  );
}
