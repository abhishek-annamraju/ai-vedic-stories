import type { Metadata, Viewport } from "next";
import { Baloo_2, Baloo_Tammudu_2, Fraunces, Lora, Nunito } from "next/font/google";
import { NavBar } from "@/components/ui/NavBar";
import { ForestBackdrop } from "@/components/scene/ForestBackdrop";
import { SettingsSync, SETTINGS_INIT } from "@/components/ui/SettingsSync";
import { Celebration } from "@/components/ui/Celebration";
import { PageTransition } from "@/components/ui/PageTransition";
import { AskGrandpa } from "@/components/chat/AskGrandpa";
import { Footer } from "@/components/ui/Footer";
import { AccountSync } from "@/components/account/AccountSync";
import { WelcomeGate } from "@/components/account/WelcomeGate";
import "./globals.css";

const display = Baloo_2({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700", "800"] });
const body = Nunito({ variable: "--font-body", subsets: ["latin", "latin-ext"] });
// Storybook serifs for the parchment story cards.
const storyTitle = Fraunces({ variable: "--font-story-title", subsets: ["latin"], weight: ["600", "700"] });
const storyText = Lora({ variable: "--font-story", subsets: ["latin", "latin-ext"] });
// Telugu stories: the Telugu member of the Baloo family the app already uses. Loaded only when Telugu is on.
const telugu = Baloo_Tammudu_2({ variable: "--font-telugu", subsets: ["telugu"], weight: ["400", "500", "700"], preload: false });

export const metadata: Metadata = {
  title: "Grandpa’s Story Bag — Vedic stories for little learners",
  description:
    "Grandpa opens his story bag: animated, kid-friendly Vedic stories and teachings, starting with the Ashtavakra Gita — a boy sage, a wise king, and the question “Who am I?”",
};

export const viewport: Viewport = {
  themeColor: "#14193a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="night" data-lang="te"
      className={`${display.variable} ${body.variable} ${storyTitle.variable} ${storyText.variable} ${telugu.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SETTINGS_INIT }} />
      </head>
      <body className="flex min-h-full flex-col font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2">
          Skip to content
        </a>
        <ForestBackdrop />
        <SettingsSync />
        <AccountSync />
        <NavBar />
        <main id="main" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <Celebration />
        <AskGrandpa />
        <WelcomeGate />
      </body>
    </html>
  );
}
