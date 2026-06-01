import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

export default function MusicPlayer({ triggerPlay }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [showVolume, setShowVolume] = useState(false);
  const audioRef = useRef(null);

  // Handle playing when triggered by parent component (e.g. Opening Gift Box)
  useEffect(() => {
    if (triggerPlay && audioRef.current) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log('Audio autoplay blocked by browser:', err));
    }
  }, [triggerPlay]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log('Failed to play audio:', err));
    }
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
      audioRef.current.muted = val === 0;
    }
  };

  return (
    <div 
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2 glass-panel p-2.5 rounded-full shadow-2xl"
      onMouseEnter={() => setShowVolume(true)}
      onMouseLeave={() => setShowVolume(false)}
      onClick={(e) => e.stopPropagation()}
    >
      {/* HTML5 Audio element */}
      <audio
        ref={audioRef}
        src="https://raw.githubusercontent.com/ExKave/hpbirthday/main/birthday.mp3"
        loop
        preload="auto"
      />

      {/* Play/Pause Button */}
      <button
        onClick={togglePlay}
        className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-r from-gold-accent to-gold-dark hover:scale-105 active:scale-95 transition-all text-[#08070d] glow-btn-gold cursor-pointer"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="translate-x-[1px]" />}
      </button>

      {/* Animated CSS-based Equalizer Visualizer */}
      <div className="flex items-end gap-[3px] px-2 h-7 w-12 justify-center">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`w-[3px] bg-gradient-to-t from-gold-dark to-gold-light rounded-t transition-all duration-150 ${
              isPlaying ? 'animate-equalizer' : 'h-1.5'
            }`}
            style={{
              animationDelay: `${i * 0.12}s`,
              animationDuration: `${0.6 + i * 0.08}s`
            }}
          />
        ))}
      </div>

      {/* Volume slider container */}
      <div 
        className={`flex items-center gap-2 transition-all duration-300 overflow-hidden ${
          showVolume ? 'w-24 opacity-100 px-1' : 'w-0 opacity-0'
        }`}
      >
        <button 
          onClick={() => {
            if (!audioRef.current) return;
            const newMute = !audioRef.current.muted;
            audioRef.current.muted = newMute;
            setVolume(newMute ? 0 : 0.5);
            audioRef.current.volume = newMute ? 0 : 0.5;
          }}
          className="text-gray-300 hover:text-white transition-colors cursor-pointer"
        >
          {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={handleVolumeChange}
          className="w-16 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-gold-accent"
        />
      </div>
    </div>
  );
}
