import { useCallback, useEffect, useState } from 'react';

interface UseSlideshowOptions {
  totalSlides: number;
  intervalMs: number;
  isSceneActive: boolean;
}

export interface SlideshowState {
  currentIndex: number;
  isAutoPlaying: boolean;
  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
  toggleAutoPlay: () => void;
}

export function useSlideshow({
  totalSlides,
  intervalMs,
  isSceneActive,
}: UseSlideshowOptions): SlideshowState {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [interactionTick, setInteractionTick] = useState(0);

  const next = useCallback(() => {
    if (totalSlides <= 0) return;
    setCurrentIndex((prevIdx) => (prevIdx + 1) % totalSlides);
    setInteractionTick((t) => t + 1);
  }, [totalSlides]);

  const prev = useCallback(() => {
    if (totalSlides <= 0) return;
    setCurrentIndex((prevIdx) => (prevIdx - 1 + totalSlides) % totalSlides);
    setInteractionTick((t) => t + 1);
  }, [totalSlides]);

  const goTo = useCallback(
    (index: number) => {
      if (totalSlides <= 0) return;
      const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
      setCurrentIndex(normalized);
      setInteractionTick((t) => t + 1);
    },
    [totalSlides]
  );

  const toggleAutoPlay = useCallback(() => {
    setIsAutoPlaying((prev) => !prev);
  }, []);

  useEffect(() => {
    if (!isSceneActive || !isAutoPlaying || totalSlides <= 1) return;

    const timerId = window.setInterval(() => {
      setCurrentIndex((prevIdx) => (prevIdx + 1) % totalSlides);
    }, intervalMs);

    return () => {
      window.clearInterval(timerId);
    };
  }, [isSceneActive, isAutoPlaying, totalSlides, intervalMs, interactionTick]);

  return { currentIndex, isAutoPlaying, next, prev, goTo, toggleAutoPlay };
}
