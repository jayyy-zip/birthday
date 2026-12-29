import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { SceneBackdrop } from '../components/SceneBackdrop';
import { birthdayConfig } from '../data/birthdayConfig';

interface PersonalLetterSceneProps {
  onContinue: () => void;
}

export function PersonalLetterScene({ onContinue }: PersonalLetterSceneProps) {
  const fullText = birthdayConfig.personalMessage;
  const shouldReduceMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(() =>
    shouldReduceMotion ? fullText.length : 0
  );

  const isComplete = visibleCount >= fullText.length;

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisibleCount(fullText.length);
      return;
    }

    if (isComplete) {
      return;
    }

    const timer = window.setInterval(() => {
      setVisibleCount((prev) => {
        if (prev + 1 >= fullText.length) {
          window.clearInterval(timer);
          return fullText.length;
        }
        return prev + 1;
      });
    }, 22);

    return () => {
      window.clearInterval(timer);
    };
  }, [fullText, shouldReduceMotion, isComplete]);

  const revealAll = () => {
    setVisibleCount(fullText.length);
  };

  return (
    <section
      aria-labelledby="personal-letter-heading"
      className="relative min-h-scene w-full flex flex-col items-center justify-center pt-24 pb-24 md:pb-12 px-5 sm:px-8 overflow-x-clip bg-surface"
    >
      <SceneBackdrop
        src={birthdayConfig.backgrounds.library}
        className="absolute inset-0 w-full h-full object-cover opacity-45"
      />

      {/* Candlelit Library Atmospheric Vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(199,166,106,0.12)_0%,rgba(8,10,16,0.9)_80%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-2xl w-full mx-auto flex flex-col items-center gap-5 sm:gap-6">
        <span className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Chapter VI · The Library
        </span>

        <article className="w-full bg-surface-parchment text-on-surface-parchment border-2 border-outline-gold/75 rounded-md p-4 sm:p-8 shadow-[0_32px_80px_rgba(8,10,16,0.92)] parchment-texture">
          <div className="border border-outline-gold/40 p-5 sm:p-8 flex flex-col gap-5 sm:gap-6">
            <header className="flex items-center justify-between gap-4 border-b border-outline-gold/40 pb-4">
              <h1
                id="personal-letter-heading"
                tabIndex={-1}
                className="font-headline text-xl sm:text-2xl lg:text-3xl font-medium tracking-[0.04em] text-on-surface-parchment outline-none"
              >
                A LETTER, JUST FOR YOU
              </h1>

              {/* Decorative Quill SVG */}
              <svg
                viewBox="0 0 32 32"
                className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 text-on-surface-parchment/75 fill-none stroke-current"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <path d="M26 4C18 6 10 14 7 24L4 28L8 25C18 22 24 14 26 4Z" />
                <path d="M7 24L18 13" />
              </svg>
            </header>

            <div className="grid font-editorial italic font-medium text-xl sm:text-[23px] leading-relaxed text-on-surface-parchment max-w-prose">
              {/* Reserve exact final height so Reveal button & footer never shift during typing */}
              <p
                aria-hidden="true"
                className="[grid-area:1/1] whitespace-pre-line opacity-0 pointer-events-none select-none"
              >
                {fullText}
              </p>
              <p className="[grid-area:1/1] whitespace-pre-line">
                {fullText.slice(0, visibleCount)}
                {!isComplete && (
                  <span
                    className="inline-block w-[2px] h-[1.05em] bg-on-surface-parchment/70 align-middle ml-0.5 animate-pulse"
                    aria-hidden="true"
                  />
                )}
              </p>
            </div>

            <div className="min-h-[28px] flex items-center justify-between">
              {!isComplete ? (
                <button
                  type="button"
                  onClick={revealAll}
                  className="font-label text-xs font-semibold uppercase tracking-[0.12em] text-on-surface-parchment/85 underline underline-offset-4 hover:text-wax-burgundy transition-colors"
                >
                  Reveal complete letter
                </button>
              ) : (
                <span className="font-label text-[11px] uppercase tracking-[0.14em] text-on-surface-parchment/60">
                  {birthdayConfig.birthdayDate} · Written for {birthdayConfig.recipientName}
                </span>
              )}
            </div>

            <footer className="border-t border-outline-gold/40 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-body italic text-lg sm:text-xl text-on-surface-parchment/90">
                {birthdayConfig.personalLetterClosing}
              </p>
              <button
                type="button"
                onClick={onContinue}
                className="w-full sm:w-auto shrink-0 px-7 py-3 bg-on-surface-parchment text-surface-parchment border border-outline-gold rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] hover:bg-magical-blue transition-colors duration-200 active:scale-[0.98]"
              >
                FINAL SURPRISE
              </button>
            </footer>
          </div>
        </article>
      </div>
    </section>
  );
}
