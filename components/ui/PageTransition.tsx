"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useHasMounted } from "@/lib/useHasMounted";

/**
 * Fades pages in on client-side navigation. Critically, the content must NEVER be hidden by the enter
 * animation on the initial load: framer-motion writes `initial` into the SSR markup, so a page that
 * starts at opacity 0 stays invisible if the animation never runs (JS not yet hydrated, or the OS has
 * "reduce motion" enabled and the transition is skipped). To avoid that blank-page failure, the first
 * render (SSR + first client render) starts already-visible; only later route changes animate in.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const mounted = useHasMounted();
  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        key={pathname}
        initial={mounted ? { opacity: 0, y: 10 } : false}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
