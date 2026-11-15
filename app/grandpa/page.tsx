import { StickerBook } from "@/components/grandpa/StickerBook";

export const metadata = { title: "Grandpa’s sticker book — Grandpa’s Story Bag" };

export default function StickerBookPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">📒 Grandpa’s sticker book</h1>
      <StickerBook />
    </div>
  );
}
