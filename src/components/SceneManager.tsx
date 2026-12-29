import { useEffect, useRef } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { AudioPlayerState } from '../hooks/useAudioPlayer';
import { SlideshowState } from '../hooks/useSlideshow';
import { birthdayConfig } from '../data/birthdayConfig';
import { EntranceScene } from '../scenes/EntranceScene';
import { LetterScene } from '../scenes/LetterScene';
import { GreatHallScene } from '../scenes/GreatHallScene';
import { MusicScene } from '../scenes/MusicScene';
import { PensieveScene } from '../scenes/PensieveScene';
import { PersonalLetterScene } from '../scenes/PersonalLetterScene';
import { FinaleScene } from '../scenes/FinaleScene';
import { SCENES, SceneId } from './sceneMetadata';

interface SceneManagerProps {
  currentScene: SceneId;
  onNavigate: (scene: SceneId) => void;
  audio: AudioPlayerState;
  slideshow: SlideshowState;
}

export function SceneManager({
  currentScene,
  onNavigate,
  audio,
  slideshow,
}: SceneManagerProps) {
  const mainRef = useRef<HTMLElement | null>(null);
  const hasNavigatedRef = useRef(false);

  useEffect(() => {
    const meta = SCENES.find((s) => s.id === currentScene);
    if (meta) {
      document.title =
        currentScene === 1
          ? birthdayConfig.siteTitle
          : `${meta.shortTitle} | ${birthdayConfig.siteTitle}`;
    }

    if (!hasNavigatedRef.current) {
      hasNavigatedRef.current = true;
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });

    const focusTimer = window.setTimeout(() => {
      const heading = mainRef.current?.querySelector('h1');
      if (heading instanceof HTMLElement) {
        heading.focus({ preventScroll: true });
      }
    }, 80);

    return () => window.clearTimeout(focusTimer);
  }, [currentScene]);

  return (
    <main ref={mainRef} className="relative w-full min-h-scene">
      <AnimatePresence mode="wait">
        <m.div
          key={currentScene}
          initial={{ opacity: 0, scale: 1.012 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.992 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          {currentScene === 1 && <EntranceScene onEnter={() => onNavigate(2)} />}
          {currentScene === 2 && <LetterScene onContinue={() => onNavigate(3)} />}
          {currentScene === 3 && <GreatHallScene onContinue={() => onNavigate(4)} />}
          {currentScene === 4 && (
            <MusicScene audio={audio} onContinue={() => onNavigate(5)} />
          )}
          {currentScene === 5 && (
            <PensieveScene slideshow={slideshow} onContinue={() => onNavigate(6)} />
          )}
          {currentScene === 6 && <PersonalLetterScene onContinue={() => onNavigate(7)} />}
          {currentScene === 7 && <FinaleScene onRevisitMemories={() => onNavigate(5)} />}
        </m.div>
      </AnimatePresence>
    </main>
  );
}
