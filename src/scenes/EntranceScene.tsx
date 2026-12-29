import { m } from 'framer-motion';
import { SceneBackdrop } from '../components/SceneBackdrop';
import { birthdayConfig } from '../data/birthdayConfig';

interface EntranceSceneProps {
  onEnter: () => void;
}

const STARS = [
  { top: '10%', left: '12%', size: 'w-1 h-1', delay: '0s' },
  { top: '16%', left: '28%', size: 'w-1.5 h-1.5', delay: '0.9s' },
  { top: '9%', left: '48%', size: 'w-1 h-1', delay: '1.7s' },
  { top: '14%', left: '66%', size: 'w-1.5 h-1.5', delay: '0.4s' },
  { top: '21%', left: '82%', size: 'w-1 h-1', delay: '2.2s' },
  { top: '27%', left: '19%', size: 'w-1 h-1', delay: '1.5s' },
  { top: '18%', left: '90%', size: 'w-1.5 h-1.5', delay: '2.8s' },
  { top: '24%', left: '54%', size: 'w-1 h-1', delay: '0.7s' },
];

const CASTLE_WINDOW_MOTES = [
  { top: '46%', left: '34%', delay: '0.2s' },
  { top: '43%', left: '47%', delay: '1.3s' },
  { top: '49%', left: '52%', delay: '2.1s' },
  { top: '45%', left: '61%', delay: '0.8s' },
];

export function EntranceScene({ onEnter }: EntranceSceneProps) {
  return (
    <section
      aria-labelledby="entrance-heading"
      className="relative min-h-scene w-full flex flex-col justify-end pt-24 pb-24 md:pb-14 px-5 sm:px-8 lg:px-12 overflow-x-clip overflow-y-hidden bg-midnight-blue"
    >
      <SceneBackdrop
        src={birthdayConfig.backgrounds.entranceCastle}
        priority="high"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
      />

      {/* Subtle Starfield, Moonlight Glow & Warm Castle Window Shimmer */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {STARS.map((star, idx) => (
          <span
            key={idx}
            style={{ top: star.top, left: star.left, animationDelay: star.delay }}
            className={`absolute ${star.size} rounded-full bg-warm-parchment/85 shadow-[0_0_8px_rgba(232,217,186,0.6)] animate-twinkle`}
          />
        ))}
        {CASTLE_WINDOW_MOTES.map((mote, idx) => (
          <span
            key={`mote-${idx}`}
            style={{ top: mote.top, left: mote.left, animationDelay: mote.delay }}
            className="absolute w-2 h-2 rounded-full bg-primary/45 blur-[2px] animate-flicker"
          />
        ))}
        <div className="absolute -top-24 left-1/4 w-[520px] h-[340px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(184,195,212,0.16)_0%,transparent_70%)]" />
      </div>

      {/* Atmospheric Vignette & Lower-Third Scrim */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,transparent_22%,rgba(8,10,16,0.88)_95%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-surface-container-low via-surface-container-low/90 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-14 h-48 bg-[radial-gradient(ellipse_at_center,rgba(184,195,212,0.14)_0%,transparent_72%)] animate-fog-drift"
        aria-hidden="true"
      />

      {/* Editorial Lower-Third Hero Composition */}
      <m.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-5xl w-full mx-auto flex flex-col md:flex-row md:items-end justify-between gap-7 md:gap-10 pb-2 sm:pb-4"
      >
        <div className="max-w-2xl flex flex-col gap-3 sm:gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Chapter I · The Invitation
            </span>
            <span className="h-3 w-px bg-outline-gold/45" aria-hidden="true" />
            <span className="font-headline text-xs sm:text-sm font-medium uppercase tracking-[0.24em] text-warm-parchment/90">
              {birthdayConfig.birthdayDate.toUpperCase()}
            </span>
          </div>

          <h1
            id="entrance-heading"
            tabIndex={-1}
            className="font-headline text-[clamp(1.8rem,1.2rem+2.5vw,3rem)] leading-[1.16] font-semibold tracking-[0.04em] text-on-surface outline-none"
          >
            Somewhere beyond the ordinary world...
          </h1>

          <p className="font-editorial italic text-[clamp(1.3rem,1.05rem+1.1vw,2rem)] leading-snug text-on-surface-variant">
            A little magic is waiting for you, {birthdayConfig.recipientName}.
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-3 shrink-0 w-full md:w-auto">
          <button
            type="button"
            onClick={onEnter}
            className="group relative w-full md:w-auto px-8 py-4 bg-surface-container-low/85 text-primary border border-primary/80 rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] transition-all duration-200 hover:bg-primary/15 hover:border-primary hover:shadow-[0_0_28px_rgba(199,166,106,0.3)] active:scale-[0.98]"
          >
            ENTER THE WIZARDING WORLD
          </button>
          <p className="font-body italic text-sm sm:text-base text-on-surface-variant/85">
            Created exclusively for {birthdayConfig.recipientName} · {birthdayConfig.birthdayDate}
          </p>
        </div>
      </m.div>
    </section>
  );
}
