import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { NavBar } from "@/components/ui/NavBar";
import { ForestBackdrop } from "@/components/scene/ForestBackdrop";
import { SettingsSync, SETTINGS_INIT } from "@/components/ui/SettingsSync";
import { Celebration } from "@/components/ui/Celebration";
import { PageTransition } from "@/components/ui/PageTransition";
import "./globals.css";

const display = Baloo_2({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700", "800"] });
const body = Nunito({ variable: "--font-body", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Gurukul Stories — Vedic wisdom for little learners",
  description:
    "Animated, kid-friendly retellings of Vedic stories and teachings, starting with the Ashtavakra Gita: a boy sage, a wise king, and the question “Who am I?”",
};

export const viewport: Viewport = {
  themeColor: "#f59e2c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SETTINGS_INIT }} />
      </head>
      <body className="flex min-h-full flex-col font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2">
          Skip to content
        </a>
        <ForestBackdrop />
        <SettingsSync />
        <NavBar />
        <main id="main" className="flex-1 pb-24 sm:pb-10">
          <PageTransition>{children}</PageTransition>
        </main>
        <Celebration />
      </body>
    </html>
  );
}
