import { useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Disc3,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AudioPlayerState, formatAudioTime } from '../hooks/useAudioPlayer';
import { SCENES, SceneId } from './sceneMetadata';

interface NavigationProps {
  currentScene: SceneId;
  visitedScenes: Set<SceneId>;
  onNavigate: (scene: SceneId) => void;
  audio: AudioPlayerState;
  songTitle: string;
  artist: string;
  birthdayDate: string;
}

export function Navigation({
  currentScene,
  visitedScenes,
  onNavigate,
  audio,
  songTitle,
  artist,
  birthdayDate,
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeMeta = SCENES.find((s) => s.id === currentScene) ?? SCENES[0];
  const canGoPrev = currentScene > 1;
  const nextSceneId = (currentScene + 1) as SceneId;
  const canGoNext = currentScene < 7 && visitedScenes.has(nextSceneId);

  const timeDisplay =
    audio.status === 'ready'
      ? `${formatAudioTime(audio.currentTime)} / ${formatAudioTime(audio.duration)}`
      : audio.status === 'missing'
        ? 'Audio Missing'
        : audio.status === 'error'
          ? 'Audio Error'
          : '00:00 / --:--';

  const isAudioUnavailable = audio.status === 'missing' || audio.status === 'error';
  const progressPercent =
    audio.status === 'ready' && audio.duration > 0
      ? Math.min(100, Math.max(0, (audio.currentTime / audio.duration) * 100))
      : 0;

  const canJumpToMusicScene = visitedScenes.has(4) && currentScene !== 4;

  const handleSelectScene = (sceneId: SceneId) => {
    if (!visitedScenes.has(sceneId)) return;
    setMobileMenuOpen(false);
    onNavigate(sceneId);
  };

  return (
    <>
      {/* Top Global Minimal Header */}
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-surface-container-low/90 border-b border-outline-gold/25 backdrop-blur-sm"
        style={{
          paddingTop: 'max(0.5rem, env(safe-area-inset-top, 0px))',
          paddingBottom: '0.5rem',
          paddingLeft: 'max(1rem, env(safe-area-inset-left, 0px))',
          paddingRight: 'max(1rem, env(safe-area-inset-right, 0px))',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Emblem + Current Scene Title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => handleSelectScene(1)}
              aria-label="Return to The Invitation"
              className="w-8 h-8 shrink-0 rounded-full border border-outline-gold/55 bg-surface-container/80 flex items-center justify-center text-primary hover:border-primary hover:bg-primary/10 transition-colors duration-200"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-none stroke-current"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
              </svg>
            </button>

            <div className="h-4 w-px bg-outline-gold/25 shrink-0" aria-hidden="true" />

            <div className="flex items-baseline gap-2.5 min-w-0">
              <span className="hidden md:inline font-label text-xs font-semibold tracking-[0.12em] uppercase text-primary whitespace-nowrap">
                {activeMeta.title}
              </span>
              <span className="md:hidden font-label text-xs font-semibold tracking-[0.08em] uppercase text-primary whitespace-nowrap">
                {activeMeta.shortTitle}
              </span>
              <span className="hidden xl:inline font-editorial italic text-sm text-on-surface-variant/85 shrink-0">
                {birthdayDate}
              </span>
            </div>
          </div>

          {/* Desktop 7-Scene Progress Indicator (spaced cleanly to prevent overlapping targets) */}
          <nav
            aria-label="Story scenes"
            className="hidden sm:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-outline-gold/20 bg-surface-container-low/75 shrink-0"
          >
            {SCENES.map((scene) => {
              const isActive = scene.id === currentScene;
              const isVisited = visitedScenes.has(scene.id);
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => handleSelectScene(scene.id)}
                  disabled={!isVisited}
                  aria-current={isActive ? 'step' : undefined}
                  aria-label={
                    isVisited
                      ? `Go to ${scene.title}`
                      : `${scene.title} (unlocks as the story unfolds)`
                  }
                  className={`h-2.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-7 bg-primary shadow-[0_0_10px_rgba(199,166,106,0.5)]'
                      : isVisited
                        ? 'w-2.5 bg-warm-parchment/65 hover:bg-primary/90 cursor-pointer'
                        : 'w-2.5 bg-outline/50 opacity-45 cursor-not-allowed'
                  }`}
                />
              );
            })}
          </nav>

          {/* Mobile Compact Chapter Stepper + Chapter Switcher */}
          <div className="flex sm:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => canGoPrev && handleSelectScene((currentScene - 1) as SceneId)}
              disabled={!canGoPrev}
              aria-label="Previous visited chapter"
              className="w-9 h-9 rounded-full border border-outline-gold/35 text-on-surface-variant flex items-center justify-center disabled:opacity-35 disabled:cursor-not-allowed hover:border-primary hover:text-primary transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Open chapter list"
              className="h-9 px-2.5 rounded-full border border-outline-gold/40 bg-surface-container/80 text-primary flex items-center gap-1 font-label text-[11px] font-semibold tracking-[0.08em]"
            >
              <span>{activeMeta.roman}/VII</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  mobileMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => canGoNext && handleSelectScene(nextSceneId)}
              disabled={!canGoNext}
              aria-label="Next visited chapter"
              className="w-9 h-9 rounded-full border border-outline-gold/35 text-on-surface-variant flex items-center justify-center disabled:opacity-35 disabled:cursor-not-allowed hover:border-primary hover:text-primary transition-colors"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Desktop Compact Persistent Music Player */}
          <div className="hidden md:flex items-center gap-2.5 px-3 py-1 rounded-full bg-surface-container/85 border border-outline-gold/30 shrink-0">
            <button
              type="button"
              onClick={() => void audio.togglePlay()}
              disabled={isAudioUnavailable}
              aria-label={
                isAudioUnavailable
                  ? `${songTitle} unavailable`
                  : audio.isPlaying
                    ? `Pause ${songTitle}`
                    : `Play ${songTitle}`
              }
              className="w-7 h-7 inline-flex items-center justify-center rounded-full bg-primary/15 text-primary hover:bg-primary/25 transition-colors duration-200 disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {audio.isPlaying ? (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
              )}
            </button>

            <div className="flex items-center gap-2 pr-1">
              {canJumpToMusicScene ? (
                <button
                  type="button"
                  onClick={() => handleSelectScene(4)}
                  className="font-label text-xs text-on-surface hover:text-primary transition-colors whitespace-nowrap"
                >
                  {songTitle}
                </button>
              ) : (
                <span className="font-label text-xs text-on-surface whitespace-nowrap">
                  {songTitle}
                </span>
              )}
              <span className="font-label text-xs text-on-surface-variant tabular-nums whitespace-nowrap">
                {timeDisplay}
              </span>
            </div>

            <div className="h-3.5 w-px bg-outline-gold/25" aria-hidden="true" />

            <button
              type="button"
              onClick={audio.toggleMute}
              disabled={isAudioUnavailable}
              aria-label={audio.isMuted ? 'Unmute music' : 'Mute music'}
              className="w-7 h-7 inline-flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors duration-200 disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {audio.isMuted ? (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Chapter Menu Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile chapter switcher"
            className="sm:hidden mt-2 pt-2 pb-1 border-t border-outline-gold/20 flex flex-col gap-1"
          >
            {SCENES.map((scene) => {
              const isActive = scene.id === currentScene;
              const isVisited = visitedScenes.has(scene.id);
              return (
                <button
                  key={scene.id}
                  type="button"
                  disabled={!isVisited}
                  onClick={() => handleSelectScene(scene.id)}
                  className={`w-full px-3 py-2 rounded text-left flex items-center justify-between font-label text-xs transition-colors ${
                    isActive
                      ? 'bg-primary/15 text-primary border border-primary/40'
                      : isVisited
                        ? 'text-on-surface hover:bg-surface-container'
                        : 'text-on-surface-variant/45 cursor-not-allowed'
                  }`}
                >
                  <span>{scene.title}</span>
                  <span className="text-[11px] uppercase tracking-[0.1em]">
                    {isActive ? 'Current' : isVisited ? 'Open' : 'Locked'}
                  </span>
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Mobile Compact Persistent Music Bar (Bottom Dock) */}
      <aside
        aria-label="Persistent music controller"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-container-low/95 border-t border-outline-gold/25 backdrop-blur-sm"
        style={{
          paddingTop: '0.5rem',
          paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom, 0px))',
          paddingLeft: 'max(1rem, env(safe-area-inset-left, 0px))',
          paddingRight: 'max(1rem, env(safe-area-inset-right, 0px))',
        }}
      >
        {/* Subtle Real-Time Audio Progress Hairline */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] bg-outline/25 pointer-events-none"
          aria-hidden="true"
        >
          <div
            className="h-full bg-primary transition-[width] duration-300 ease-linear"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => void audio.togglePlay()}
              disabled={isAudioUnavailable}
              aria-label={
                isAudioUnavailable
                  ? `${songTitle} unavailable`
                  : audio.isPlaying
                    ? `Pause ${songTitle}`
                    : `Play ${songTitle}`
              }
              className="w-11 h-11 shrink-0 rounded-full bg-primary/15 text-primary border border-outline-gold/45 flex items-center justify-center disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {audio.isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
              )}
            </button>
            <div className="flex flex-col min-w-0">
              <span className="font-label text-xs font-semibold text-on-surface truncate">
                {songTitle}
              </span>
              <span className="font-label text-[11px] text-on-surface-variant tabular-nums truncate">
                {artist} · {timeDisplay}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {canJumpToMusicScene && (
              <button
                type="button"
                onClick={() => handleSelectScene(4)}
                aria-label="Open full music player scene"
                className="w-11 h-11 rounded-full text-on-surface-variant hover:text-primary flex items-center justify-center"
              >
                <Disc3
                  className={`w-4 h-4 ${audio.isPlaying ? 'animate-spin-slow' : ''}`}
                  aria-hidden="true"
                />
              </button>
            )}
            <button
              type="button"
              onClick={audio.toggleMute}
              disabled={isAudioUnavailable}
              aria-label={audio.isMuted ? 'Unmute music' : 'Mute music'}
              className="w-11 h-11 rounded-full text-on-surface-variant hover:text-primary flex items-center justify-center disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {audio.isMuted ? (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
