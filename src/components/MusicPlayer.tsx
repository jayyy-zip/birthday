import { CSSProperties, useId, useState } from 'react';
import { AlertCircle, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import {
  AudioPlayerState,
  formatAudioTime,
  formatAudioTimeSpoken,
} from '../hooks/useAudioPlayer';

interface MusicPlayerProps {
  audio: AudioPlayerState;
  songTitle: string;
  artist: string;
  musicQuote: string;
  albumArtworkSrc: string;
  audioSrc: string;
  onContinue: () => void;
}

const SOUND_WAVE_BARS = [
  { baseHeight: 'h-3', duration: '0.85s', delay: '0s', tone: 'bg-primary/80' },
  { baseHeight: 'h-6', duration: '1.05s', delay: '0.12s', tone: 'bg-primary' },
  { baseHeight: 'h-4', duration: '0.92s', delay: '0.24s', tone: 'bg-silver-mist/75' },
  { baseHeight: 'h-7', duration: '1.15s', delay: '0.08s', tone: 'bg-primary' },
  { baseHeight: 'h-5', duration: '0.98s', delay: '0.32s', tone: 'bg-primary/85' },
  { baseHeight: 'h-6', duration: '1.12s', delay: '0.18s', tone: 'bg-silver-mist/75' },
  { baseHeight: 'h-3', duration: '0.9s', delay: '0.28s', tone: 'bg-primary/75' },
];

export function MusicPlayer({
  audio,
  songTitle,
  artist,
  musicQuote,
  albumArtworkSrc,
  audioSrc,
  onContinue,
}: MusicPlayerProps) {
  const [artworkMissing, setArtworkMissing] = useState(false);
  const progressId = useId();
  const volumeId = useId();

  const isUnavailable = audio.status === 'missing' || audio.status === 'error';
  const maxDuration = audio.duration > 0 ? audio.duration : 100;
  const currentSliderValue = audio.duration > 0 ? Math.min(audio.currentTime, audio.duration) : 0;

  const progressStyle = {
    '--attr-min': 0,
    '--attr-max': maxDuration,
    '--control-value': currentSliderValue,
  } as CSSProperties;

  const volumePercent = Math.round((audio.isMuted ? 0 : audio.volume) * 100);
  const volumeStyle = {
    '--attr-min': 0,
    '--attr-max': 100,
    '--control-value': volumePercent,
  } as CSSProperties;

  return (
    <div className="max-w-5xl w-full mx-auto grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-8 lg:gap-12">
      {/* Left: Rotating Vinyl Record Turntable */}
      <div className="md:col-span-6 flex items-center justify-center relative">
        <div
          className="pointer-events-none absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(199,166,106,0.16)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="relative p-4 sm:p-7 rounded-xl bg-surface-container-low/80 border border-outline-gold/35 shadow-[0_32px_80px_rgba(8,10,16,0.88)]">
          <div
            className={`relative w-44 h-44 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full bg-surface-container-low vinyl-grooves border-2 border-outline-gold/55 flex items-center justify-center shadow-2xl animate-spin-slow ${
              audio.isPlaying ? '' : 'paused-anim'
            }`}
          >
            {/* Subtle silver and gold light reflection */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_45deg,transparent_0deg,rgba(199,166,106,0.12)_55deg,transparent_125deg,rgba(184,195,212,0.1)_225deg,transparent_300deg)]"
              aria-hidden="true"
            />
            <div className="absolute inset-4 rounded-full border border-silver-mist/15" aria-hidden="true" />
            <div className="absolute inset-10 rounded-full border border-silver-mist/10" aria-hidden="true" />
            <div className="hidden sm:block absolute inset-16 rounded-full border border-silver-mist/15" aria-hidden="true" />

            {/* Circular Album Artwork Center Label */}
            {!artworkMissing ? (
              <img
                src={albumArtworkSrc}
                alt={`${songTitle} by ${artist} album artwork`}
                width={112}
                height={112}
                onError={() => setArtworkMissing(true)}
                className="w-20 h-20 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-primary shadow-inner"
              />
            ) : (
              <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-deep-navy border-2 border-primary flex flex-col items-center justify-center text-center p-2">
                <span className="font-headline text-xs text-primary">{artist}</span>
              </div>
            )}

            {/* Vinyl Center Spindle */}
            <div
              className="absolute w-4 h-4 rounded-full bg-surface-container-low border border-primary"
              aria-hidden="true"
            />
          </div>

          {/* Delicate Pivoting Tonearm */}
          <svg
            viewBox="0 0 80 180"
            className={`hidden sm:block absolute -right-2 top-5 w-16 h-40 text-silver-mist/75 fill-none stroke-current pointer-events-none transition-transform duration-500 ease-out ${
              audio.isPlaying ? 'rotate-0' : '-rotate-12'
            }`}
            style={{ transformOrigin: '56px 22px' }}
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="56" cy="22" r="12" fill="#101B35" stroke="#C7A66A" strokeWidth="1.5" />
            <path d="M56 22 L46 118 L24 148" strokeLinecap="round" />
            <rect
              x="18"
              y="144"
              width="12"
              height="18"
              rx="2"
              fill="#C7A66A"
              stroke="none"
              transform="rotate(28 24 153)"
            />
          </svg>
        </div>
      </div>

      {/* Right: Track Info, Sound Waves & Real HTML5 Controls */}
      <div className="md:col-span-6 flex flex-col items-center md:items-start gap-5 text-center md:text-left">
        <div className="flex flex-col gap-1.5">
          <span className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Chapter IV · The Musical Experience
          </span>
          <h1
            tabIndex={-1}
            className="font-headline text-3xl sm:text-4xl font-medium tracking-[0.04em] text-on-surface outline-none"
          >
            {songTitle.toUpperCase()}
          </h1>
          <p className="font-editorial italic text-xl sm:text-2xl text-silver-mist">{artist}</p>
        </div>

        <p className="font-body italic text-lg sm:text-xl text-on-surface-variant max-w-prose">
          &ldquo;{musicQuote}&rdquo;
        </p>

        {/* Animated Sound Waves (active strictly during real audio playback) */}
        <div className="flex items-end gap-1.5 h-7" aria-hidden="true">
          {SOUND_WAVE_BARS.map((bar, idx) => (
            <span
              key={idx}
              style={
                {
                  '--wave-duration': bar.duration,
                  '--wave-delay': bar.delay,
                } as CSSProperties
              }
              className={`w-1 rounded-full ${bar.tone} ${bar.baseHeight} origin-bottom ${
                audio.isPlaying ? 'animate-wave-bar' : 'opacity-45'
              }`}
            />
          ))}
        </div>

        {/* Real Progress / Seek Slider */}
        <div className="w-full flex flex-col gap-1">
          <label htmlFor={progressId} className="visually-hidden">
            Seek playback position in {songTitle}
          </label>
          <input
            id={progressId}
            type="range"
            min={0}
            max={maxDuration}
            step={0.25}
            value={currentSliderValue}
            disabled={audio.status !== 'ready'}
            aria-valuetext={
              audio.status === 'ready'
                ? `${formatAudioTimeSpoken(currentSliderValue)} of ${formatAudioTimeSpoken(audio.duration)}`
                : 'Audio not loaded'
            }
            onChange={(e) => audio.seek(Number(e.target.value))}
            style={progressStyle}
            className="hogwarts-range"
          />
          <div className="flex items-center justify-between font-label text-xs text-on-surface-variant tabular-nums">
            <span>{audio.status === 'ready' ? formatAudioTime(audio.currentTime) : '00:00'}</span>
            <span>{audio.status === 'ready' ? formatAudioTime(audio.duration) : '--:--'}</span>
          </div>
        </div>

        {/* Play/Pause, Mute & Volume Controls */}
        <div className="w-full flex flex-wrap items-center justify-center md:justify-between gap-4 pt-1">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void audio.togglePlay()}
              disabled={isUnavailable}
              aria-label={audio.isPlaying ? `Pause ${songTitle}` : `Play ${songTitle}`}
              className="w-14 h-14 rounded-full bg-primary text-on-primary border-2 border-warm-parchment/60 flex items-center justify-center shadow-[0_0_24px_rgba(199,166,106,0.35)] hover:bg-warm-parchment transition-colors duration-200 disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {audio.isPlaying ? (
                <Pause className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Play className="w-6 h-6 ml-0.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={audio.toggleMute}
              disabled={isUnavailable}
              aria-label={audio.isMuted ? 'Unmute music' : 'Mute music'}
              className="w-11 h-11 rounded-full border border-outline-gold/45 text-on-surface-variant hover:text-primary hover:border-primary flex items-center justify-center transition-colors duration-200 disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {audio.isMuted ? (
                <VolumeX className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Volume2 className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            {/* Volume Slider */}
            <div className="flex items-center gap-2 w-24 sm:w-28">
              <label htmlFor={volumeId} className="visually-hidden">
                Music volume
              </label>
              <input
                id={volumeId}
                type="range"
                min={0}
                max={100}
                step={1}
                value={volumePercent}
                disabled={isUnavailable}
                aria-valuetext={`${volumePercent} percent volume`}
                onChange={(e) => audio.setVolume(Number(e.target.value) / 100)}
                style={volumeStyle}
                className="hogwarts-range"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onContinue}
            className="w-full sm:w-auto px-7 py-3.5 bg-surface-container-low/85 text-primary border border-primary/70 rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-colors duration-200 hover:bg-primary/15 hover:border-primary active:scale-[0.98]"
          >
            STEP INTO THE PENSIEVE
          </button>
        </div>

        {/* Graceful missing-audio or error guidance */}
        {isUnavailable && (
          <div
            role="status"
            className="w-full rounded border border-outline-gold/40 bg-surface-container/80 px-4 py-3 text-left flex items-start gap-3"
          >
            <AlertCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-body text-sm sm:text-base text-on-surface-variant">
              To hear <span className="italic text-on-surface">{songTitle}</span>, place your
              audio file at{' '}
              <code className="font-label text-xs text-primary bg-surface-container-low px-1.5 py-0.5 rounded">
                public{audioSrc}
              </code>{' '}
              (or update <code className="font-label text-xs text-primary">audioSrc</code> in{' '}
              <code className="font-label text-xs text-primary">src/data/birthdayConfig.ts</code>).
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
