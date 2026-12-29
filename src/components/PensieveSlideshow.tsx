import { CSSProperties, TouchEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImageOff, Pause, Play } from 'lucide-react';
import { MediaOrientation, MemoryItem } from '../data/birthdayConfig';
import { SlideshowState } from '../hooks/useSlideshow';

interface PensieveSlideshowProps {
  memories: MemoryItem[];
  slideshow: SlideshowState;
  onContinue: () => void;
}

interface ImageDims {
  width: number;
  height: number;
  orientation: MediaOrientation;
}

function classifyOrientation(width: number, height: number): MediaOrientation {
  if (Math.abs(width - height) / Math.max(width, height) < 0.08) return 'square';
  return height > width ? 'portrait' : 'landscape';
}

export function PensieveSlideshow({
  memories,
  slideshow,
  onContinue,
}: PensieveSlideshowProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [measuredDims, setMeasuredDims] = useState<Record<string, ImageDims>>({});
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  // Allow keyboard Left / Right arrow navigation while Scene 05 is mounted
  useEffect(() => {
    const handleWindowKeyDown = (event: globalThis.KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        slideshow.next();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        slideshow.prev();
      }
    };

    window.addEventListener('keydown', handleWindowKeyDown);
    return () => {
      window.removeEventListener('keydown', handleWindowKeyDown);
    };
  }, [slideshow]);

  if (memories.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center flex flex-col items-center gap-4 p-6 rounded border border-silver-mist/25 bg-surface-container-low/75">
        <p className="font-editorial italic text-xl text-on-surface">
          The Pensieve is awaiting your memories.
        </p>
        <p className="font-body text-base text-silver-mist">
          Add photographs under <code className="text-primary">public/assets/memories/</code> and
          list them in <code className="text-primary">src/data/birthdayConfig.ts</code>.
        </p>
        <button
          type="button"
          onClick={onContinue}
          className="px-7 py-3 bg-surface-container-low/85 text-primary border border-primary/70 rounded-sm font-label text-xs uppercase tracking-[0.14em]"
        >
          READ YOUR LETTER
        </button>
      </div>
    );
  }

  const safeIndex = Math.min(slideshow.currentIndex, memories.length - 1);
  const currentMemory = memories[safeIndex];
  const isImageMissing = Boolean(failedSrcs[currentMemory.src]);

  // Resolve dimensions from runtime measurement or asset manifest defaults
  const dims: ImageDims = measuredDims[currentMemory.src] ?? {
    width: currentMemory.width ?? 1080,
    height: currentMemory.height ?? 1920,
    orientation:
      currentMemory.orientation ??
      classifyOrientation(currentMemory.width ?? 1080, currentMemory.height ?? 1920),
  };

  const isPortrait = dims.orientation === 'portrait';
  const aspectRatioValue = `${dims.width} / ${dims.height}`;

  const frameStyle: CSSProperties = isPortrait
    ? {
        aspectRatio: aspectRatioValue,
        height: 'min(56dvh, 520px)',
        maxWidth: '100%',
      }
    : {
        aspectRatio: aspectRatioValue,
        width: '100%',
        maxWidth: '42rem',
        maxHeight: 'min(52dvh, 480px)',
      };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) {
        slideshow.next();
      } else {
        slideshow.prev();
      }
    }
  };

  const formattedCounter = `${String(safeIndex + 1).padStart(2, '0')} / ${String(memories.length).padStart(2, '0')}`;

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10">
      {/* Left/Center: Luminous Silver-Blue Pensieve Stage */}
      <div className="lg:col-span-7 flex items-center justify-center gap-3 sm:gap-5 relative">
        <button
          type="button"
          onClick={slideshow.prev}
          aria-label="Previous memory"
          className="hidden sm:flex shrink-0 w-11 h-11 rounded-full border border-silver-mist/40 bg-surface-container-low/75 text-silver-mist hover:text-primary hover:border-primary items-center justify-center transition-colors duration-200 z-10"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <figure className="relative flex flex-col items-center justify-center max-w-full">
          {/* Concentric Silver-Blue Pensieve Basin Mist Aura */}
          <div
            className="pointer-events-none absolute -inset-6 sm:-inset-8 rounded-full bg-[radial-gradient(circle_at_center,rgba(184,195,212,0.2)_0%,rgba(37,62,103,0.12)_48%,transparent_72%)] animate-pensieve-ripple"
            aria-hidden="true"
          />

          {/* Aspect-Adaptive Pensieve Frame (zero face cropping, preserves original colors) */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ ...frameStyle, touchAction: 'pan-y' }}
            className="relative flex items-center justify-center overflow-hidden rounded-md border border-silver-mist/40 bg-surface-container-low/85 shadow-[0_0_75px_rgba(184,195,212,0.22)]"
          >
            {/* Subtle silver rim glow */}
            <div
              className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-inset ring-silver-mist/25 z-20"
              aria-hidden="true"
            />

            <AnimatePresence initial={false}>
              <m.div
                key={`${safeIndex}-${currentMemory.src}`}
                initial={{ opacity: 0, scale: 0.988 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
                className="absolute inset-0 flex items-center justify-center p-1.5 sm:p-2"
              >
                {!isImageMissing ? (
                  <img
                    src={currentMemory.src}
                    alt={currentMemory.alt}
                    loading="eager"
                    onLoad={(e) => {
                      const img = e.currentTarget;
                      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                        setMeasuredDims((prev) => {
                          if (prev[currentMemory.src]) return prev;
                          return {
                            ...prev,
                            [currentMemory.src]: {
                              width: img.naturalWidth,
                              height: img.naturalHeight,
                              orientation: classifyOrientation(
                                img.naturalWidth,
                                img.naturalHeight
                              ),
                            },
                          };
                        });
                      }
                    }}
                    onError={() =>
                      setFailedSrcs((prev) => ({ ...prev, [currentMemory.src]: true }))
                    }
                    className="w-full h-full object-contain rounded-[3px] animate-ken-burns"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-3 text-center px-6 py-8 max-w-xs">
                    <ImageOff className="w-9 h-9 text-silver-mist/60" aria-hidden="true" />
                    <p className="font-editorial italic text-lg text-on-surface">
                      Memory {safeIndex + 1} awaits its photograph
                    </p>
                    <p className="font-body text-sm text-silver-mist/85">
                      Check image path{' '}
                      <code className="font-label text-xs text-primary">
                        public{currentMemory.src}
                      </code>
                    </p>
                  </div>
                )}
              </m.div>
            </AnimatePresence>
          </div>
        </figure>

        <button
          type="button"
          onClick={slideshow.next}
          aria-label="Next memory"
          className="hidden sm:flex shrink-0 w-11 h-11 rounded-full border border-silver-mist/40 bg-surface-container-low/75 text-silver-mist hover:text-primary hover:border-primary items-center justify-center transition-colors duration-200 z-10"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Right: Pensieve Chronicle, Controls & Memory Selector */}
      <div className="lg:col-span-5 w-full max-w-lg mx-auto flex flex-col gap-4 sm:gap-5">
        {/* Mobile Prev/Next Row */}
        <div className="flex sm:hidden w-full items-center justify-between px-1">
          <button
            type="button"
            onClick={slideshow.prev}
            aria-label="Previous memory"
            className="w-11 h-11 rounded-full border border-silver-mist/35 bg-surface-container-low/80 text-silver-mist flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <span className="font-label text-xs text-silver-mist/80 tracking-[0.06em]">
            Swipe photo or tap arrows
          </span>
          <button
            type="button"
            onClick={slideshow.next}
            aria-label="Next memory"
            className="w-11 h-11 rounded-full border border-silver-mist/35 bg-surface-container-low/80 text-silver-mist flex items-center justify-center"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="rounded-md border border-silver-mist/25 bg-surface-container-low/75 p-5 sm:p-6 flex flex-col gap-4 shadow-[0_24px_60px_rgba(8,10,16,0.7)]">
          <div className="flex items-center justify-between gap-3 border-b border-silver-mist/15 pb-3">
            <span className="font-label text-xs tracking-[0.12em] uppercase text-silver-mist/90">
              {currentMemory.date ?? `Memory ${safeIndex + 1}`}
            </span>
            <span
              aria-label={`Photo ${safeIndex + 1} of ${memories.length}`}
              className="font-label text-sm font-semibold text-primary tabular-nums"
            >
              {formattedCounter}
            </span>
          </div>

          {currentMemory.caption && (
            <p className="font-editorial italic text-xl sm:text-2xl text-on-surface leading-snug min-h-[3.5rem] flex items-center">
              {currentMemory.caption}
            </p>
          )}

          {/* Autoplay Control */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={slideshow.toggleAutoPlay}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-silver-mist/35 bg-surface-container/75 font-label text-xs text-silver-mist hover:text-primary hover:border-primary transition-colors duration-200"
            >
              {slideshow.isAutoPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause Slideshow</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Play Slideshow</span>
                </>
              )}
            </button>

            <span className="hidden sm:inline font-label text-[11px] text-silver-mist/70">
              Arrow keys or click below
            </span>
          </div>

          {/* Desktop Miniature Memory Strip / Mobile Dot Indicators */}
          <div
            role="group"
            aria-label="Memory slide indicators"
            className="hidden sm:grid grid-cols-7 gap-2 pt-1"
          >
            {memories.map((memory, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={memory.id}
                  type="button"
                  onClick={() => slideshow.goTo(idx)}
                  aria-label={`View memory ${idx + 1} of ${memories.length}`}
                  aria-current={active ? 'true' : undefined}
                  className={`relative aspect-[3/4] rounded-sm overflow-hidden border transition-all duration-200 ${
                    active
                      ? 'border-primary ring-1 ring-primary/60 shadow-[0_0_12px_rgba(199,166,106,0.45)] scale-105 opacity-100'
                      : 'border-silver-mist/25 opacity-55 hover:opacity-90 hover:border-silver-mist/60'
                  }`}
                >
                  {!failedSrcs[memory.src] ? (
                    <img
                      src={memory.src}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span className="w-full h-full flex items-center justify-center bg-surface-container font-label text-[10px] text-silver-mist">
                      {idx + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Memory slide dots"
            className="flex sm:hidden flex-wrap items-center justify-center gap-2 pt-1"
          >
            {memories.map((memory, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={memory.id}
                  type="button"
                  onClick={() => slideshow.goTo(idx)}
                  aria-label={`View memory ${idx + 1} of ${memories.length}`}
                  aria-current={active ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    active
                      ? 'w-5 bg-primary shadow-[0_0_8px_rgba(199,166,106,0.5)]'
                      : 'w-2 bg-outline/75 hover:bg-silver-mist'
                  }`}
                />
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="w-full px-8 py-3.5 bg-surface-container-low/90 text-primary border border-primary/75 rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-colors duration-200 hover:bg-primary/15 hover:border-primary active:scale-[0.98]"
        >
          READ YOUR LETTER
        </button>
      </div>
    </div>
  );
}
