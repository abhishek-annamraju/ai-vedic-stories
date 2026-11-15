import type { Chapter } from "../types";

/**
 * The 20 chapters of the Ashtavakra Gita (298 verses).
 *
 * - Titles follow Nityaswarupananda.
 * - `translation` fields are John Richards' public-domain English, quoted exactly. Where only part of a
 *   verse is quoted, the quote ends with "…". Never paste other modern translations here.
 * - Speakers follow the Sanskrit text (janaka uvāca for chapters 4 and 6), with an "editions differ" note.
 * - Analogies, reflections and practices are draft kid-friendly versions (`draft: true`) until the
 *   full per-chapter content arrives.
 */
const EDITIONS_NOTE =
  "Editions differ: the Sanskrit text and Chinmayananda give this chapter to Janaka; Richards’ English version and Nityaswarupananda give it to Ashtavakra. We follow the Sanskrit.";

export const CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: "Instruction on Self-Realization",
    kidTitle: "Three Big Questions",
    speaker: "Ashtavakra",
    speakerNote: "Janaka asks the questions in verse 1.1; Ashtavakra answers in verses 1.2–20.",
    verseCount: 20,
    context:
      "King Janaka sits before young Ashtavakra and asks three huge questions: How do I gain knowledge? How do I become free? How do I stop clinging to things?",
    overview:
      "Ashtavakra’s answer is surprising. You are not the earth, water, fire, air or space your body is made of. You are the one who watches all of it — the witness. And how you see yourself matters a lot!",
    keyVerses: [
      {
        ref: "1.11",
        speaker: "Ashtavakra",
        translation: "If one thinks of oneself as free, one is free…",
        gloss: "What you believe about yourself shapes who you become. Think “I am free” — and you start to be!",
        sanskritIAST:
          "muktābhimānī mukto hi baddho baddhābhimāny api | kiṃvadantīha satyeyaṃ yā matiḥ sā gatir bhavet",
      },
      {
        ref: "1.15",
        speaker: "Ashtavakra",
        translation: "The cause of your bondage is that you are still resorting to stilling the mind.",
        gloss:
          "Trying very hard to be calm, while thinking “Look at me, I’m being calm!”, can itself get in the way. You are already peaceful underneath.",
        sanskritIAST:
          "niḥsaṅgo niṣkriyo ’si tvaṃ svaprakāśo nirañjanaḥ | ayam eva hi te bandhaḥ samādhim anutiṣṭhasi",
      },
    ],
    analogy: {
      title: "The puppet show and the watcher",
      text: "Puppets dance, fight and fall on the stage. The scenes keep changing — but the one watching the show stays the same. Ashtavakra says you are the watcher.",
      visual: { kind: "witness" },
    },
    reflection: {
      question: "Right now you can see this screen, hear sounds and feel your breath. Who is noticing all of these?",
      reveal: "You are! The sights and sounds keep changing, but the one who notices stays. That noticer is what Ashtavakra calls the witness.",
    },
    practice: {
      title: "Be the watcher",
      steps: [
        "Sit comfortably and close your eyes.",
        "Notice three sounds around you.",
        "Now notice: the sounds come and go, but you — the listener — are still here.",
      ],
    },
    commentatorNotes: [
      "Swami Chinmayananda reads verse 1.15 as a warning against the meditator’s feeling of “I am doing this” — not as a warning against meditating.",
    ],
    draft: true,
  },
  {
    number: 2,
    title: "Joy of Self-Realization",
    kidTitle: "How Wonderful I Am!",
    speaker: "Janaka",
    verseCount: 25,
    context: "Janaka has listened to Ashtavakra — and suddenly he understands! He bursts out in joy and wonder.",
    overview:
      "Janaka sees that he was confused for so long. Like waves are only water, everything he sees is part of the one Self. He feels so amazed that he says, “How wonderful I am!”",
    keyVerses: [
      {
        ref: "2.1",
        speaker: "Janaka",
        translation: "All this time I have been afflicted by delusion.",
        gloss: "Janaka realises he was mixed up — like someone who wakes up and laughs at a silly dream.",
        sanskritIAST:
          "aho nirañjanaḥ śānto bodho ’haṃ prakṛteḥ paraḥ | etāvantam ahaṃ kālaṃ mohenaiva viḍambitaḥ",
      },
      {
        ref: "2.22",
        speaker: "Janaka",
        translation: "It was my thirst for living that was my bondage.",
        gloss: "Always wanting more and more was the rope that tied him up.",
      },
    ],
    analogy: {
      title: "Waves are only water",
      text: "A wave rises, crashes and disappears — but it was water all along. Janaka sees that all the things of the world are like waves on one big ocean.",
      visual: { kind: "wave" },
    },
    reflection: {
      question: "If a wave could think, it might be scared of crashing on the shore. What would you tell it?",
      reveal: "“Don’t worry — you are the ocean! When you crash, you just go back to being the whole sea.”",
    },
    practice: {
      title: "Wonder walk",
      steps: [
        "Look around and find three beautiful things.",
        "For each one, whisper “How wonderful!”",
        "Notice that the wonder you feel is coming from inside you.",
      ],
    },
    draft: true,
  },
  {
    number: 3,
    title: "Test of Self-Realization",
    kidTitle: "The Teacher’s Test",
    speaker: "Ashtavakra",
    verseCount: 14,
    context: "Janaka is full of joy. But a good teacher checks: is this real, or just excitement?",
    overview:
      "Ashtavakra asks: if you really know you are complete, why do you still run around wanting things? A wise person isn’t puffed up by praise or crushed by blame.",
    keyVerses: [
      {
        ref: "3.3",
        speaker: "Ashtavakra",
        translation: "…why run around like someone in need?",
        gloss: "If you already have the treasure inside you, why keep chasing after more?",
      },
    ],
    analogy: {
      title: "Praise and blame are passing clouds",
      text: "Nice words and mean words float by like clouds. The sky doesn’t get bigger when a pretty cloud comes, or smaller when a grey one does.",
      visual: { kind: "clouds", labels: ["Great job!", "You’re silly", "Amazing!", "Not good enough"], settled: "The sky stays the same." },
    },
    reflection: {
      question: "Someone says “You’re the best!” and someone else says “You’re the worst!” Did YOU change?",
      reveal: "Not one bit! Words change, but you are still you. That is why a wise person stays steady.",
    },
    practice: {
      title: "The steady test",
      steps: [
        "Next time someone praises you, smile and say thank you — and notice you are the same as before.",
        "Next time someone says something unkind, take a breath — and notice you are still the same.",
      ],
    },
    commentatorNotes: ["Verses 3.9–10 describe someone neither pleased by praise nor hurt by blame."],
    draft: true,
  },
  {
    number: 4,
    title: "Glorification of Self-Realization",
    kidTitle: "Clean Like the Sky",
    speaker: "Janaka",
    speakerNote: EDITIONS_NOTE,
    editionsDiffer: true,
    verseCount: 6,
    context: "Janaka answers the test, describing the one who truly knows the Self.",
    overview:
      "The person who knows the Self is like the sky. Smoke can drift through the sky, but the sky never gets dirty.",
    keyVerses: [
      {
        ref: "4.3",
        speaker: "Janaka",
        translation: "…just as space is not touched by smoke.",
        gloss: "Good and bad deeds drift by, but the Self stays as clean as the open sky.",
      },
    ],
    analogy: {
      title: "Smoke in the sky",
      text: "Blow smoke into the sky and watch it drift. Does the sky get dirty? No — the smoke goes, and the sky is just as clear.",
      visual: { kind: "space", mode: "smoke" },
    },
    reflection: {
      question: "Can you ever get the sky dirty?",
      reveal: "No! Smoke, dust and clouds pass through it, but space itself stays clean. Ashtavakra says your true Self is like that.",
    },
    practice: {
      title: "Sky gazing",
      steps: ["Look up at the sky (or imagine it).", "Watch a cloud or a bird pass by.", "Notice the sky didn’t change at all."],
    },
    draft: true,
  },
  {
    number: 5,
    title: "Four Ways to Dissolution",
    kidTitle: "Four Doors to Peace",
    speaker: "Ashtavakra",
    verseCount: 4,
    context: "Ashtavakra now gives Janaka four short doorways into peace.",
    overview:
      "Door 1: there is nothing to give up. Door 2: the world is like a bubble rising from the sea. Door 3: it’s like seeing a snake in a rope. Door 4: stay the same in happy and sad times.",
    keyVerses: [],
    analogy: {
      title: "The snake in the rope",
      text: "In the dark, a rope on the path looks like a scary snake! Bring a lamp, and you see — it was only a rope all along. Nothing changed except your seeing.",
      visual: { kind: "rope-snake" },
    },
    reflection: {
      question: "When you found out the snake was a rope, did you have to kill the snake?",
      reveal: "No! There was never a snake. You only had to see clearly. Ashtavakra says many worries are like that.",
    },
    practice: {
      title: "Bring the lamp",
      steps: [
        "Think of something that worries you.",
        "Ask: “Is it really as scary as it looks?”",
        "Look at it in the light of a calm breath.",
      ],
    },
    draft: true,
  },
  {
    number: 6,
    title: "The Higher Knowledge",
    kidTitle: "Space and the Jar",
    speaker: "Janaka",
    speakerNote: EDITIONS_NOTE,
    editionsDiffer: true,
    verseCount: 4,
    context: "Four tiny verses — each a big picture of the Self.",
    overview:
      "The Self is like endless space, and the world is like a jar sitting in it. You don’t need to throw the jar away, grab it, or smash it. Space is just space.",
    keyVerses: [
      {
        ref: "6.1",
        speaker: "Janaka",
        translation: "I am infinite like space, and the natural world is like a jar.",
        gloss: "The jar seems to hold some space inside — but it’s the same space everywhere.",
      },
    ],
    analogy: {
      title: "The jar in the sky",
      text: "Put a jar in an open field. Is the space inside the jar different from the space outside? Break the jar — the space doesn’t go anywhere.",
      visual: { kind: "space", mode: "jar" },
    },
    reflection: {
      question: "When the jar breaks, where does the space inside it go?",
      reveal: "Nowhere! It was always part of the big space. Ashtavakra says we are like that space, not the jar.",
    },
    practice: {
      title: "Find the space",
      steps: ["Look at a cup or a box near you.", "Notice the space inside it.", "Now notice it’s the same space as in the whole room!"],
    },
    draft: true,
  },
  {
    number: 7,
    title: "Nature of Self-Realization",
    kidTitle: "The Boat on the Ocean",
    speaker: "Janaka",
    verseCount: 5,
    context: "Janaka describes how it feels to rest as the Self.",
    overview: "The world is like a little boat blown about by the wind. Janaka is the ocean — he doesn’t get upset when the boat rocks.",
    keyVerses: [
      {
        ref: "7.1",
        speaker: "Janaka",
        translation: "The world boat drifts… I am not put out by that.",
        gloss: "Things go up and down, but the deep ocean underneath stays calm.",
      },
    ],
    analogy: {
      title: "The ocean doesn’t mind",
      text: "Wind pushes the boat this way and that. The waves get bumpy. But deep down, the ocean is still and quiet.",
      visual: { kind: "boat" },
    },
    reflection: {
      question: "When the wind blows the boat, is the deep ocean bothered?",
      reveal: "Not at all. The surface gets bumpy, but the deep ocean stays calm. You can be like the deep ocean.",
    },
    practice: {
      title: "Deep ocean breath",
      steps: ["Breathe in slowly — like a wave rising.", "Breathe out slowly — like a wave falling.", "Feel the calm, deep part of you underneath."],
    },
    draft: true,
  },
  {
    number: 8,
    title: "Bondage and Liberation",
    kidTitle: "What Ties Us Up?",
    speaker: "Ashtavakra",
    verseCount: 4,
    context: "Ashtavakra explains, very simply, what being stuck and being free really mean.",
    overview:
      "We feel stuck when the mind keeps wanting, being sad, pushing away or holding tight. We are free when the little “me, me, me” relaxes.",
    keyVerses: [
      {
        ref: "8.4",
        speaker: "Ashtavakra",
        translation: "When there is no ‘me,’ that is liberation…",
        gloss: "When we stop thinking “me, me, me!” all the time, we feel light and free.",
      },
    ],
    analogy: {
      title: "Let the clouds go",
      text: "Wanting, grieving, rejecting and clinging are like clouds that cover the sun. Let them drift away and the sunshine is already there.",
      visual: { kind: "clouds", labels: ["I want!", "So sad…", "Go away!", "Mine!"], settled: "The sun was there all along." },
    },
    reflection: {
      question: "Think of a time you were sad because you couldn’t have something. Was it the thing — or the wanting — that made you sad?",
      reveal: "Usually it’s the wanting! When the wanting relaxes, the sadness goes too. That is what Ashtavakra calls freedom.",
    },
    practice: {
      title: "Open hands",
      steps: ["Make two tight fists — that’s holding on.", "Now slowly open your hands — that’s letting go.", "Notice how much lighter open hands feel."],
    },
    draft: true,
  },
  {
    number: 9,
    title: "Detachment",
    kidTitle: "The Wanting Wheel",
    speaker: "Ashtavakra",
    verseCount: 8,
    context: "Ashtavakra looks at how wanting keeps us spinning.",
    overview: "Wanting one thing leads to wanting another, and another — round and round like a wheel. That spinning wheel is what the Gita calls samsara.",
    keyVerses: [
      {
        ref: "9.8",
        speaker: "Ashtavakra",
        translation: "One’s desires are samsara.",
        gloss: "The endless round of wanting is the “spinning wheel” of life. Let go of the wanting and the wheel slows down.",
      },
    ],
    analogy: {
      title: "Wishes that never end",
      text: "Get one toy and you want the next one. Get that and you want another! Let these wishing clouds float away.",
      visual: { kind: "clouds", labels: ["New toy!", "More sweets!", "Bigger one!", "That one too!"], settled: "Happy with what is here." },
    },
    reflection: {
      question: "Have you ever wanted something badly, got it, and then soon wanted something else?",
      reveal: "Everyone has! That’s the wanting wheel. Noticing it is the first step to stepping off.",
    },
    practice: { title: "Enough", steps: ["Look at one thing you already have and love.", "Say “This is enough for now.”", "Notice the happy feeling."] },
    draft: true,
  },
  {
    number: 10,
    title: "Quietude",
    kidTitle: "Now, Stop!",
    speaker: "Ashtavakra",
    verseCount: 8,
    context: "Ashtavakra gives Janaka one of the simplest instructions of all.",
    overview: "After all the running and wanting and trying — just stop. Rest.",
    keyVerses: [
      {
        ref: "10.8",
        speaker: "Ashtavakra",
        translation: "Now at last, stop!",
        gloss: "You’ve run around long enough. Sit down, breathe, and rest.",
      },
    ],
    analogy: {
      title: "Stop chasing clouds",
      text: "Chasing every cloud makes you tired. Stop, sit still, and let them float past on their own.",
      visual: { kind: "clouds", labels: ["Run!", "Hurry!", "Do more!", "Faster!"], settled: "Stillness." },
    },
    reflection: {
      question: "What does your body feel like after running really fast — and then stopping?",
      reveal: "Your heart slows, your breath calms, and you feel peaceful. Ashtavakra says the mind can stop like that too.",
    },
    practice: { title: "Statue game", steps: ["Wiggle and move for 10 seconds.", "Then freeze like a statue!", "Feel the stillness for five breaths."] },
    draft: true,
  },
  {
    number: 11,
    title: "Wisdom",
    kidTitle: "Where Sadness Comes From",
    speaker: "Ashtavakra",
    verseCount: 8,
    context: "Ashtavakra points to where our troubles really begin.",
    overview: "Most of our suffering comes from thoughts — the stories the mind tells about what happened.",
    keyVerses: [
      {
        ref: "11.5",
        speaker: "Ashtavakra",
        translation: "Suffering arises from nothing other than thought.",
        gloss: "It’s often not what happens, but what we keep thinking about it, that makes us suffer.",
      },
    ],
    analogy: {
      title: "Thought clouds",
      text: "Thoughts float by like clouds. You don’t have to jump on every one. Watch them pass.",
      visual: { kind: "clouds", labels: ["What if…?", "It’s not fair!", "Oh no…", "Why me?"], settled: "Clear blue mind." },
    },
    reflection: {
      question: "Have you ever worried about something that never even happened?",
      reveal: "Most of us have! The worry was only a thought — a cloud. That’s what Ashtavakra means.",
    },
    practice: { title: "Name the cloud", steps: ["When a worry comes, say “Hello, thought cloud.”", "Watch it float.", "Wave it goodbye!"] },
    draft: true,
  },
  {
    number: 12,
    title: "Abiding in the Self",
    kidTitle: "Settling Down, Step by Step",
    speaker: "Janaka",
    verseCount: 8,
    context: "Janaka describes how he has gently settled, one step at a time.",
    overview: "Janaka tells how he grew quiet slowly — first the body, then the speech, then the mind — like muddy water settling.",
    keyVerses: [],
    analogy: {
      title: "Muddy water settling",
      text: "Shake a jar of muddy water and it’s cloudy. Leave it still, and the mud sinks, step by step, until the water is clear.",
      visual: { kind: "clouds", labels: ["Body busy", "Lots of talking", "Busy mind"], settled: "Clear and still." },
    },
    reflection: {
      question: "Why can’t you make muddy water clear by stirring it harder?",
      reveal: "Stirring keeps the mud floating! It clears only when you leave it alone. The mind is like that too.",
    },
    practice: { title: "Three steps to still", steps: ["Make your body still.", "Make your voice quiet.", "Let your thoughts slow down."] },
    commentatorNotes: ["Janaka settles gradually, step by step (12.1)."],
    draft: true,
  },
  {
    number: 13,
    title: "Happiness",
    kidTitle: "Happy Doing What Comes",
    speaker: "Janaka",
    verseCount: 7,
    context: "Janaka shares the easy happiness he has found.",
    overview: "Janaka no longer fusses. He simply does whatever needs doing, and he is happy.",
    keyVerses: [
      {
        ref: "13.3",
        speaker: "Janaka",
        translation: "I live as I please, just doing what presents itself to be done.",
        gloss: "No big worries about what’s next — just doing the next thing, happily.",
      },
    ],
    analogy: {
      title: "The boat goes with the river",
      text: "A boat that stops fighting the current glides easily. Janaka does what comes, and floats happily.",
      visual: { kind: "boat" },
    },
    reflection: {
      question: "Is it easier to swim against a river or float with it?",
      reveal: "Floating with it! Janaka found happiness by not fighting life — just doing what needs to be done.",
    },
    practice: { title: "Next right thing", steps: ["Look around — what needs doing right now?", "Do it happily, without complaining.", "Notice how good it feels."] },
    draft: true,
  },
  {
    number: 14,
    title: "Tranquillity",
    kidTitle: "Waking from a Dream",
    speaker: "Janaka",
    verseCount: 4,
    context: "Janaka describes his peaceful, quiet mind.",
    overview: "Janaka’s mind is calm and empty of fuss — like someone who has just woken from a dream and no longer worries about the dream.",
    keyVerses: [
      {
        ref: "14.1",
        speaker: "Janaka",
        translation: "…like one awakened from a dream.",
        gloss: "When you wake up, you don’t worry about the monster in your dream anymore!",
      },
    ],
    analogy: {
      title: "Wake up!",
      text: "In a dream, everything feels real. When you wake up, you smile — it was just a dream.",
      visual: { kind: "dream" },
    },
    reflection: {
      question: "After waking from a scary dream, do you still need to run from the dream monster?",
      reveal: "No! You’re awake now. Janaka feels like that about all his old worries.",
    },
    practice: { title: "Morning smile", steps: ["Tomorrow when you wake up, remember a dream.", "Smile at it.", "Notice: you’re the one who was dreaming."] },
    draft: true,
  },
  {
    number: 15,
    title: "Knowledge of the Self",
    kidTitle: "Have Faith, My Child",
    speaker: "Ashtavakra",
    verseCount: 20,
    context: "Ashtavakra speaks again — warmly, like a loving parent reassuring a child.",
    overview:
      "You are not just your body. You don’t need anything to be complete. So live happily! The world is to you like bracelets are to gold — many shapes, one gold.",
    keyVerses: [
      {
        ref: "15.4",
        speaker: "Ashtavakra",
        translation: "You are not the body… in need of nothing — so live happily.",
        gloss: "You are already whole. Nothing is missing. So be happy!",
        sanskritIAST:
          "na tvaṃ deho na te deho bhoktā kartā na vā bhavān | cidrūpo ’si sadā sākṣī nirapekṣaḥ sukhaṃ cara",
      },
      {
        ref: "15.8",
        speaker: "Ashtavakra",
        translation: "Have faith, my son, have faith.",
        gloss: "Ashtavakra gently reassures Janaka, like a parent: trust this truth.",
      },
    ],
    analogy: {
      title: "Many shapes, one gold",
      text: "Melt gold and make a bracelet, a ring, or a necklace. The shape changes, but it is always gold.",
      visual: { kind: "gold" },
    },
    reflection: {
      question: "If you melt a gold ring and make a bracelet, did the gold go away?",
      reveal: "No! Only the shape changed. Ashtavakra says all the shapes of the world are like that — one gold underneath.",
    },
    practice: { title: "Same inside", steps: ["Look at three different people you love.", "Notice how different they look.", "Now think: the same life shines in all of them."] },
    commentatorNotes: ["The world is to you as bracelets are to gold (15.14)."],
    draft: true,
  },
  {
    number: 16,
    title: "Special Instruction",
    kidTitle: "Forget to Remember",
    speaker: "Ashtavakra",
    verseCount: 11,
    context: "Ashtavakra gives a special instruction.",
    overview: "Even all the learning can become a heavy bag. To rest in the Self, you have to put the bag down — forget it all.",
    keyVerses: [
      {
        ref: "16.1",
        speaker: "Ashtavakra",
        translation: "You will not be established within until you can forget everything.",
        gloss: "Put down your heavy bag of ideas and just be.",
      },
    ],
    analogy: {
      title: "Putting the bag down",
      text: "Carrying a bag full of facts and ideas everywhere makes you tired. Put it down, and feel how light you are.",
      visual: { kind: "clouds", labels: ["Facts", "Rules", "Ideas", "Opinions"], settled: "Light and free." },
    },
    reflection: {
      question: "Why would a great teacher tell you to forget everything?",
      reveal: "Because knowing about something is not the same as being it. After learning, you rest — and simply be.",
    },
    practice: { title: "Just be", steps: ["Sit for one minute.", "Don’t try to think or learn anything.", "Just be here."] },
    draft: true,
  },
  {
    number: 17,
    title: "The True Knower",
    kidTitle: "The Rare One",
    speaker: "Ashtavakra",
    verseCount: 20,
    context: "Ashtavakra describes the rare person who truly knows.",
    overview: "Most people want pleasure, and some want freedom. The rare wise person doesn’t even want those — they’re already content.",
    keyVerses: [],
    analogy: {
      title: "Wanting nothing",
      text: "Even the wish for “freedom” is a cloud! The rare one lets every wish go.",
      visual: { kind: "clouds", labels: ["Pleasure", "Freedom", "More", "Better"], settled: "Already content." },
    },
    reflection: {
      question: "Can you be happy without wanting anything at all?",
      reveal: "Try it for one minute! That simple, quiet happiness is what Ashtavakra is pointing to.",
    },
    practice: { title: "One minute of enough", steps: ["Set a one-minute timer.", "Don’t wish for anything.", "Notice the peace."] },
    commentatorNotes: ["The rare one desires neither pleasure nor liberation (17.5)."],
    draft: true,
  },
  {
    number: 18,
    title: "Peace",
    kidTitle: "The Happy Free One",
    speaker: "Ashtavakra",
    verseCount: 100,
    context: "The longest chapter — 100 verses! Ashtavakra paints a picture of someone free while still alive (a jivanmukta).",
    overview: "The free person is happy standing, happy sitting, happy whatever comes. Praise doesn’t puff them up, blame doesn’t knock them down.",
    keyVerses: [
      {
        ref: "18.59",
        speaker: "Ashtavakra",
        translation: "Happy he stands, happy he sits…",
        gloss: "Happiness doesn’t depend on what they’re doing — it’s always there.",
      },
      {
        ref: "18.99",
        speaker: "Ashtavakra",
        translation: "Not pleased when praised nor upset when blamed…",
        gloss: "Kind words and unkind words float past like clouds.",
      },
    ],
    analogy: {
      title: "The steady happy sky",
      text: "Whatever floats by — praise, blame, sunshine, rain — the free one is like the sky, happy and steady.",
      visual: { kind: "witness" },
    },
    reflection: {
      question: "Can you be happy while standing, sitting AND waiting in a long line?",
      reveal: "The free one can! Their happiness comes from inside, so it goes everywhere with them.",
    },
    practice: { title: "Happy anywhere", steps: ["Stand and smile.", "Sit and smile.", "Notice: the happiness came with you."] },
    draft: true,
  },
  {
    number: 19,
    title: "Repose in the Self",
    kidTitle: "Pulling Out the Thorn",
    speaker: "Janaka",
    verseCount: 8,
    context: "Janaka, now at peace, thanks his teacher.",
    overview: "Janaka says his teacher’s wisdom was like tweezers that pulled out a painful thorn — the thorn of endless opinions.",
    keyVerses: [
      {
        ref: "19.1",
        speaker: "Janaka",
        translation:
          "…tweezers of the knowledge of the truth… the painful thorn of endless opinions…",
        gloss: "Wisdom pulled out the prickly thorn of always arguing about what’s right and wrong.",
      },
    ],
    analogy: {
      title: "Tweezers and thorns",
      text: "A thorn in your foot hurts with every step. Tweezers pull it out — ahh, relief! Endless opinions are like thorns; wisdom is like tweezers.",
      visual: { kind: "thorns", labels: ["I’m right!", "You’re wrong!", "It should be…", "But what if…"] },
    },
    reflection: {
      question: "Is it more peaceful to always argue who is right, or to listen?",
      reveal: "Listening! Endless opinions prick like thorns. Janaka felt free once they were pulled out.",
    },
    practice: { title: "Pull a thorn", steps: ["Think of an argument you keep having in your head.", "Ask: do I need to win this?", "Let it go — pull out the thorn."] },
    draft: true,
  },
  {
    number: 20,
    title: "Liberation-in-Life",
    kidTitle: "Nothing Outside of Me",
    speaker: "Janaka",
    verseCount: 14,
    context: "The final chapter. Janaka speaks from complete peace.",
    overview: "Janaka sees that everything is part of the one Self. There’s nothing outside — like all waves are the one ocean.",
    keyVerses: [
      {
        ref: "20.14",
        speaker: "Janaka",
        translation: "There is nothing outside of me.",
        gloss: "Everything is part of the one big Self — like every wave is part of the ocean.",
      },
    ],
    analogy: {
      title: "All one ocean",
      text: "Big waves, small waves, foam and spray — all of it is the one ocean.",
      visual: { kind: "wave" },
    },
    reflection: {
      question: "If everything is part of one Self, how would you treat a friend, a tree, or an ant?",
      reveal: "With love and care — because it is all part of the same Self, just like you!",
    },
    practice: { title: "One with all", steps: ["Look at a plant or animal near you.", "Think: the same life is in it and in me.", "Send it a kind thought."] },
    draft: true,
  },
];

export const VERSE_COUNTS = CHAPTERS.map((c) => c.verseCount);
export const TOTAL_VERSES = VERSE_COUNTS.reduce((a, b) => a + b, 0);

export function getChapter(n: number) {
  return CHAPTERS.find((c) => c.number === n);
}
