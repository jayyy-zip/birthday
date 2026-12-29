# A Birthday at Hogwarts — A Magical Journey for Alisha

An interactive, cinematic seven-scene birthday storytelling web application created exclusively for **Alisha** (29 December), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React.

---

## Seven-Scene Experience

1. **Scene 01 · The Invitation** — Starlit Hogwarts-inspired castle threshold, drifting fog, golden dust particles, `29 DECEMBER` inscription, and cinematic entrance.
2. **Scene 02 · The Acceptance Letter** — Owl Post parchment envelope addressed to Alisha with an interactive burgundy wax seal that breaks open to unfold her invitation letter.
3. **Scene 03 · The Great Hall** — Floating enchanted candles, `"HAPPY BIRTHDAY, ALISHA!"`, animated multi-tier birthday cake, and interactive **MAKE A WISH** golden particle moment.
4. **Scene 04 · The Night We Met** — Persistent HTML5 `<audio>` turntable player wired to `/assets/music/the-night-we-met.mp3` (*"The Night We Met"* by Lord Huron), with rotating vinyl disc, sound waves, seek bar, volume slider, mute toggle, and persistent playback across scenes.
5. **Scene 05 · The Pensieve** — Silver-blue Pensieve chamber showcasing all 13 of Alisha's personal photographs with aspect-adaptive uncropped framing, gentle Ken Burns motion, crossfade transitions, swipe & keyboard controls, autoplay toggle, and miniature selector strip.
6. **Scene 06 · A Letter, Just for Alisha** — Candlelit Hogwarts library parchment letter with progressive typewriter animation and an instant reveal button.
7. **Scene 07 · Final Magical Surprise** — Patronus night-sky finale with an interactive winged Golden Snitch that bursts with starlight and reveals a hidden birthday note, plus a direct return to the Pensieve memories.

---

## Setup & Running Locally

### Prerequisites

- Node.js 18+ and npm

### Development Server

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

### Production Build & Preview

```bash
npm run build
npm run preview
```

---

## Customising Content & Media

All personalisation and asset paths live in [`src/data/birthdayConfig.ts`](src/data/birthdayConfig.ts):

- `recipientName` (`"Alisha"`) and `birthdayDate` (`"29 December"`)
- `audioSrc` (`/assets/music/the-night-we-met.mp3` placed in `public/assets/music/`)
- `MEMORY_ENTRIES` — filenames, captions, and dimensions for the photographs in `public/assets/memories/`
- `personalMessage` & `personalLetterClosing` — the Scene 06 personal letter and closing sentence
- `acceptanceLetter` — the Scene 02 Owl Post letter
- `finalMessage` — the Scene 07 Golden Snitch secret message
- `slideshowIntervalMs` — auto-advance timing for the Pensieve slideshow (default `5500` ms)
