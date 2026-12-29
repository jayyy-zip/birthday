import { Sparkles } from 'lucide-react';
import { GoldenSnitch } from '../components/GoldenSnitch';
import { SceneBackdrop } from '../components/SceneBackdrop';
import { birthdayConfig } from '../data/birthdayConfig';

interface FinaleSceneProps {
  onRevisitMemories: () => void;
}

export function FinaleScene({ onRevisitMemories }: FinaleSceneProps) {
  return (
    <section
      aria-labelledby="finale-heading"
      className="relative min-h-scene w-full flex flex-col items-center justify-center pt-24 pb-24 md:pb-12 px-5 sm:px-8 overflow-x-clip bg-surface"
    >
      <SceneBackdrop src={birthdayConfig.backgrounds.patronusFinale} />

      {/* Glowing Silver-Blue Patronus Aura & Midnight Gradient */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(184,195,212,0.22)_0%,transparent_55%)] animate-patronus"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-surface-container-low/75 via-surface/55 to-surface-container-low/95"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl w-full mx-auto text-center flex flex-col items-center gap-5 sm:gap-6">
        <span className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-silver-mist">
          Chapter VII · Finale
        </span>

        <p className="font-label text-sm sm:text-base font-semibold uppercase tracking-[0.18em] text-on-surface/90">
          ANOTHER CHAPTER BEGINS...
        </p>

        <h1
          id="finale-heading"
          tabIndex={-1}
          className="font-headline text-[clamp(1.75rem,1.2rem+2.4vw,3rem)] leading-[1.16] font-semibold tracking-[0.04em] text-primary outline-none"
        >
          HAPPY BIRTHDAY, {birthdayConfig.recipientName.toUpperCase()}!
        </h1>

        <p className="font-body italic text-lg sm:text-xl text-on-surface-variant max-w-prose">
          May you always find a little magic in the ordinary.
        </p>

        <GoldenSnitch secretMessage={birthdayConfig.finalMessage} />

        <div className="pt-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={onRevisitMemories}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-surface-container/85 text-on-surface border border-outline-gold/55 rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-colors duration-200 hover:border-primary hover:text-primary active:scale-[0.98]"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>REVISIT THE MEMORIES</span>
          </button>
        </div>
      </div>
    </section>
  );
}
