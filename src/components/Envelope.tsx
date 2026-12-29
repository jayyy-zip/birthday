import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { birthdayConfig, formatGreeting } from '../data/birthdayConfig';

interface EnvelopeProps {
  onContinue: () => void;
}

export function Envelope({ onContinue }: EnvelopeProps) {
  const [phase, setPhase] = useState<'closed' | 'breaking' | 'open'>('closed');
  const shouldReduceMotion = useReducedMotion();
  const timerRef = useRef<number | null>(null);
  const letterRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleOpen = () => {
    if (phase !== 'closed') return;
    if (shouldReduceMotion) {
      setPhase('open');
      return;
    }
    setPhase('breaking');
    timerRef.current = window.setTimeout(() => {
      setPhase('open');
    }, 460);
  };

  useEffect(() => {
    if (phase === 'open') {
      letterRef.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  const { acceptanceLetter, recipientName } = birthdayConfig;
  const greeting = formatGreeting(acceptanceLetter.greeting, recipientName);

  return (
    <div className="w-full flex flex-col items-center">
      <AnimatePresence mode="wait">
        {phase !== 'open' ? (
          <m.div
            key="closed-envelope"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg"
          >
            <button
              type="button"
              onClick={handleOpen}
              aria-label={`Open Hogwarts acceptance envelope addressed to ${recipientName}`}
              className="group w-full text-left bg-surface-parchment text-on-surface-parchment border border-outline-gold rounded-md p-6 sm:p-8 shadow-[0_32px_80px_rgba(8,10,16,0.9)] parchment-texture flex flex-col items-center justify-center gap-5 relative overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_32px_90px_rgba(199,166,106,0.25)]"
            >
              {/* Subtle animated golden candlelight halo */}
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(199,166,106,0.26),transparent_68%)] animate-patronus"
                aria-hidden="true"
              />

              {/* Animated Envelope Flap */}
              <m.svg
                viewBox="0 0 400 120"
                preserveAspectRatio="none"
                animate={
                  phase === 'breaking'
                    ? { scaleY: -0.75, opacity: 0.45 }
                    : { scaleY: 1, opacity: 1 }
                }
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'top center' }}
                className="w-[calc(100%+3rem)] sm:w-[calc(100%+4rem)] h-16 sm:h-20 -mt-6 sm:-mt-8 text-outline-gold/50 fill-none stroke-current relative z-10"
                strokeWidth="1.2"
                aria-hidden="true"
              >
                <path d="M0 0 L200 108 L400 0" />
              </m.svg>

              {/* Original Magical Birthday Crest */}
              <svg
                viewBox="0 0 80 80"
                className="w-12 h-12 sm:w-14 sm:h-14 text-on-surface-parchment/85 stroke-current fill-none -mt-3 relative z-10"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <path d="M40 8 L66 20 V44 C66 58 40 72 40 72 C40 72 14 58 14 44 V20 L40 8 Z" />
                <path d="M40 16 L44 32 L60 36 L44 40 L40 56 L36 40 L20 36 L36 32 Z" />
                <circle cx="40" cy="36" r="18" strokeDasharray="2 3" />
              </svg>

              <div className="text-center flex flex-col gap-1 relative z-10">
                <p className="font-headline text-base sm:text-lg tracking-[0.06em] text-on-surface-parchment">
                  By Owl Post · Strictly Personal
                </p>
                <p className="font-body italic text-base sm:text-lg text-on-surface-parchment/85">
                  Addressed to <span className="font-medium not-italic">{recipientName}</span> ·{' '}
                  <span>{birthdayConfig.birthdayDate}</span>
                </p>
              </div>

              {/* Burgundy Wax Seal */}
              <m.div
                animate={
                  phase === 'breaking'
                    ? { scale: [1, 1.18, 0.8], rotate: [0, -8, 12], opacity: [1, 1, 0] }
                    : { scale: 1, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 0.42 }}
                className="relative z-10 w-16 h-16 rounded-full bg-wax-burgundy text-on-wax-burgundy border-2 border-outline-gold/85 shadow-[0_6px_18px_rgba(8,10,16,0.45)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
              >
                <div className="w-12 h-12 rounded-full border border-on-wax-burgundy/40 flex items-center justify-center">
                  <span className="font-headline text-lg font-semibold">H</span>
                </div>
              </m.div>

              <span className="relative z-10 font-label text-[11px] sm:text-xs uppercase tracking-[0.14em] text-on-surface-parchment/75">
                {phase === 'breaking'
                  ? 'Breaking the wax seal...'
                  : 'Click the wax seal to open your letter'}
              </span>
            </button>
          </m.div>
        ) : (
          <m.article
            ref={letterRef}
            key="unfolded-letter"
            tabIndex={-1}
            initial={{ opacity: 0, y: 24, scaleY: 0.9 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top center' }}
            className="w-full max-w-2xl bg-surface-parchment text-on-surface-parchment border-2 border-outline-gold/75 rounded-md p-4 sm:p-8 shadow-[0_32px_80px_rgba(8,10,16,0.92)] parchment-texture outline-none"
          >
            <div className="border border-outline-gold/40 p-5 sm:p-8 flex flex-col gap-6">
              <header className="flex items-start sm:items-center justify-between gap-4 border-b border-outline-gold/40 pb-4">
                <div>
                  <h2 className="font-headline text-base sm:text-lg font-medium tracking-[0.04em] text-on-surface-parchment">
                    {acceptanceLetter.schoolTitle}
                  </h2>
                  <p className="font-editorial italic text-base sm:text-lg text-on-surface-parchment/80">
                    {acceptanceLetter.officeSubtitle}
                  </p>
                </div>
                <div
                  className="w-11 h-11 shrink-0 rounded-full bg-wax-burgundy text-on-wax-burgundy border border-outline-gold/75 flex items-center justify-center font-headline text-sm font-semibold shadow-sm"
                  aria-hidden="true"
                >
                  H
                </div>
              </header>

              <div className="flex flex-col gap-4 font-body text-lg sm:text-[21px] leading-relaxed text-on-surface-parchment max-w-prose">
                <p className="font-editorial italic text-xl sm:text-2xl text-on-surface-parchment">
                  {greeting}
                </p>

                {acceptanceLetter.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                <p className="italic pt-2">
                  {acceptanceLetter.signOff}
                  <br />
                  <span className="font-medium not-italic">{acceptanceLetter.sender}</span>
                </p>
              </div>

              <footer className="pt-4 flex justify-end border-t border-outline-gold/30">
                <button
                  type="button"
                  onClick={onContinue}
                  className="w-full sm:w-auto px-8 py-3.5 bg-on-surface-parchment text-surface-parchment border border-outline-gold rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] transition-colors duration-200 hover:bg-magical-blue active:scale-[0.98]"
                >
                  UNFOLD THE MAGIC
                </button>
              </footer>
            </div>
          </m.article>
        )}
      </AnimatePresence>
    </div>
  );
}
