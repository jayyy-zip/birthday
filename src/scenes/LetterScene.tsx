import { Envelope } from '../components/Envelope';
import { birthdayConfig } from '../data/birthdayConfig';

interface LetterSceneProps {
  onContinue: () => void;
}

export function LetterScene({ onContinue }: LetterSceneProps) {
  return (
    <section
      aria-labelledby="letter-scene-heading"
      className="relative min-h-scene w-full flex flex-col items-center justify-center pt-24 pb-24 md:pb-12 px-5 sm:px-8 bg-surface overflow-x-clip"
    >
      {/* Subtle Golden Candlelight Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(199,166,106,0.14)_0%,rgba(8,10,16,0.92)_75%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl w-full mx-auto flex flex-col items-center gap-7 sm:gap-9">
        <div className="text-center flex flex-col gap-1.5">
          <span className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Chapter II · Owl Post
          </span>
          <h1
            id="letter-scene-heading"
            tabIndex={-1}
            className="font-editorial italic text-2xl sm:text-3xl lg:text-4xl font-medium text-on-surface outline-none"
          >
            {birthdayConfig.acceptanceLetter.envelopeHeading}
          </h1>
        </div>

        <Envelope onContinue={onContinue} />
      </div>
    </section>
  );
}
