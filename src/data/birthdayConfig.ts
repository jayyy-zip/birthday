export type MediaOrientation = 'portrait' | 'landscape' | 'square';

export interface MemoryItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  date?: string;
  width?: number;
  height?: number;
  orientation?: MediaOrientation;
}

export interface BirthdayConfig {
  siteTitle: string;
  recipientName: string;
  birthdayDate: string;
  songTitle: string;
  artist: string;
  audioSrc: string;
  musicQuote: string;
  albumArtworkSrc: string;
  birthdaySubtitle: string;
  acceptanceLetter: {
    envelopeHeading: string;
    schoolTitle: string;
    officeSubtitle: string;
    greeting: string;
    paragraphs: string[];
    signOff: string;
    sender: string;
  };
  memories: MemoryItem[];
  slideshowIntervalMs: number;
  personalMessage: string;
  personalLetterClosing: string;
  finalMessage: string;
  backgrounds: {
    entranceCastle: string;
    greatHall: string;
    pensieveChamber: string;
    library: string;
    patronusFinale: string;
  };
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];

/**
 * Memory entries: [filename, caption, width, height].
 * Add or replace photos in public/assets/memories/ and update this list.
 */
const MEMORY_ENTRIES: [string, string, number, number][] = [
  ['IMG_20261123_190727_779_1.jpg', 'A quiet moment kept in silver light.', 1080, 1920],
  ['IMG_20261123_190727_781.jpg', 'Some moments hold their own gentle magic.', 1080, 1920],
  ['IMG_20261123_190728_851_3.jpg', 'Lighthearted frames worth keeping forever.', 1080, 1920],
  ['IMG_20261123_190729_253_4.jpg', 'A playful spark caught in time.', 1080, 1920],
  ['IMG_20261123_190729_273_5.jpg', 'Warmth that shines through effortlessly.', 1080, 1920],
  ['IMG_20261123_190729_482_6.jpg', 'Unfiltered moments, remembered fondly.', 1080, 1920],
  ['IMG_20261123_190729_613_7.jpg', 'Little expressions that make a memory yours.', 1080, 1920],
  ['IMG_20261123_190729_613_8.jpg', 'A smile worth preserving in the Pensieve.', 1080, 1920],
  ['IMG_20261123_190729_886_9.jpg', 'Stillness and quiet charm.', 1080, 1920],
  ['IMG_20261123_190738_713.jpg', 'A warm glow captured in passing.', 1080, 1920],
  ['IMG_20261123_190738_714_2.jpg', 'Joyful moments that never quite fade.', 720, 1280],
  ['IMG_20261123_190738_715_1.jpg', 'A fleeting motion held in memory.', 1080, 1920],
  ['IMG_20261123_190738_981_3.jpg', 'Soft light and an unforgettable chapter.', 1080, 1920],
];

const totalLabel = ROMAN[MEMORY_ENTRIES.length - 1] ?? String(MEMORY_ENTRIES.length);

export const birthdayConfig: BirthdayConfig = {
  siteTitle: 'A Birthday at Hogwarts — A Magical Journey for Alisha',
  recipientName: 'Alisha',
  birthdayDate: '29 December',
  songTitle: 'The Night We Met',
  artist: 'Lord Huron',
  audioSrc: '/assets/music/the-night-we-met.mp3',
  musicQuote: "Some songs don't just play. They take you somewhere.",
  albumArtworkSrc: '/assets/images/night-we-met-cover.jpg',
  birthdaySubtitle: 'To someone who makes the world a little more magical.',

  acceptanceLetter: {
    envelopeHeading: 'An Important Letter for Alisha',
    schoolTitle: 'Hogwarts School of Witchcraft & Wizardry',
    officeSubtitle: 'Office of Midnight Celebrations',
    greeting: 'Dear {name},',
    paragraphs: [
      'The stars have aligned, the candles are glowing and something extraordinary is waiting for you.',
      'On this special occasion, you are invited to step into a little world of magic, memories and happiness.',
      'Your celebration awaits.',
    ],
    signOff: 'With magical wishes,',
    sender: 'Your Secret Well-Wisher',
  },

  memories: MEMORY_ENTRIES.map(([filename, caption, width, height], index) => {
    const roman = ROMAN[index] ?? String(index + 1);
    return {
      id: `memory-${index + 1}`,
      src: `/assets/memories/${filename}`,
      alt: `Personal photograph of Alisha — Memory ${roman}`,
      caption,
      date: `Memory ${roman} of ${totalLabel}`,
      width,
      height,
      orientation: height > width ? 'portrait' : width > height ? 'landscape' : 'square',
    };
  }),

  slideshowIntervalMs: 5500,

  personalMessage:
    'Dear Alisha,\n\nOn this quiet December night, I wanted to gather a little starlight, warm candlelight, and your favourite music into a small world created just for you.\n\nThere is something genuinely special about the warmth, kindness, and lightness you bring into ordinary days. Today, on your birthday, I hope everything slows down just enough for you to feel celebrated, peaceful, and truly happy.',

  personalLetterClosing:
    'May this new chapter bring you more magic, happiness and beautiful memories than you could ever imagine.',

  finalMessage: 'Some people make ordinary moments unforgettable. Stay magical. Always.',

  backgrounds: {
    entranceCastle: '/assets/images/hogwarts-castle-night.jpg',
    greatHall: '/assets/images/great-hall-night.jpg',
    pensieveChamber: '/assets/images/pensieve-chamber.jpg',
    library: '/assets/images/hogwarts-library.jpg',
    patronusFinale: '/assets/images/patronus-finale.jpg',
  },
};

export function formatGreeting(template: string, recipientName: string): string {
  return template.replace(/\{name\}|\[HER NAME\]/g, recipientName);
}
