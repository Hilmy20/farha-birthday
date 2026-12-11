export interface ReasonCard {
  id: number;
  tag: string;
  title: string;
  note: string;
  doodle: "coffee" | "moon" | "sparkle" | "music" | "smile" | "flower";
  accent: string;
}

export interface MemoryMoment {
  id: string;
  caption: string;
  dateLabel: string;
  subnote: string;
  sticker: string;
  tilt: number;
  tapeColor: string;
  illustration: "cafe" | "sunset" | "rain" | "nightwalk";
  /** Optional: drop a real photo in public/photos/ and set imageSrc: "/photos/1.jpg" */
  imageSrc?: string;
}

export const BIRTHDAY_CONFIG = {
  recipientName: "Farha",
  senderName: "Yours, always",
  editionLabel: "Birthday Edition",
  heroSubtitle:
    "A quiet little corner of the internet, built just to celebrate you today.",
  envelopePrompt: "Sealed with something warm inside",

  cake: {
    heading: "Make a Wish",
    subheading:
      "Tap each candle to blow it out — or press the button below when you're ready.",
    wishUnlockedTitle: "Wish tucked away safely.",
    wishUnlockedMessage:
      "Whatever you just wished for, I hope this new year brings it closer to you — gently, and right on time. And I hope I get to be right there cheering you on for all of it.",
  },

  reasonsHeading: "Small Things I Adore About You",
  reasonsSubheading:
    "Not the grand dramatic stuff — just the quiet details that make you, you.",
  reasons: [
    {
      id: 1,
      tag: "Detail No. 01",
      title: "The way your eyes light up",
      note: "Whenever you tell a story about something you love, or spot good food on the menu — it's honestly my favorite view.",
      doodle: "sparkle",
      accent: "#f7e3de",
    },
    {
      id: 2,
      tag: "Detail No. 02",
      title: "Your unfiltered laugh",
      note: "Especially the one where you try to stay composed for half a second and completely lose it anyway.",
      doodle: "smile",
      accent: "#e8efe9",
    },
    {
      id: 3,
      tag: "Detail No. 03",
      title: "How calm feels around you",
      note: "Even an ordinary, slightly tiring Tuesday somehow feels lighter the moment I get to talk to you.",
      doodle: "moon",
      accent: "#f5ebd9",
    },
    {
      id: 4,
      tag: "Detail No. 04",
      title: "The care you put into people",
      note: "You notice the tiny things others walk right past, and you show up for the people you love without making a show of it.",
      doodle: "flower",
      accent: "#f2e4ec",
    },
    {
      id: 5,
      tag: "Detail No. 05",
      title: "Our effortless little routines",
      note: "Coffee runs, shared playlists, late-night random talks about nothing — everything just fits naturally with you.",
      doodle: "coffee",
      accent: "#e6edf3",
    },
    {
      id: 6,
      tag: "Detail No. 06",
      title: "Your quiet strength",
      note: "You handle things with so much grace, even on days when everything feels like a lot. I'm endlessly proud of you.",
      doodle: "music",
      accent: "#f6e7dc",
    },
  ] as ReasonCard[],

  momentsHeading: "Her Gallery",
  momentsSubheading:
    "A few of my favorite frames of you — tap any polaroid for a tiny sticker (or zoom in).",
  moments: [
    {
      id: "m1",
      caption: "Flowers & puppy ears",
      dateLabel: "Certified Cutie",
      subnote:
        "Still debating who looks prettier here: you or the bouquet. (Spoiler: it's not even close.)",
      sticker: "💐",
      tilt: -3,
      tapeColor: "#e8c5b8",
      illustration: "cafe",
      imageSrc: "/photos/farha-bouquet.jpg",
    },
    {
      id: "m2",
      caption: "Tiny heart alert",
      dateLabel: "Effortlessly Adorable",
      subnote:
        "One eye peeking through, one little finger heart — somehow 100% lethal levels of cute.",
      sticker: "🫶",
      tilt: 2.5,
      tapeColor: "#d5e0d4",
      illustration: "sunset",
      imageSrc: "/photos/farha-heart.jpg",
    },
    {
      id: "m3",
      caption: "The cool mirror check",
      dateLabel: "Monochrome Mood",
      subnote:
        "Serving calm, unbothered main-character energy like it's just a casual Tuesday.",
      sticker: "📸",
      tilt: -2,
      tapeColor: "#ead7be",
      illustration: "rain",
      imageSrc: "/photos/farha-mirror.jpg",
    },
    {
      id: "m4",
      caption: "Cozy glasses era",
      dateLabel: "Unfiltered Favorite",
      subnote:
        "Zero staging, slightly lo-fi, and still effortlessly my favorite face to look at.",
      sticker: "👓",
      tilt: 3,
      tapeColor: "#e4d4df",
      illustration: "nightwalk",
      imageSrc: "/photos/farha-glasses.jpg",
    },
  ] as MemoryMoment[],

  letter: {
    salutation: "Dear Farha,",
    paragraphs: [
      "Happy birthday.",
      "I wanted to make you something small and thoughtful rather than sending just another midnight text — a place you can come back to whenever you need a reminder of how appreciated you are.",
      "Being with you has a way of making everyday life feel warmer and softer around the edges. You make ordinary moments worth remembering, and you somehow bring out the calmest, happiest version of me just by being yourself.",
      "As you step into another year, I hope you always give yourself the same kindness you so easily give to everyone else. I hope your days stay gentle, your laughter stays loud, and your curiosities keep leading you to places that make you proud.",
      "Thank you for being my favorite person to share quiet mornings, random thoughts, and everything in between with. Here's to another year of growing, laughing, and collecting small, good memories together.",
    ],
    closing: "Happy birthday again, love.",
  },
};
