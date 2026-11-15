import type { Story } from "../types";

/**
 * Ashtavakra stories, retold for children in our own words.
 *
 * Sources: Mahabharata (Ganguli translation, public domain), Vishnu Purana (Wilson 1840, public
 * domain), Brihadaranyaka Upanishad, and later teaching tales (always labelled as such).
 * Every story is marked `draft: true` until the full retellings arrive — the shape is final, the
 * wording is a first pass.
 */
export const STORIES: Story[] = [
  {
    id: "boy-who-corrected-his-father",
    title: "The Baby Who Corrected His Father",
    tagline: "A baby speaks up from his mother’s tummy!",
    sourceKind: "mahabharata",
    sourceBadge: "Mahabharata · Vana Parva 132",
    draft: true,
    pages: [
      {
        kind: "text",
        scene: "ashram",
        cast: ["uddalaka", "kahoda", "student"],
        text: "Long, long ago, in a forest full of singing birds, there was a gurukul — a school under the trees. The teacher was the wise rishi Uddalaka, and his star student was Kahoda, who loved chanting the Vedas.",
      },
      {
        kind: "text",
        scene: "ashram",
        cast: ["kahoda", "sujata"],
        text: "Kahoda married Uddalaka’s daughter, Sujata, and soon a baby was on the way! Every day Kahoda chanted the Vedas, and the baby inside listened… and listened… and listened.",
      },
      {
        kind: "text",
        scene: "ashram",
        cast: ["kahoda", "sujata", "student"],
        speaker: "sujata",
        text: "One day, a tiny voice spoke from inside Sujata’s tummy: “Father, you made a mistake in that verse!” All the students gasped. Kahoda’s cheeks went hot and red.",
      },
      {
        kind: "text",
        scene: "ashram",
        cast: ["kahoda"],
        speaker: "kahoda",
        text: "Kahoda felt embarrassed in front of his students, and his pride got the better of him. “You will be born crooked in eight parts!” he said. So the baby was born with eight bends, and was named Ashtavakra — “ashta” means eight, and “vakra” means bent.",
      },
      {
        kind: "text",
        scene: "court",
        cast: ["kahoda", "vandin"],
        text: "The family was very poor, so Kahoda walked to King Janaka’s court to win riches in a debate. But there he met a clever scholar named Vandin — and lost. The rule was harsh: whoever lost was drowned in the water. Kahoda never came home.",
      },
      {
        kind: "text",
        scene: "ashram",
        cast: ["uddalaka", "ashtavakra", "svetaketu"],
        speaker: "uddalaka",
        text: "Grandfather Uddalaka told everyone, “Let us keep this a secret.” So little Ashtavakra grew up thinking Uddalaka was his father, and Uddalaka’s son Svetaketu was like his brother.",
      },
      {
        kind: "text",
        scene: "ashram",
        cast: ["svetaketu", "ashtavakra", "uddalaka"],
        speaker: "svetaketu",
        text: "When Ashtavakra was twelve, he climbed into Uddalaka’s lap. Svetaketu pulled him off! “This isn’t your father’s lap!” Ashtavakra ran to his mother and asked, “Where is my real father?” And she told him everything.",
      },
      {
        kind: "text",
        scene: "road",
        cast: ["ashtavakra", "svetaketu"],
        speaker: "ashtavakra",
        text: "Ashtavakra stood up as tall as his eight bends allowed. “Svetaketu, come with me. We’re going to King Janaka’s court!” And off the two boys went, down the forest road.",
      },
    ],
    teaches: [
      "Pride can make even a good teacher hurt the people he loves.",
      "Never judge someone by the way they look.",
    ],
    reflection: {
      question: "Kahoda was a great teacher. Why do you think he got so angry when his own baby corrected him?",
      reveal:
        "His pride was hurt in front of his students. Even wise people can stumble when they care more about looking right than being right. A truly wise person is happy to learn — even from a baby!",
    },
    sources: [
      {
        label: "Mahabharata, Vana Parva section 132 (Ganguli, public domain)",
        url: "https://www.wisdomlib.org/hinduism/book/the-mahabharata-mohan/d/doc7411.html",
      },
    ],
    versionNotes: [
      "The gatekeeper later says Ashtavakra is “in your tenth year,” but the lap incident happens in his twelfth year. The old text itself isn’t perfectly consistent!",
    ],
  },
  {
    id: "gate-gatekeeper-riddles",
    title: "The Gate, the Gatekeeper and the Riddles",
    tagline: "Can a boy outsmart a guard — and a king?",
    sourceKind: "mahabharata",
    sourceBadge: "Mahabharata · Vana Parva 133",
    draft: true,
    pages: [
      {
        kind: "text",
        scene: "road",
        cast: ["ashtavakra", "svetaketu", "janaka"],
        speaker: "ashtavakra",
        text: "On the road to the palace, the boys met King Janaka’s grand procession. “Move aside for the king!” shouted the guards. Ashtavakra said politely, “A learned person has the right of way — even before a king.” Janaka smiled and let him pass.",
      },
      {
        kind: "text",
        scene: "gate",
        cast: ["gatekeeper", "ashtavakra"],
        speaker: "gatekeeper",
        text: "At the palace gate, the gatekeeper crossed his spear. “Stop! Only learned old men may enter. You’re just a boy!”",
      },
      {
        kind: "text",
        scene: "gate",
        cast: ["ashtavakra", "gatekeeper"],
        speaker: "ashtavakra",
        text: "“You can tell a tree’s age by its fruit, not by its knots,” said Ashtavakra. “The gods call someone old if they have knowledge — even if they are a child.” The gatekeeper scratched his head. He had no answer!",
      },
      {
        kind: "text",
        scene: "court",
        cast: ["janaka", "ashtavakra"],
        speaker: "janaka",
        text: "King Janaka wanted to test this clever boy himself. “Very well, young one. Answer my riddles!”",
      },
      {
        kind: "riddle",
        scene: "court",
        cast: ["janaka", "ashtavakra"],
        speaker: "janaka",
        intro: "Riddle number one:",
        question: "What is the wheel with 360 spokes?",
        answer: "The year! It turns round and round, and its days are the spokes.",
      },
      {
        kind: "riddle",
        scene: "court",
        cast: ["janaka", "ashtavakra"],
        speaker: "janaka",
        intro: "Riddle number two:",
        question: "What are the two that run together like a pair of mares?",
        answer:
          "Thunder and lightning, born of the cloud! (Ashtavakra also gave a deeper answer: misery and death, born of the mind.)",
      },
      {
        kind: "riddle",
        scene: "court",
        cast: ["janaka", "ashtavakra"],
        speaker: "janaka",
        intro: "The trickiest riddle of all — four in one:",
        question:
          "What sleeps with its eyes open? What doesn’t move when it is born? What has no heart? And what grows by its own speed?",
        answer:
          "A fish sleeps with its eyes open. An egg doesn’t move when it is born. A stone has no heart. And a river grows by its own rushing speed!",
      },
      {
        kind: "text",
        scene: "court",
        cast: ["janaka", "ashtavakra"],
        speaker: "janaka",
        text: "King Janaka bowed his head. “You may be small, but your wisdom is huge. Even a tiny fire must never be slighted.” And he opened the doors to the great debate.",
      },
    ],
    teaches: ["Wisdom isn’t measured by age.", "Even a small fire must not be slighted."],
    reflection: {
      question: "The gatekeeper judged Ashtavakra by his age. Has anyone ever told you that you’re “too young” to know something?",
      reveal:
        "Ashtavakra showed that knowledge — not age — makes someone wise. A tree is known by its fruit. You are known by what you understand and how you act.",
    },
    sources: [
      {
        label: "Mahabharata, Vana Parva section 133 (Ganguli, public domain)",
        url: "https://www.wisdomlib.org/hinduism/book/the-mahabharata-mohan/d/doc7412.html",
      },
    ],
  },
  {
    id: "number-debate",
    title: "The Great Counting Debate",
    tagline: "One, two, three… all the way to thirteen!",
    sourceKind: "mahabharata",
    sourceBadge: "Mahabharata · Vana Parva 134",
    draft: true,
    pages: [
      {
        kind: "text",
        scene: "court",
        cast: ["vandin", "ashtavakra", "janaka"],
        text: "At last, Ashtavakra stood face to face with Vandin — the scholar who had beaten his father. The whole court leaned in. Here was the game: one person names things that come in a number, and the other must answer with the next number up.",
      },
      {
        kind: "ladder",
        scene: "court",
        cast: ["vandin", "ashtavakra"],
        intro: "Tap each step to climb the counting ladder with them!",
        steps: [
          { n: 1, who: "vandin", said: "ONE! There is one fire, one sun, one Indra, one Yama." },
          {
            n: 2,
            who: "ashtavakra",
            said: "TWO! Indra and Agni. The twin Ashvins. The two wheels of a cart. Husband and wife.",
          },
          { n: 3, who: "vandin", said: "Three…" },
          { n: 4, who: "ashtavakra", said: "Four…" },
          { n: 5, who: "vandin", said: "Five…" },
          { n: 6, who: "ashtavakra", said: "Six…" },
          { n: 7, who: "vandin", said: "Seven…" },
          { n: 8, who: "ashtavakra", said: "Eight…" },
          { n: 9, who: "vandin", said: "Nine…" },
          { n: 10, who: "ashtavakra", said: "Ten…" },
          { n: 11, who: "vandin", said: "Eleven…" },
          { n: 12, who: "ashtavakra", said: "TWELVE! Twelve months, twelve Adityas (shining sun-gods)…" },
          { n: 13, who: "vandin", said: "THIRTEEN… is… um… (Vandin gets halfway and stops!)" },
        ],
        ending: "Ashtavakra calmly finished the thirteenth for him. The whole court cheered — the boy had won!",
      },
    ],
    teaches: ["Real knowledge stays steady under pressure.", "Everything comes from the One."],
    reflection: {
      question: "The debate began with ONE. Why might the story want us to remember that everything comes from the One?",
      reveal:
        "All the twos and threes and twelves are built out of ones! The Ashtavakra Gita says the same about life: underneath all the many things, there is one Self.",
    },
    sources: [
      {
        label: "Mahabharata, Vana Parva section 134 (Ganguli, public domain)",
        url: "https://www.swaveda.com/texts/mahabharata/3134/",
      },
    ],
    versionNotes: [
      "The steps from three to eleven are summarised here — the full text names the things for each number. They will be filled in with the full retelling.",
    ],
  },
  {
    id: "son-of-varuna",
    title: "The Son of Varuna and the Magic River",
    tagline: "A secret under the sea, and a river that heals.",
    sourceKind: "mahabharata",
    sourceBadge: "Mahabharata · Vana Parva 134",
    draft: true,
    pages: [
      {
        kind: "text",
        scene: "sea",
        cast: ["vandin", "ashtavakra", "janaka"],
        speaker: "vandin",
        text: "Then Vandin made a surprising confession. “I am the son of Varuna, god of the waters! My father is holding a twelve-year sacrifice. The scholars I defeated — I sent them down to help him.”",
      },
      {
        kind: "text",
        scene: "sea",
        cast: ["kahoda", "ashtavakra"],
        text: "Up from the waves came the scholars, safe and sound — and among them was Kahoda, Ashtavakra’s father! Then Vandin walked into the sea, back to his father’s home.",
      },
      {
        kind: "text",
        scene: "river",
        cast: ["kahoda", "ashtavakra"],
        speaker: "kahoda",
        text: "Kahoda hugged his brave son tight. “Go and bathe in the river Samanga,” he said. So Ashtavakra stepped into the cool, sparkling water…",
      },
      {
        kind: "text",
        scene: "river",
        cast: ["ashtavakra-straight", "kahoda"],
        text: "…and when he came out, his limbs were straight! First came understanding, and then the body followed.",
      },
    ],
    teaches: ["Understanding comes first, and the body follows."],
    reflection: {
      question: "Kahoda once cursed his son — but in the end, his son brought him home. How do you think Kahoda felt?",
      reveal:
        "Proud, sorry and grateful, all at once! The child he had been angry with became the one who rescued him. Kindness and wisdom can heal old hurts.",
    },
    sources: [
      {
        label: "Mahabharata, Vana Parva section 134 (Ganguli, public domain)",
        url: "https://www.swaveda.com/texts/mahabharata/3134/",
      },
    ],
    versionNotes: ["Vandin is called both “the Suta’s son” and the son of Varuna in the old text."],
  },
  {
    id: "apsaras-who-laughed",
    title: "The Apsaras Who Laughed",
    tagline: "Heavenly dancers learn that laughing at someone hurts.",
    sourceKind: "purana",
    sourceBadge: "Vishnu Purana · Book V, Ch. 38",
    draft: true,
    pages: [
      {
        kind: "text",
        scene: "night",
        cast: ["vyasa", "arjuna"],
        speaker: "vyasa",
        text: "This story is told much later. The great warrior Arjuna was very sad — he had failed to protect the women of Krishna’s family. So the sage Vyasa comforted him with an old, old story.",
      },
      {
        kind: "text",
        scene: "sky",
        cast: ["apsara", "ashtavakra"],
        speaker: "ashtavakra",
        text: "Once, some apsaras — heavenly dancers — praised Ashtavakra so sweetly that he gave them a blessing: “You will have Vishnu himself as your husband!”",
      },
      {
        kind: "text",
        scene: "sky",
        cast: ["apsara", "ashtavakra"],
        text: "But then the apsaras looked at his eight-bent body… and they giggled. Ashtavakra grew angry. “Since you laughed at me, one day you will fall into the hands of thieves!”",
      },
      {
        kind: "text",
        scene: "sky",
        cast: ["apsara", "ashtavakra"],
        speaker: "ashtavakra",
        text: "The apsaras begged him to forgive them. Ashtavakra’s anger cooled, and he softened the curse: “In the end, you will return to the world of the gods.”",
      },
      {
        kind: "text",
        scene: "night",
        cast: ["vyasa", "arjuna"],
        speaker: "vyasa",
        text: "Those apsaras were born again as wives in Krishna’s family. When herdsmen carried them away, it was the old curse coming true. “So you see, Arjuna,” said Vyasa gently, “it was not your fault.”",
      },
    ],
    teaches: [
      "Laughing at someone’s body hurts them.",
      "Even a great sage can feel angry — wisdom is not staying stuck in it.",
    ],
    reflection: {
      question: "Ashtavakra got angry, but then he softened the curse. What do you think changed his mind?",
      reveal:
        "When the apsaras said sorry, his anger cooled. Being wise doesn’t mean never feeling angry — it means not staying stuck there.",
    },
    sources: [
      {
        label: "Vishnu Purana, Book V, Chapter 38 (Wilson 1840, public domain)",
        url: "https://www.wisdomlib.org/hinduism/book/vishnu-purana-wilson/d/doc116060.html",
      },
    ],
    versionNotes: [
      "The Puranas were written later than the Mahabharata. This story shows a very human, angry Ashtavakra.",
    ],
  },
  {
    id: "lady-of-the-north",
    title: "The Test of the Lady of the North",
    tagline: "A long journey, a mysterious lady, and a promise kept.",
    sourceKind: "mahabharata",
    sourceBadge: "Mahabharata · Anushasana Parva 19–21",
    draft: true,
    pages: [
      {
        kind: "text",
        scene: "ashram",
        cast: ["ashtavakra-straight"],
        text: "When Ashtavakra grew up, he wished to marry Suprabha, the daughter of the sage Vadanya. But Vadanya said, “First, travel to the far North and honour the old woman who lives there.”",
      },
      {
        kind: "text",
        scene: "north",
        cast: ["ashtavakra-straight", "old-woman"],
        text: "Ashtavakra walked over snowy mountains, past frozen rivers, until he found a shining palace. Inside lived an old woman.",
      },
      {
        kind: "text",
        scene: "north",
        cast: ["old-woman", "ashtavakra-straight"],
        speaker: "ashtavakra-straight",
        text: "The old woman tested him again and again, trying to make him forget his promise. But Ashtavakra stayed steady: “I have given my word to Suprabha.”",
      },
      {
        kind: "text",
        scene: "north",
        cast: ["disa", "ashtavakra-straight"],
        speaker: "disa",
        text: "Suddenly the old woman began to glow. “I am Disa, goddess of the Northern direction! I was testing you, and you stayed true.” She blessed him, and Ashtavakra went home to marry Suprabha.",
      },
    ],
    teaches: ["Keep your promises, especially when it’s hard.", "Steadiness is a kind of strength."],
    reflection: {
      question: "Why do you think the goddess tested Ashtavakra instead of just blessing him right away?",
      reveal: "A promise is only proven when it is tested. Anyone can keep a promise when it’s easy!",
    },
    sources: [
      {
        label: "Mahabharata, Anushasana Parva sections 19–21 (Ganguli, public domain)",
        url: "https://www.wisdomlib.org/hinduism/book/the-mahabharata-mohan/d/doc826344.html",
      },
    ],
    versionNotes: [
      "Some lines in the original text reflect the views of its time about women. We share them as history, not as teaching.",
    ],
  },
  {
    id: "court-that-laughed",
    title: "The Court That Laughed",
    tagline: "Who laughs last? The boy who sees inside.",
    sourceKind: "later-tradition",
    sourceBadge: "Later teaching tale · told by Osho",
    draft: true,
    pages: [
      {
        kind: "text",
        scene: "court",
        cast: ["ashtavakra", "vandin", "student"],
        text: "Here is a story told by later teachers. Ashtavakra walked into King Janaka’s grand hall of scholars. They saw his eight-bent body… and burst out laughing.",
      },
      {
        kind: "text",
        scene: "court",
        cast: ["ashtavakra", "janaka"],
        speaker: "janaka",
        text: "Then Ashtavakra laughed too — louder than all of them put together! The hall went silent. “Why are YOU laughing?” asked King Janaka.",
      },
      {
        kind: "text",
        scene: "court",
        cast: ["ashtavakra", "janaka"],
        speaker: "ashtavakra",
        text: "“I came to find wise people,” said Ashtavakra, “but truth is being decided by leather-workers who only see skin!” He meant that the scholars judged only the outside — the way leather-workers or cobblers look closely at leather. (There is nothing wrong with cobblers! The mistake was judging a person like a piece of leather.)",
      },
      {
        kind: "text",
        scene: "court",
        cast: ["janaka", "ashtavakra"],
        text: "King Janaka felt ashamed. The very next day, he bowed before the boy and asked to learn from him.",
      },
      {
        kind: "text",
        scene: "ashram",
        cast: ["ashtavakra", "janaka"],
        speaker: "ashtavakra",
        text: "Swami Chinmayananda tells it differently — with no laughing at all. In his telling, Ashtavakra simply says to Janaka: a temple’s shape doesn’t change the space inside it.",
      },
    ],
    teaches: ["Don’t judge by appearance.", "The space inside is the same, whatever the shape outside."],
    reflection: {
      question: "A temple can be round or square, tall or short. Does the space inside it change?",
      reveal:
        "No! Space is the same in every shape. Ashtavakra was saying: my body is bent, but the Self inside me is just the same as yours.",
    },
    sources: [
      { label: "Osho, Ashtavakra: Mahageeta (talks in Hindi, Pune, from 11 September 1976)" },
      {
        label: "Swami Chinmayananda, Ashtavakra Gita — Song of Self-Realisation",
        url: "https://www.estudantedavedanta.net/ASHTAVAKRA_GITA_Chinmayananda.pdf",
      },
    ],
    versionNotes: ["Later teaching tale — not in the Mahabharata."],
  },
  {
    id: "one-foot-in-the-stirrup",
    title: "One Foot in the Stirrup",
    tagline: "Can you wake up faster than you can climb on a horse?",
    sourceKind: "later-tradition",
    sourceBadge: "Later teaching tale · told by Ramana Maharshi",
    draft: true,
    pages: [
      {
        kind: "text",
        scene: "court",
        cast: ["janaka"],
        text: "King Janaka read something amazing in a scripture: a person could become fully awake in the time between putting one foot in a horse’s stirrup and putting in the other!",
      },
      {
        kind: "text",
        scene: "court",
        cast: ["janaka", "student"],
        speaker: "janaka",
        text: "“Prove it!” he told his scholars. Nobody could. So the king threw them all in jail. (Not very kind, King!)",
      },
      {
        kind: "text",
        scene: "road",
        cast: ["ashtavakra", "janaka"],
        speaker: "ashtavakra",
        text: "Then Ashtavakra arrived and set the scholars free. “I will show you,” he told the king. “But first, you must give yourself to me completely.”",
      },
      {
        kind: "text",
        scene: "road",
        cast: ["janaka", "ashtavakra"],
        text: "Janaka had one foot in the stirrup, ready to ride… and he froze. He stood perfectly still, his mind as quiet as a lake at dawn.",
      },
      {
        kind: "text",
        scene: "night",
        cast: ["ashtavakra", "janaka"],
        speaker: "ashtavakra",
        text: "That night, Ashtavakra taught him the great secret: “That thou art.” You already are what you are searching for.",
      },
    ],
    teaches: ["Waking up isn’t about how much time you have — it’s about being still and open."],
    reflection: {
      question: "Janaka wanted other people to prove it to him. What did he really need to do instead?",
      reveal: "He needed to stop and look inside himself. Some things can’t be proven to you — you have to see them for yourself.",
    },
    sources: [
      { label: "Ramana Maharshi, Spiritual Stories (Sri Ramanasramam); Suri Nagamma’s letter of 24 April 1948" },
      {
        label: "Sadhguru, “The Story of Ashtavakra and Janaka”",
        url: "https://isha.sadhguru.org/en/wisdom/audio/the-story-of-ashtavakra-and-janaka",
      },
    ],
    versionNotes: [
      "Later teaching tale — not in the Mahabharata.",
      "In Sadhguru’s telling, Ashtavakra says “Stop!” just as Janaka is getting off his horse.",
    ],
  },
  {
    id: "janakas-dream",
    title: "Janaka’s Dream",
    tagline: "A king dreams he’s a beggar. Which one is real?",
    sourceKind: "later-tradition",
    sourceBadge: "Later teaching tale · popular tradition",
    draft: true,
    pages: [
      {
        kind: "text",
        scene: "night",
        cast: ["janaka"],
        text: "One night, King Janaka dreamed he was a hungry beggar with nothing to eat. Just as he found a little food — he woke up! He was back in his soft royal bed.",
      },
      {
        kind: "text",
        scene: "court",
        cast: ["janaka"],
        speaker: "janaka",
        text: "All day the king kept asking, “Is this real, or was that real? Am I a king who dreamed he was a beggar… or a beggar dreaming he’s a king?”",
      },
      {
        kind: "text",
        scene: "court",
        cast: ["ashtavakra", "janaka"],
        speaker: "ashtavakra",
        text: "Ashtavakra answered: “Neither this nor that. You, who saw this as well as that — only you are real.”",
      },
    ],
    teaches: ["The one who watches is more real than what is watched."],
    reflection: {
      question: "In a dream you can be a tiger or a bird. Who is the “you” who remembers the dream in the morning?",
      reveal: "The same you who is reading this right now! Dreams change and days change, but the one who watches stays the same.",
    },
    sources: [
      {
        label: "Sathya Sai, The Eternal Companion (Vol. 4, Issue 4)",
        url: "https://www.sathyasai.org/eternal-companion/volume4/issue4",
      },
    ],
    versionNotes: ["Later teaching tale — not in the Mahabharata. We could not trace it to a classical text."],
  },
  {
    id: "more-janaka-stories",
    title: "The King Whose Light Never Goes Out",
    tagline: "A burning city, a wise yogini, and a light inside.",
    sourceKind: "upanishad",
    sourceBadge: "Mahabharata Shanti Parva · Brihadaranyaka Upanishad 4.3",
    draft: true,
    pages: [
      {
        kind: "text",
        scene: "fire",
        cast: ["janaka"],
        speaker: "janaka",
        text: "Once, King Janaka’s city, Mithila, caught fire. Everyone panicked, but Janaka stayed calm. “Mithila burns,” he said, “but nothing of mine burns.” He knew his true Self could never burn.",
      },
      {
        kind: "text",
        scene: "court",
        cast: ["sulabha", "janaka"],
        speaker: "sulabha",
        text: "Another time, a wise woman yogi named Sulabha came to test Janaka. She told him: “My body is different from thine. But my soul is not different from thy soul.”",
      },
      {
        kind: "lights",
        scene: "night",
        cast: ["janaka", "yajnavalkya"],
        intro: "Janaka once asked the sage Yajnavalkya: “What is a person’s light?” Tap each light to put it out, and see what is left.",
        lights: [
          { label: "Sun", emoji: "☀️", question: "When the sun has set, what is the light?" },
          { label: "Moon", emoji: "🌙", question: "When the moon has set too?" },
          { label: "Fire", emoji: "🔥", question: "When the fire has gone out?" },
          { label: "Speech", emoji: "🗣️", question: "And when even speech is silent?" },
        ],
        finalAnswer: "“The Self itself is his light.”",
      },
    ],
    teaches: ["Your true Self is untouched, the same in everyone, and shines by its own light."],
    reflection: {
      question: "Sulabha said our bodies are different but our soul is not. What could that mean for how we treat others?",
      reveal: "If the same Self shines in everyone, then being kind to others is like being kind to yourself!",
    },
    sources: [
      { label: "Mahabharata, Shanti Parva 12.17, 12.218, 12.276 (“Mithila burns…”)" },
      {
        label: "Mahabharata, Shanti Parva 321 — Sulabha",
        url: "https://sacred-texts.com/hin/m12/m12c020.htm",
      },
      {
        label: "Brihadaranyaka Upanishad 4.3",
        url: "https://www.wisdomlib.org/hinduism/book/the-brihadaranyaka-upanishad/d/doc120049.html",
      },
    ],
    versionNotes: ["“Janaka” is a family title for the kings of Mithila, so these stories may be about different kings."],
  },
];

export function getStory(id: string) {
  return STORIES.find((s) => s.id === id);
}

export const SOURCE_KIND_LABEL: Record<Story["sourceKind"], string> = {
  mahabharata: "From the Mahabharata",
  purana: "From the Puranas",
  upanishad: "From the Mahabharata & Upanishads",
  "later-tradition": "Later teaching tale — not in the Mahabharata",
};
