import { PensieveSlideshow } from '../components/PensieveSlideshow';
import { SceneBackdrop } from '../components/SceneBackdrop';
import { birthdayConfig } from '../data/birthdayConfig';
import { SlideshowState } from '../hooks/useSlideshow';

interface PensieveSceneProps {
  slideshow: SlideshowState;
  onContinue: () => void;
}

export function PensieveScene({ slideshow, onContinue }: PensieveSceneProps) {
  return (
    <section
      aria-labelledby="pensieve-heading"
      className="relative min-h-scene w-full flex flex-col items-center justify-center pt-20 sm:pt-24 pb-24 md:pb-10 px-4 sm:px-8 lg:px-12 overflow-x-clip bg-surface"
    >
      <SceneBackdrop
        src={birthdayConfig.backgrounds.pensieveChamber}
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />

      {/* Swirling Silver-Blue Pensieve Illumination */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_40%_52%,rgba(184,195,212,0.18)_0%,rgba(8,15,32,0.9)_62%,rgba(8,10,16,0.97)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_at_center,rgba(184,195,212,0.12)_0%,transparent_72%)] animate-fog-drift"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center gap-5 sm:gap-7">
        <header className="text-center flex flex-col gap-1.5 max-w-3xl">
          <span className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-silver-mist">
            Chapter V · The Pensieve
          </span>
          <h1
            id="pensieve-heading"
            tabIndex={-1}
            className="font-headline text-[clamp(1.35rem,1.05rem+1.5vw,2.2rem)] leading-tight font-medium tracking-[0.05em] text-on-surface outline-none"
          >
            MEMORIES STORED IN THE PENSIEVE
          </h1>
          <p className="font-editorial italic text-lg sm:text-xl text-silver-mist/90">
            Some moments deserve to live forever.
          </p>
        </header>

        <PensieveSlideshow
          memories={birthdayConfig.memories}
          slideshow={slideshow}
          onContinue={onContinue}
        />
      </div>
    </section>
  );
}
