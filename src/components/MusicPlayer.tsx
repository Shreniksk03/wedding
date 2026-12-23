import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

const AUDIO_SRC = '/wedding-song-final-v3.mp3?v=3';

/**
 * Floating Play/Pause pill in the top-right corner.
 * Uses a single declarative <audio> element pointing to `/wedding-song-final-v3.mp3?v=3`.
 * Starts playback only on explicit user tap/click (Android Chrome compliant).
 */
export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.volume = 0.45;
      await audio.play();
      setIsPlaying(true);
    } catch {
      // If browser blocks playback, keep state as off so user can tap Music On
      setIsPlaying(false);
    }
  };

  const pauseAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) {
      pauseAudio();
    } else {
      void playAudio();
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.pause();
    };
  }, []);

  return (
    <div className="fixed top-4 right-4 z-50 md:right-[calc(50%-215px+16px)]">
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        loop
        preload="metadata"
      />
      <motion.button
        type="button"
        onClick={togglePlay}
        whileTap={{ scale: 0.94 }}
        aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        className="flex items-center gap-2 rounded-full border border-[#C5A059]/45 bg-[#FFFDF9]/85 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#14213D] uppercase shadow-[0_6px_20px_rgba(20,33,61,0.08)] backdrop-blur-md transition-colors hover:border-[#C5A059]"
      >
        <span className="relative flex h-2 w-2 items-center justify-center">
          {isPlaying && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C5A059] opacity-60" />
          )}
          <span
            className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
              isPlaying ? 'bg-[#C5A059]' : 'bg-[#14213D]/40'
            }`}
          />
        </span>
        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5 text-[#C5A059]" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-[#14213D]/60" />
        )}
        <span>{isPlaying ? 'Music On' : 'Music Off'}</span>
      </motion.button>
    </div>
  );
};
