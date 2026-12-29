import { useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';

interface GoldenSnitchProps {
  secretMessage: string;
}

const SNITCH_SPARKS = [
  { x: -64, y: -34, delay: 0 },
  { x: -42, y: -52, delay: 0.05 },
  { x: -16, y: -58, delay: 0.08 },
  { x: 18, y: -56, delay: 0.04 },
  { x: 48, y: -48, delay: 0.1 },
  { x: 68, y: -28, delay: 0.06 },
  { x: -58, y: 20, delay: 0.12 },
  { x: 56, y: 22, delay: 0.14 },
];

export function GoldenSnitch({ secretMessage }: GoldenSnitchProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="relative flex flex-col items-center gap-1.5">
        {/* Magical glow burst & gold sparks upon revealing */}
        <AnimatePresence>
          {revealed && (
            <>
              <m.div
                initial={{ opacity: 0.95, scale: 0.4 }}
                animate={{ opacity: 0.25, scale: 1.85 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(199,166,106,0.65)_0%,rgba(232,217,186,0.28)_45%,transparent_72%)]"
                aria-hidden="true"
              />
              {SNITCH_SPARKS.map((spark, idx) => (
                <m.span
                  key={idx}
                  initial={{ opacity: 0.95, x: 0, y: 0, scale: 0.6 }}
                  animate={{ opacity: [0.95, 1, 0], x: spark.x, y: spark.y, scale: [0.8, 1.4, 0.3] }}
                  transition={{ duration: 1.25, delay: spark.delay, ease: 'easeOut' }}
                  className="pointer-events-none absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(199,166,106,0.85)]"
                  aria-hidden="true"
                />
              ))}
            </>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setRevealed(true)}
          aria-expanded={revealed}
          aria-label="Click the Golden Snitch to reveal a hidden personal message"
          className="group relative rounded-full p-2 transition-transform duration-300 hover:scale-105 cursor-pointer"
        >
          <svg
            viewBox="0 0 160 76"
            className="animate-snitch w-36 sm:w-44 h-auto drop-shadow-[0_0_22px_rgba(199,166,106,0.52)]"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="snitchGoldGradient" cx="38%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#F5EAD2" />
                <stop offset="50%" stopColor="#C7A66A" />
                <stop offset="100%" stopColor="#8C7242" />
              </radialGradient>
            </defs>

            {/* Left Feathered Wing */}
            <g className={revealed ? 'animate-wing-left-active' : 'animate-wing-left'}>
              <path
                d="M62 38 Q34 10 6 22 Q24 32 60 39"
                fill="rgba(232,217,186,0.22)"
                stroke="#E8D9BA"
                strokeWidth="1.4"
              />
              <path
                d="M60 40 Q32 22 14 32 Q32 38 60 42"
                fill="none"
                stroke="#B8C3D4"
                strokeWidth="1"
              />
            </g>

            {/* Right Feathered Wing */}
            <g className={revealed ? 'animate-wing-right-active' : 'animate-wing-right'}>
              <path
                d="M98 38 Q126 10 154 22 Q136 32 100 39"
                fill="rgba(232,217,186,0.22)"
                stroke="#E8D9BA"
                strokeWidth="1.4"
              />
              <path
                d="M100 40 Q128 22 146 32 Q128 38 100 42"
                fill="none"
                stroke="#B8C3D4"
                strokeWidth="1"
              />
            </g>

            {/* Metallic Sphere */}
            <circle
              cx="80"
              cy="42"
              r="16"
              fill="url(#snitchGoldGradient)"
              stroke="#E8D9BA"
              strokeWidth="1.2"
            />
            <path
              d="M67 36 Q80 43 93 36"
              fill="none"
              stroke="#080A10"
              strokeWidth="1"
              opacity="0.55"
            />
            <path
              d="M69 48 Q80 41 91 48"
              fill="none"
              stroke="#080A10"
              strokeWidth="1"
              opacity="0.45"
            />
            <circle cx="75" cy="36" r="2.2" fill="rgba(255,255,255,0.55)" />
          </svg>
        </button>

        <span className="font-label text-xs tracking-[0.06em] text-primary/90">
          {revealed
            ? 'The Golden Snitch opened its secret'
            : 'Click the Golden Snitch to unlock a secret'}
        </span>
      </div>

      <AnimatePresence>
        {revealed && (
          <m.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl bg-surface-parchment text-on-surface-parchment border border-outline-gold rounded-md px-6 sm:px-8 py-4 sm:py-5 shadow-[0_18px_48px_rgba(8,10,16,0.78)] parchment-texture"
          >
            <p className="font-editorial italic text-xl sm:text-2xl text-on-surface-parchment">
              &ldquo;{secretMessage}&rdquo;
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
