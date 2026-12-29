import { useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BirthdayCake } from '../components/BirthdayCake';
import { SceneBackdrop } from '../components/SceneBackdrop';
import { birthdayConfig } from '../data/birthdayConfig';

interface GreatHallSceneProps {
  onContinue: () => void;
}

const FLOATING_CANDLES = [
  { height: 'h-10', width: 'w-1.5', offset: 'mt-0', delay: '0s', opacity: 'opacity-85' },
  { height: 'h-7', width: 'w-1', offset: 'mt-8', delay: '0.8s', opacity: 'opacity-65' },
  { height: 'h-12', width: 'w-2', offset: 'mt-3', delay: '0.4s', opacity: 'opacity-90' },
  { height: 'h-8', width: 'w-1', offset: 'mt-10', delay: '1.2s', opacity: 'opacity-65' },
  { height: 'h-10', width: 'w-1.5', offset: 'mt-2', delay: '0.6s', opacity: 'opacity-80' },
  { height: 'h-9', width: 'w-1.5', offset: 'mt-7', delay: '1.5s', opacity: 'opacity-75' },
  { height: 'h-8', width: 'w-1', offset: 'mt-4', delay: '1.0s', opacity: 'opacity-70' },
];

export function GreatHallScene({ onContinue }: GreatHallSceneProps) {
  const [wishMade, setWishMade] = useState(false);

  return (
    <section
      aria-labelledby="great-hall-heading"
      className="relative min-h-scene w-full flex flex-col items-center justify-center pt-24 pb-24 md:pb-12 px-5 sm:px-8 overflow-x-clip bg-midnight-blue"
    >
      <SceneBackdrop src={birthdayConfig.backgrounds.greatHall} priority="high" />

      {/* Golden Candlelight & Dark Atmospheric Scrim */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(199,166,106,0.16)_0%,rgba(8,10,16,0.86)_78%)]"
        aria-hidden="true"
      />

      {/* Multi-Depth Floating Enchanted Candles */}
      <div
        className="pointer-events-none absolute inset-x-0 top-16 sm:top-20 flex justify-around px-4 opacity-85"
        aria-hidden="true"
      >
        {FLOATING_CANDLES.map((candle, idx) => (
          <div
            key={idx}
            style={{ animationDelay: candle.delay }}
            className={`${candle.width} ${candle.height} ${candle.offset} ${candle.opacity} bg-warm-parchment/85 rounded-sm relative animate-float-slow`}
          >
            <span
              style={{ animationDelay: candle.delay }}
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-2 h-3.5 rounded-full bg-primary shadow-[0_0_10px_rgba(199,166,106,0.75)] animate-flicker"
            />
          </div>
        ))}
      </div>

      {/* Central Celebration Content */}
      <div className="relative z-10 max-w-3xl w-full mx-auto text-center flex flex-col items-center gap-4 sm:gap-5 my-auto">
        <span className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Chapter III · The Great Hall
        </span>

        <h1
          id="great-hall-heading"
          tabIndex={-1}
          className="font-headline text-[clamp(1.75rem,1.2rem+2.4vw,3rem)] leading-[1.16] font-semibold tracking-[0.06em] text-primary outline-none"
        >
          HAPPY BIRTHDAY, {birthdayConfig.recipientName.toUpperCase()}!
        </h1>

        <p className="font-editorial italic text-xl sm:text-2xl lg:text-3xl text-on-surface max-w-prose">
          {birthdayConfig.birthdaySubtitle}
        </p>

        <BirthdayCake wishMade={wishMade} />

        {/* Wish confirmation & next-scene transition */}
        <div aria-live="polite" className="min-h-[40px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {wishMade && (
              <m.p
                key="wish-sent"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-editorial italic text-xl sm:text-2xl text-primary bg-surface-container-low/75 px-5 py-1.5 rounded-full border border-primary/25 shadow-lg"
              >
                Your wish has been sent to the stars...
              </m.p>
            )}
          </AnimatePresence>
        </div>

        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          {!wishMade ? (
            <button
              type="button"
              onClick={() => setWishMade(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-surface-container-low/85 text-primary border border-primary/75 rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] transition-all duration-200 hover:bg-primary/15 hover:border-primary hover:shadow-[0_0_28px_rgba(199,166,106,0.28)] active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>MAKE A WISH</span>
            </button>
          ) : (
            <m.button
              type="button"
              onClick={onContinue}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-on-primary border border-warm-parchment/60 rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] shadow-[0_0_24px_rgba(199,166,106,0.3)] transition-colors duration-200 hover:bg-warm-parchment active:scale-[0.98]"
            >
              <span>CONTINUE TO THE MUSIC</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </m.button>
          )}
        </div>
      </div>
    </section>
  );
}
