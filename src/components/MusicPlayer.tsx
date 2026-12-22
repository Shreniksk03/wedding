import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Floating Play/Pause pill in the top-right corner.
 * Attempts to play `/audio/romantic-wedding-music.mp3` softly on the user's
 * first tap or scroll interaction, with a gentle Web Audio API harp/piano
 * arpeggio fallback if the audio file is absent or cannot be decoded.
 */
export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const useSynthFallbackRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);

  const stopSynth = () => {
    if (synthTimerRef.current !== null) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  };

  const startSynth = () => {
    try {
      const AudioContextClass =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      // Romantic major-7th / add9 harp arpeggio in F major (warm, gentle, low volume)
      const notes = [349.23, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0];
      let step = 0;

      const playNote = () => {
        if (!isPlayingRef.current || !audioCtxRef.current) return;
        const now = audioCtxRef.current.currentTime;
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[step % notes.length], now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);

        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);
        osc.start(now);
        osc.stop(now + 1.95);
        step += 1;
      };

      stopSynth();
      playNote();
      synthTimerRef.current = window.setInterval(playNote, 680);
    } catch {
      // Ignore Web Audio errors on restricted devices
    }
  };

  const startPlayback = async () => {
    isPlayingRef.current = true;
    setIsPlaying(true);

    if (audioRef.current && !useSynthFallbackRef.current) {
      try {
        audioRef.current.volume = 0.35;
        await audioRef.current.play();
        return;
      } catch {
        // If file missing or blocked, fall back to soft synth
        useSynthFallbackRef.current = true;
      }
    }

    if (useSynthFallbackRef.current) {
      startSynth();
    }
  };

  const pausePlayback = () => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSynth();
  };

  const togglePlay = () => {
    setHasInteracted(true);
    if (isPlaying) {
      pausePlayback();
    } else {
      void startPlayback();
    }
  };

  useEffect(() => {
    const audio = new Audio('/audio/romantic-wedding-music.mp3');
    audio.loop = true;
    audio.preload = 'auto';
    audio.addEventListener('error', () => {
      useSynthFallbackRef.current = true;
    });
    audioRef.current = audio;

    const handleFirstInteraction = () => {
      if (hasInteracted) return;
      setHasInteracted(true);
      void startPlayback();
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { once: true, passive: true });
    window.addEventListener('scroll', handleFirstInteraction, { once: true, passive: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true, passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('scroll', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      audio.pause();
      stopSynth();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed top-4 right-4 z-50 md:right-[calc(50%-215px+16px)]">
      <motion.button
        type="button"
        onClick={togglePlay}
        whileTap={{ scale: 0.94 }}
        aria-label={isPlaying ? 'Pause romantic music' : 'Play romantic music'}
        className="flex items-center gap-2 rounded-full border border-[#C5A059]/45 bg-[#FFFDF9]/85 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#2D2622] uppercase shadow-[0_6px_20px_rgba(45,38,34,0.08)] backdrop-blur-md transition-colors hover:border-[#C5A059]"
      >
        <span className="relative flex h-2 w-2 items-center justify-center">
          {isPlaying && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C5A059] opacity-60" />
          )}
          <span
            className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
              isPlaying ? 'bg-[#C5A059]' : 'bg-[#2D2622]/40'
            }`}
          />
        </span>
        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5 text-[#C5A059]" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-[#2D2622]/60" />
        )}
        <span>{isPlaying ? 'Music On' : 'Music Off'}</span>
      </motion.button>
    </div>
  );
};
