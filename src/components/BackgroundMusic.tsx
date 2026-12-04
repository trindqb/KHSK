import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

export const BackgroundMusic: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35;

    const tryPlay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        // Blocked by browser autoplay policy until first user interaction
        setIsPlaying(false);
      }
    };

    tryPlay();

    const unlockAudio = () => {
      if (userMuted) return;
      if (audio.paused) {
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };

    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, [userMuted]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      setUserMuted(false);
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      setUserMuted(true);
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/media/bg-music.mp3" loop preload="auto" />

      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
        className="fixed bottom-5 left-5 z-[65] flex items-center gap-2.5 px-3.5 py-2.5 rounded-full bg-[#061A36]/85 hover:bg-[#003B73] text-white border border-white/15 backdrop-blur-md shadow-[0_12px_30px_rgba(6,26,54,0.3)] transition-colors cursor-pointer"
      >
        <span
          className={`w-7 h-7 rounded-full flex items-center justify-center ${
            isPlaying ? 'bg-[#D71920] text-white' : 'bg-white/12 text-blue-200'
          }`}
        >
          {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </span>

        <div className="hidden sm:flex flex-col items-start leading-tight pr-1">
          <span className="text-[10px] uppercase tracking-wider text-blue-200/80 font-semibold">
            {isPlaying ? 'Đang phát nhạc nền' : 'Nhạc nền (Tắt)'}
          </span>
          <span className="text-xs font-bold text-white">Ngày Phiêu Diêu</span>
        </div>

        {/* Animated equalizer bars when playing */}
        {isPlaying && (
          <div className="flex items-end gap-[2px] h-3.5 pr-0.5" aria-hidden="true">
            {[0, 0.2, 0.4].map((delay, idx) => (
              <motion.span
                key={idx}
                animate={{ height: ['30%', '100%', '45%', '90%', '30%'] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.1,
                  delay,
                  ease: 'easeInOut',
                }}
                className="w-[3px] rounded-full bg-[#ff8589]"
              />
            ))}
          </div>
        )}
      </motion.button>
    </>
  );
};
