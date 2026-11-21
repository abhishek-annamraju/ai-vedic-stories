import Link from "next/link";
import { COLLECTIONS } from "@/lib/content/collections";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { ButtonLink } from "@/components/ui/Button";
import { TimeOfDayGreeting } from "@/components/grandpa/TimeOfDayGreeting";
import { AskGrandpaButton } from "@/components/chat/AskGrandpaButton";
import type { GrandpaMood } from "@/lib/grandpa";
import { T } from "@/components/ui/T";
import { PATH_HREF } from "@/lib/routes";
import { UPANISHAD_PLAN } from "@/lib/content/upanishads/plan";

const HOW: { mood: GrandpaMood; title: string; text: string; te: [string, string] }[] = [
  { mood: "big-book", title: "Listen to a story", text: "Grandpa reads it page by page, with pictures.", te: ["కథ విను", "తాతయ్య ఒక్కో పేజీ బొమ్మలతో చదివి వినిపిస్తాడు."] },
  { mood: "pondering-idea", title: "Watch Grandpa’s face", text: "He gasps, giggles and cheers with every moment.", te: ["తాతయ్య ముఖం చూడు", "ప్రతి క్షణానికీ ఆశ్చర్యపోతాడు, కిసుక్కున నవ్వుతాడు, చప్పట్లు కొడతాడు."] },
  { mood: "heart-hands", title: "Bloom a lotus", text: "Every story you finish blooms on your path.", te: ["తామర పూయించు", "నువ్వు పూర్తి చేసిన ప్రతి కథ నీ దారిలో తామర పువ్వై పూస్తుంది."] },
];

const COMING: { mood: GrandpaMood; label: string; te: string }[] = [
  { mood: "tale-archer", label: "an archer’s tale", te: "ఒక విలుకాడి కథ" },
  { mood: "tale-flute", label: "a flute player’s tale", te: "వేణువు ఊదేవాడి కథ" },
  { mood: "tale-leap", label: "a mighty leap", te: "ఒక పెద్ద గెంతు" },
  { mood: "tale-tenheads", label: "a ten-headed king", te: "పది తలల రాజు" },
  { mood: "temple-dream", label: "old temple tales", te: "పాత గుడుల కథలు" },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <section className="card relative overflow-hidden p-6 sm:p-10">
        <div className="grid items-center gap-6 sm:grid-cols-[1.2fr_1fr]">
          <div>
            <TimeOfDayGreeting />
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              <T md en="Grandpa’s **Story Bag**" te="తాతయ్య **కథల సంచి**" />
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              <T
                en="Come, sit close! Every evening Grandpa opens his old cloth bag and pulls out a story — of wise sages, clever children and kind kings — with a big secret hidden inside."
                te="రా, దగ్గరగా కూర్చో! రోజూ సాయంత్రం తాతయ్య తన పాత గుడ్డ సంచి తెరిచి ఒక కథ బయటకు తీస్తాడు — తెలివైన ఋషుల కథలు, చురుకైన పిల్లల కథలు, మంచి రాజుల కథలు. ప్రతి కథలోనూ ఒక పెద్ద రహస్యం దాగి ఉంటుంది."
              />
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={PATH_HREF}>🎒 Open the story bag</ButtonLink>
              <AskGrandpaButton />
            </div>
          </div>
          <div className="flex justify-center">
            <Grandpa mood="with-kids" size={300} priority />
          </div>
        </div>
      </section>

      <section aria-labelledby="how" className="mt-8">
        <h2 id="how" className="sr-only">
          <T en="How it works" te="ఇది ఎలా ఉంటుంది" />
        </h2>
        <ol className="grid gap-3 sm:grid-cols-3">
          {HOW.map((h, i) => (
            <li key={h.title} className="card flex items-center gap-3 p-4">
              <Grandpa mood={h.mood} size={72} decorative />
              <div>
                <p className="font-display text-lg font-extrabold">
                  {i + 1}. <T en={h.title} te={h.te[0]} />
                </p>
                <p className="text-sm text-muted">
                  <T en={h.text} te={h.te[1]} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <h2 className="mt-10 inline-block rounded-full bg-surface/85 px-4 py-1 font-display text-2xl font-extrabold backdrop-blur-sm">
        🎒 <T en="What’s in the bag?" te="సంచిలో ఏముంది?" />
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {COLLECTIONS.filter((c) => c.available).map((c) => (
          <Link key={c.slug} href={PATH_HREF} className="card group flex items-center gap-4 p-5 transition hover:-translate-y-1">
            <Grandpa mood="story-magic" size={96} decorative />
            <div>
              <h3 className="font-display text-2xl font-extrabold group-hover:underline">
                <T en={c.title} te={c.te?.title ?? c.title} />
              </h3>
              <p className="font-bold text-saffron">
                <T en={c.subtitle} te={c.te?.subtitle ?? c.subtitle} />
              </p>
              <p className="mt-1 text-muted">
                <T en={c.blurb} te={c.te?.blurb ?? c.blurb} />
              </p>
            </div>
          </Link>
        ))}
        {COLLECTIONS.filter((c) => !c.available).map((c) => (
          <section key={c.slug} aria-labelledby={`next-${c.slug}`} className="card p-5">
            <div className="flex items-center gap-4">
              <Grandpa mood="telescope" size={96} decorative />
              <div>
                <p className="inline-block rounded-full bg-saffron-soft px-3 py-0.5 text-sm font-extrabold">
                  <T en="Coming next" te="తర్వాత వచ్చేవి" />
                </p>
                <h3 id={`next-${c.slug}`} className="mt-1 font-display text-2xl font-extrabold">
                  <T en={c.title} te={c.te?.title ?? c.title} />
                </h3>
                <p className="font-bold text-saffron">
                  <T en={c.subtitle} te={c.te?.subtitle ?? c.subtitle} />
                </p>
              </div>
            </div>
            <p className="mt-2 text-muted">
              <T en={c.blurb} te={c.te?.blurb ?? c.blurb} />
            </p>
            {c.slug === "upanishads" && (
              <>
                <p className="mt-3 font-display font-bold">
                  <T en="Grandpa is getting these ready:" te="తాతయ్య వీటిని సిద్ధం చేస్తున్నాడు:" />
                </p>
                <ol className="mt-1 space-y-0.5 text-sm">
                  {UPANISHAD_PLAN.slice(0, 6).map((s) => (
                    <li key={s.n}>
                      <span aria-hidden>📜 </span>
                      <T en={s.title} te={s.te.title} />
                    </li>
                  ))}
                  <li className="text-muted">
                    <T en={`…and ${UPANISHAD_PLAN.length - 6} more`} te={`…ఇంకా ${UPANISHAD_PLAN.length - 6} కథలు`} />
                  </li>
                </ol>
              </>
            )}
          </section>
        ))}
        <div className="card border-dashed p-5">
          <h3 className="font-display text-xl font-extrabold">
            <T en="More stories coming soon" te="ఇంకా కథలు త్వరలో వస్తున్నాయి" />
          </h3>
          <p className="text-muted">
            <T en="Grandpa is already dreaming up the next stories for his bag…" te="తాతయ్య తన సంచి కోసం తర్వాతి కథల గురించి ఇప్పటికే కలలు కంటున్నాడు…" />
          </p>
          <ul className="mt-3 flex flex-wrap gap-1" aria-label="Stories Grandpa is dreaming about">
            {COMING.map((c) => (
              <li key={c.mood}>
                <Grandpa mood={c.mood} size={64} />
                <span className="sr-only">
                  <T en={c.label} te={c.te} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
