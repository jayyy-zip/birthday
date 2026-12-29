import { useCallback, useEffect, useRef, useState } from 'react';

export type AudioStatus = 'checking' | 'ready' | 'missing' | 'error';

export interface AudioPlayerState {
  status: AudioStatus;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  play: () => Promise<void>;
  pause: () => void;
  togglePlay: () => Promise<void>;
  toggleMute: () => void;
  setVolume: (nextVolume: number) => void;
  seek: (seconds: number) => void;
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '--:--';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatAudioTimeSpoken(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return 'unknown duration';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins} minute${mins === 1 ? '' : 's'} ${secs} second${secs === 1 ? '' : 's'}`;
}

export function useAudioPlayer(audioSrc: string): AudioPlayerState {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<AudioStatus>('checking');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    let cancelled = false;

    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = 'metadata';
      audio.volume = 0.85;
      audioRef.current = audio;
    }

    const audio = audioRef.current;

    const handleLoadedMetadata = () => {
      if (cancelled) return;
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
      setStatus('ready');
    };

    const handleDurationChange = () => {
      if (!cancelled && Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };

    const handleTimeUpdate = () => {
      if (!cancelled) setCurrentTime(audio.currentTime);
    };

    const handlePlay = () => {
      if (!cancelled) setIsPlaying(true);
    };

    const handlePause = () => {
      if (!cancelled) setIsPlaying(false);
    };

    const handleEnded = () => {
      if (!cancelled) {
        setIsPlaying(false);
        setCurrentTime(0);
      }
    };

    const handleVolumeChange = () => {
      if (!cancelled) {
        setIsMuted(audio.muted);
        setVolumeState(audio.volume);
      }
    };

    const handleError = () => {
      if (!cancelled) {
        setIsPlaying(false);
        setStatus('error');
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('durationchange', handleDurationChange);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('volumechange', handleVolumeChange);
    audio.addEventListener('error', handleError);

    setStatus('checking');
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);

    fetch(audioSrc, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type') ?? '';
        if (!res.ok || contentType.includes('text/html')) {
          audio.removeAttribute('src');
          audio.load();
          setStatus('missing');
          return;
        }
        audio.src = audioSrc;
        audio.load();
      })
      .catch(() => {
        if (cancelled) return;
        audio.src = audioSrc;
        audio.load();
      });

    return () => {
      cancelled = true;
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('durationchange', handleDurationChange);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('volumechange', handleVolumeChange);
      audio.removeEventListener('error', handleError);
    };
  }, [audioSrc]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        audioRef.current = null;
      }
    };
  }, []);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || status === 'missing' || status === 'error') return;
    if (!audio.getAttribute('src')) audio.src = audioSrc;
    try {
      await audio.play();
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
        setStatus('ready');
      }
    } catch {
      setIsPlaying(false);
    }
  }, [audioSrc, status]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || status === 'missing' || status === 'error') return;
    if (audio.paused) {
      await play();
    } else {
      pause();
    }
  }, [pause, play, status]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  }, []);

  const setVolume = useCallback((nextVolume: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.min(1, Math.max(0, nextVolume));
    audio.volume = clamped;
    if (clamped > 0 && audio.muted) audio.muted = false;
    setVolumeState(clamped);
    setIsMuted(audio.muted);
  }, []);

  const seek = useCallback(
    (seconds: number) => {
      const audio = audioRef.current;
      if (!audio || status !== 'ready') return;
      const maxSeek = Number.isFinite(audio.duration) ? audio.duration : duration;
      const clamped = Math.min(Math.max(0, seconds), maxSeek || 0);
      audio.currentTime = clamped;
      setCurrentTime(clamped);
    },
    [duration, status]
  );

  return {
    status,
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    play,
    pause,
    togglePlay,
    toggleMute,
    setVolume,
    seek,
  };
}
