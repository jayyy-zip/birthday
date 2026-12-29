import { useCallback, useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { Navigation } from './components/Navigation';
import { ParticleBackground } from './components/ParticleBackground';
import { SceneManager } from './components/SceneManager';
import { SceneId } from './components/sceneMetadata';
import { birthdayConfig } from './data/birthdayConfig';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { useSlideshow } from './hooks/useSlideshow';

export function App() {
  const [currentScene, setCurrentScene] = useState<SceneId>(1);
  const [visitedScenes, setVisitedScenes] = useState<Set<SceneId>>(() => new Set([1]));

  const audio = useAudioPlayer(birthdayConfig.audioSrc);
  const slideshow = useSlideshow({
    totalSlides: birthdayConfig.memories.length,
    intervalMs: birthdayConfig.slideshowIntervalMs,
    isSceneActive: currentScene === 5,
  });

  const handleNavigate = useCallback((nextScene: SceneId) => {
    setCurrentScene(nextScene);
    setVisitedScenes((prev) => {
      if (prev.has(nextScene)) return prev;
      const updated = new Set(prev);
      updated.add(nextScene);
      return updated;
    });
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-scene bg-surface text-on-surface">
          <ParticleBackground />
          <Navigation
            currentScene={currentScene}
            visitedScenes={visitedScenes}
            onNavigate={handleNavigate}
            audio={audio}
            songTitle={birthdayConfig.songTitle}
            artist={birthdayConfig.artist}
            birthdayDate={birthdayConfig.birthdayDate}
          />
          <SceneManager
            currentScene={currentScene}
            onNavigate={handleNavigate}
            audio={audio}
            slideshow={slideshow}
          />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
