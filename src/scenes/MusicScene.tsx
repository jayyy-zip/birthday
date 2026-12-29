import { MusicPlayer } from '../components/MusicPlayer';
import { SceneBackdrop } from '../components/SceneBackdrop';
import { birthdayConfig } from '../data/birthdayConfig';
import { AudioPlayerState } from '../hooks/useAudioPlayer';

interface MusicSceneProps {
  audio: AudioPlayerState;
  onContinue: () => void;
}

export function MusicScene({ audio, onContinue }: MusicSceneProps) {
  return (
    <section
      aria-label="Chapter IV: The Night We Met Music Experience"
      className="relative min-h-scene w-full flex flex-col items-center justify-center pt-24 pb-24 md:pb-12 px-5 sm:px-8 lg:px-12 overflow-x-clip bg-surface"
    >
      <SceneBackdrop
        src={birthdayConfig.backgrounds.entranceCastle}
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />

      {/* Moonlight Midnight Gradient */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(37,62,103,0.45)_0%,rgba(8,15,32,0.94)_75%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full">
        <MusicPlayer
          audio={audio}
          songTitle={birthdayConfig.songTitle}
          artist={birthdayConfig.artist}
          musicQuote={birthdayConfig.musicQuote}
          albumArtworkSrc={birthdayConfig.albumArtworkSrc}
          audioSrc={birthdayConfig.audioSrc}
          onContinue={onContinue}
        />
      </div>
    </section>
  );
}
