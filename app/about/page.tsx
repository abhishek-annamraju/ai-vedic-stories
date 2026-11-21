import { BOOKS, FREE_TEXTS, STORIES, UNCERTAINTIES, UNCERTAINTIES_TE, SOURCE_KIND_LABEL, RICHARDS_TODO } from "@/lib/content/ashtavakra";
import { STORIES_TE } from "@/lib/content/ashtavakra/stories.te";
import { UPANISHAD_STORIES } from "@/lib/content/upanishads/stories";
import { UPANISHAD_STORIES_TE } from "@/lib/content/upanishads/stories.te";
import { T } from "@/components/ui/T";

import { Grandpa, GrandpaSays } from "@/components/grandpa/Grandpa";
import type { GrandpaMood } from "@/lib/grandpa";

function H2({ mood, children }: { mood: GrandpaMood; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 font-display text-xl font-extrabold">
      <Grandpa mood={mood} size={52} decorative /> {children}
    </h2>
  );
}

export const metadata = { title: "For grown-ups — Grandpa’s Story Bag" };

function SourceList({ items }: { items: { label: string; url?: string }[] }) {
  return (
    <ul className="mt-2 list-disc space-y-1 pl-5">
      {items.map((s) => (
        <li key={s.label}>
          {s.url ? (
            <a href={s.url} target="_blank" rel="noreferrer" className="underline">
              {s.label}
            </a>
          ) : (
            s.label
          )}
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-6">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
        📚 <T en="For parents & teachers" te="తల్లిదండ్రులకు, టీచర్లకు" />
      </h1>
      <GrandpaSays mood="namaste" tone="saffron">
        <T
          en="Namaste! Here’s how the story bag works, where every story comes from, and how Ask Grandpa keeps children safe."
          te="నమస్తే! కథల సంచి ఎలా పనిచేస్తుందో, ప్రతి కథ ఎక్కడి నుంచి వచ్చిందో, “తాతయ్యను అడుగు” పిల్లల్ని ఎలా సురక్షితంగా ఉంచుతుందో ఇక్కడ చూడండి."
        />
      </GrandpaSays>

      <section className="card p-5">
        <H2 mood="teaching">
          <T en="How the stories are told" te="కథలు ఎలా చెబుతాం" />
        </H2>
        <p className="mt-2">
          <T
            en="Grandpa tells each story as a deck of storybook cards, one moment per card, with his face changing to match the moment. Each story ends with one gentle question and the story’s moral. The 20 chapters of the Ashtavakra Gita are told the same way: where we are, the big idea, the key verses in plain words, a picture to play with, one question and one small thing to try. Reaching “The End” blooms a lotus on the path. Nothing is locked, and there are no points, quizzes or streaks."
            te="తాతయ్య ప్రతి కథనూ కథల కార్డుల్లా చెబుతాడు — ఒక్కో కార్డులో ఒక్కో క్షణం, ఆ క్షణానికి తగ్గట్టు ఆయన ముఖం మారుతుంది. ప్రతి కథ ఒక చిన్న ప్రశ్నతో, కథలోని నీతితో ముగుస్తుంది. అష్టావక్ర గీతలోని 20 అధ్యాయాలు కూడా అలాగే: మనం ఎక్కడున్నాం, పెద్ద ఆలోచన, ముఖ్యమైన శ్లోకాలు సులువైన మాటల్లో, ఆడుకునే ఒక బొమ్మ, ఒక ప్రశ్న, చేసి చూడాల్సిన ఒక చిన్న పని. “శుభం” వరకు చేరితే దారిలో ఒక తామర పువ్వు పూస్తుంది. ఏదీ తాళం వేసి ఉండదు; పాయింట్లు, క్విజ్‌లు, స్ట్రీక్‌లు ఏవీ లేవు."
          />
        </p>
        <p className="mt-2">
          <T
            md
            en="**Two languages.** The stories and chapters can be read in English or Telugu (the switch is on every story). The Telugu is our own simple retelling of the same English text, card for card. The app’s buttons stay in English."
            te="**రెండు భాషలు.** కథలనూ అధ్యాయాలనూ ఇంగ్లీష్‌లో గానీ తెలుగులో గానీ చదవొచ్చు (ప్రతి కథ మీదా మార్చుకునే బటన్ ఉంది). తెలుగు మా సొంత సులువైన తిరిగి చెప్పడం — ఇంగ్లీష్ కథకు కార్డు కార్డుకూ సరిపోతుంది. యాప్ బటన్లు మాత్రం ఇంగ్లీష్‌లోనే ఉంటాయి."
          />
        </p>
        <p className="mt-2">
          <T
            md
            en="**Grandpa’s voice is AI-generated.** “Read to me” plays recordings made once with OpenAI’s text-to-speech, directed to sound like a warm Indian grandfather (and a Telugu thatayya for the Telugu stories). No child’s voice or data is ever sent anywhere."
            te="**తాతయ్య గొంతు AI తో తయారైంది.** “Read to me” నొక్కితే, OpenAI టెక్స్ట్-టు-స్పీచ్‌తో ఒక్కసారి రికార్డ్ చేసిన గొంతు వినిపిస్తుంది — ఆప్యాయత నిండిన భారతీయ తాతయ్యలా (తెలుగు కథలకు తెలుగు తాతయ్యలా). పిల్లల గొంతు గానీ, వివరాలు గానీ ఎక్కడికీ పంపం."
          />
        </p>
      </section>

      <section className="card p-5">
        <H2 mood="safe-shield">
          <T en="Saving progress: what we store" te="ప్రోగ్రెస్ దాచడం: మేం ఏం దాచుకుంటాం" />
        </H2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            <T
              en="Children pick a made-up, one-word story name like “Laddoo”. Typing that name on any device opens their story bag."
              te="పిల్లలు “Laddoo” లాంటి ఒక్క మాట కల్పిత కథల పేరు పెట్టుకుంటారు. ఏ ఫోన్‌లో ఆ పేరు టైప్ చేసినా వాళ్ళ కథల సంచి తెరుచుకుంటుంది."
            />
          </li>
          <li>
            <T
              en="We store only that story name and which stories are finished. There are no passwords or codes to forget."
              te="ఆ కథల పేరు, ఏ కథలు పూర్తయ్యాయో — ఇవి మాత్రమే దాచుకుంటాం. మర్చిపోయే పాస్‌వర్డ్‌లు, కోడ్‌లు ఏవీ లేవు."
            />
          </li>
          <li>
            <T
              en="No real names, emails, ages or phone numbers: names that look like a real person’s name, a phone number or an email are refused."
              te="అసలు పేర్లు, ఈమెయిల్స్, వయసు, ఫోన్ నంబర్లు ఏవీ వద్దు: నిజమైన మనిషి పేరులా, ఫోన్ నంబర్‌లా, ఈమెయిల్‌లా కనిపించే పేర్లను ఒప్పుకోం."
            />
          </li>
          <li>
            <T
              en="Anyone who knows a story name can open that story bag, so keep it a little secret, like a family nickname."
              te="కథల పేరు తెలిసిన ఎవరైనా ఆ సంచిని తెరవగలరు, కాబట్టి దాన్ని ఇంట్లో పిలుచుకునే ముద్దు పేరులా కొంచెం రహస్యంగా ఉంచండి."
            />
          </li>
        </ul>
      </section>

      <section className="card p-5">
        <H2 mood="listening">
          <T en="Ask Grandpa: how the chat keeps children safe" te="తాతయ్యను అడుగు: చాట్ పిల్లల్ని ఎలా సురక్షితంగా ఉంచుతుంది" />
        </H2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            <T
              en="Grandpa only answers questions about the stories, characters and teachings in this app. Anything else gets a fixed, friendly “that’s not in my story bag” reply — the AI’s own words are only shown for story questions."
              te="ఈ యాప్‌లోని కథలు, పాత్రలు, బోధల గురించిన ప్రశ్నలకు మాత్రమే తాతయ్య జవాబిస్తాడు. మిగతా వాటికి ముందే రాసి పెట్టిన “అది నా కథల సంచిలో లేదు” అనే జవాబు వస్తుంది — AI సొంత మాటలు కథల ప్రశ్నలకు మాత్రమే కనిపిస్తాయి."
            />
          </li>
          <li>
            <T
              en="Names, ages, schools, addresses, phone numbers, emails and links — in English or Telugu — are caught in the browser and on the server, and are never sent to the AI."
              te="పేర్లు, వయసు, స్కూళ్ళు, అడ్రస్‌లు, ఫోన్ నంబర్లు, ఈమెయిల్స్, లింకులు — ఇంగ్లీష్‌లో అయినా తెలుగులో అయినా — బ్రౌజర్‌లోనూ సర్వర్‌లోనూ పట్టుకుంటాం, AI కి ఎప్పుడూ పంపం."
            />
          </li>
          <li>
            <T
              en="If a child seems sad, scared or unsafe, Grandpa gently suggests talking to a trusted grown-up."
              te="పిల్లలు బాధగా, భయంగా, ప్రమాదంలో ఉన్నట్టు అనిపిస్తే, నమ్మకమైన పెద్దవాళ్ళతో మాట్లాడమని తాతయ్య మెల్లగా చెబుతాడు."
            />
          </li>
          <li>
            <T
              en="Answers are grounded in the app’s own story text and checked again before they’re shown. In Telugu mode Grandpa answers in Telugu."
              te="జవాబులు యాప్‌లోని కథల ఆధారంగానే ఉంటాయి, చూపించే ముందు మళ్ళీ తనిఖీ చేస్తాం. తెలుగులో చదువుతుంటే తాతయ్య తెలుగులోనే జవాబిస్తాడు."
            />
          </li>
          <li>
            <T
              en="Chats are never stored and questions are never logged. Closing the chat window forgets it."
              te="చాట్‌లను ఎక్కడా దాచం, ప్రశ్నలను ఎక్కడా రాసుకోం. చాట్ కిటికీ మూసేస్తే అంతా మర్చిపోతుంది."
            />
          </li>
        </ul>
      </section>

      <section className="card p-5">
        <H2 mood="scroll">
          <T en="Translations & honesty about sources" te="అనువాదాలు, మూలాల గురించి నిజాయితీ" />
        </H2>
        <p className="mt-2">
          <T
            en={`Every key verse is shown in our own plain-English paraphrase (and our Telugu retelling of it). Where we have it, John Richards’ public-domain wording is shown underneath; no other translation is quoted. All stories are retold in original plain English. Every story shows where it comes from, and later teaching tales are labelled “${SOURCE_KIND_LABEL["later-tradition"]}”.`}
            te="ప్రతి ముఖ్యమైన శ్లోకాన్నీ మా సొంత సులువైన ఇంగ్లీష్ మాటల్లో (దాని తెలుగు రూపంతో) చూపిస్తాం. మా దగ్గర ఉన్న చోట, జాన్ రిచర్డ్స్ అందరికీ అందుబాటులో ఉన్న అనువాదాన్ని కింద చూపిస్తాం; వేరే ఏ అనువాదాన్నీ ఉటంకించం. కథలన్నీ మా సొంత మాటల్లో తిరిగి చెప్పినవే. ప్రతి కథ ఎక్కడి నుంచి వచ్చిందో చూపిస్తాం; తర్వాతి కాలపు బోధ కథలకు “తర్వాతి కాలపు బోధ కథ — మహాభారతంలో లేదు” అని గుర్తు పెడతాం."
          />
        </p>
        <p className="mt-2 text-sm text-muted">
          <T
            en={`Still to add (Richards’ wording, once it can be fetched from the source): verses ${RICHARDS_TODO.join(", ")}.`}
            te={`ఇంకా చేర్చాల్సినవి (మూలం నుంచి తెచ్చుకోగలిగాక రిచర్డ్స్ మాటలు): శ్లోకాలు ${RICHARDS_TODO.join(", ")}.`}
          />
        </p>
        <ul className="mt-3 grid gap-1 text-sm">
          {STORIES.map((s) => {
            const te = STORIES_TE.find((t) => t.id === s.id);
            return (
              <li key={s.id}>
                <T md en={`**${s.title}** — ${s.sourceBadge}`} te={te ? `**${te.title}** — ${te.sourceBadge}` : `**${s.title}** — ${s.sourceBadge}`} />
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card p-5">
        <H2 mood="telescope">
          <T en="The Upanishad stories" te="ఉపనిషత్తుల కథలు" />
        </H2>
        <p className="mt-2">
          <T
            en="57 stories retold in original plain English from the Upanishads, in a beginner’s order. Stories U01–U42 come from the principal Upanishads; check them against Max Müller (Sacred Books of the East, vols 1 and 15) or Hume. Stories U43–U57 come from minor Upanishads, which are later texts (many medieval) and are labelled “Minor Upanishad — later text”; a few of their details are still to be checked against a translation (Aiyar, the Adyar Library, Olivelle). Delicate parts (caste, old customs, a death) are told gently, as history."
            te="ఉపనిషత్తుల నుండి 57 కథలు, మా సొంత సులువైన మాటల్లో, మొదలుపెట్టేవాళ్ళకు అనువైన వరుసలో. U01–U42 కథలు ముఖ్య ఉపనిషత్తుల నుండి వచ్చాయి; వాటిని మాక్స్ ముల్లర్ (సేక్రెడ్ బుక్స్ ఆఫ్ ది ఈస్ట్, 1, 15 సంపుటాలు) లేదా హ్యూమ్ అనువాదాలతో పోల్చి చూడొచ్చు. U43–U57 కథలు చిన్న ఉపనిషత్తుల నుండి — ఇవి తర్వాతి కాలపు గ్రంథాలు (చాలావరకు మధ్యయుగానివి), వాటికి “చిన్న ఉపనిషత్తు — తర్వాతి కాలపు గ్రంథం” అని గుర్తు పెట్టాం; వాటిలో కొన్ని వివరాలను ఇంకా అనువాదాలతో (అయ్యర్, అడయార్ లైబ్రరీ, ఒలివెల్) పోల్చి చూడాలి. సున్నితమైన విషయాలను (కులం, పాత ఆచారాలు, ఒక మరణం) మెల్లగా, చరిత్రగా చెబుతాం."
          />
        </p>
        <ul className="mt-3 grid gap-1 text-sm">
          {UPANISHAD_STORIES.map((s, i) => {
            const te = UPANISHAD_STORIES_TE.find((t) => t.id === s.id);
            const n = `U${String(i + 1).padStart(2, "0")}`;
            return (
              <li key={s.id}>
                <T md en={`${n} **${s.title}** — ${s.sourceBadge}`} te={te ? `${n} **${te.title}** — ${te.sourceBadge}` : `${n} **${s.title}** — ${s.sourceBadge}`} />
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card p-5">
        <H2 mood="daydream">
          <T en="What scholars aren’t sure about" te="పండితులకే సరిగ్గా తెలియని విషయాలు" />
        </H2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {UNCERTAINTIES.map((u, i) => (
            <li key={u}>
              <T en={u} te={UNCERTAINTIES_TE[i] ?? u} />
            </li>
          ))}
        </ul>
      </section>

      <section className="card p-5">
        <H2 mood="globe">
          <T en="Read the text" te="మూల గ్రంథం చదవండి" />
        </H2>
        <SourceList items={FREE_TEXTS} />
        <h3 className="mt-4 font-display text-lg font-bold">
          <T en="Books for further reading" te="ఇంకా చదవడానికి పుస్తకాలు" />
        </h3>
        <SourceList items={BOOKS} />
      </section>
    </div>
  );
}
