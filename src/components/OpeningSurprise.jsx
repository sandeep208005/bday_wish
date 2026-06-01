import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function OpeningSurprise({ onOpenComplete }) {
  const [isOpened, setIsOpened] = useState(false);
  const [orbs, setOrbs] = useState([]);

  const triggerConfetti = () => {
    const goldPalette = ['#d4af37', '#f7e7b4', '#ffffff', '#b8860b', '#e2e8f0'];
    
    // Left side blast
    confetti({
      particleCount: 70,
      spread: 55,
      colors: goldPalette,
      origin: { x: 0.3, y: 0.6 }
    });
    // Right side blast
    confetti({
      particleCount: 70,
      spread: 55,
      colors: goldPalette,
      origin: { x: 0.7, y: 0.6 }
    });
    
    const end = Date.now() + 1500;
    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }
      confetti({
        startVelocity: 25,
        spread: 360,
        ticks: 50,
        colors: goldPalette,
        origin: { x: Math.random(), y: Math.random() - 0.2 }
      });
    }, 200);
  };

  const spawnOrbs = () => {
    // Generate floating golden light spheres / lanterns
    const newOrbs = Array.from({ length: 15 }).map((_, i) => {
      const xVal = Math.random() * 80 + 10;
      const xDrift = xVal + (Math.random() * 12 - 6);
      return {
        id: i,
        x: xVal,
        xDrift: xDrift,
        delay: Math.random() * 0.5,
        duration: Math.random() * 3 + 3,
        size: Math.random() * 24 + 16 // px
      };
    });
    setOrbs(newOrbs);
  };

  const handleOpen = () => {
    if (isOpened) return;
    setIsOpened(true);
    triggerConfetti();
    spawnOrbs();

    // Transition to next page
    setTimeout(() => {
      onOpenComplete();
    }, 3200);
  };

  return (
    <div className="relative w-full h-svh flex flex-col items-center justify-center overflow-hidden z-40 bg-[#08070d]/95">
      {/* Sparkles / Bokeh overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12),transparent_70%)] pointer-events-none" />

      {/* Floating Text Greeting */}
      <motion.div
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="text-center px-4 mb-14 select-none pointer-events-none z-10"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-white to-gold-accent text-glow-gold">
          A Special Surprise For Ankita Ji ✨
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm mt-3.5 tracking-widest font-light uppercase">
          Tap the luxury gift chest to reveal your surprise
        </p>
      </motion.div>

      {/* Luxury Gift Box Container */}
      <div className="relative w-64 h-64 flex items-center justify-center z-10 cursor-pointer">
        {/* Pulsing Backlight */}
        <div className="absolute w-52 h-52 rounded-full bg-gold-accent/10 blur-3xl animate-pulse-slow pointer-events-none" />

        <motion.div
          onClick={handleOpen}
          whileHover={{ scale: isOpened ? 1 : 1.03 }}
          whileTap={{ scale: isOpened ? 1 : 0.97 }}
          className="relative w-44 h-44 flex flex-col items-center justify-end"
        >
          {/* Ribbon Bow on top (Golden Ribbon) */}
          <AnimatePresence>
            {!isOpened && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ y: -160, opacity: 0, rotate: 30, transition: { duration: 0.8, ease: 'easeOut' } }}
                className="absolute top-[0px] w-14 h-6 bg-gradient-to-r from-gold-accent to-gold-light rounded-full flex items-center justify-center z-30 shadow-lg border border-gold-dark/40"
              >
                <div className="absolute w-7 h-5 rounded-full border-2 border-white/50 rotate-12" />
                <div className="absolute w-7 h-5 rounded-full border-2 border-white/50 -rotate-12" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Gift Box Lid (Obsidian & Gold) */}
          <motion.div
            animate={isOpened ? { y: -75, x: 25, rotate: 20, opacity: 0 } : { y: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute top-10 w-44 h-9 bg-gradient-to-r from-[#1b1926] to-[#0e0d16] border border-gold-accent/20 rounded shadow-md z-20 flex items-center justify-center"
          >
            {/* Lid Gold Ribbon */}
            <div className="absolute inset-y-0 w-8 bg-gradient-to-r from-gold-accent to-gold-light border-x border-[#08070d]/30" />
          </motion.div>

          {/* Gift Box Body */}
          <motion.div
            animate={isOpened ? { scaleY: 0.92, scaleX: 1.03, y: 8 } : { y: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="w-40 h-26 bg-gradient-to-r from-[#151320] to-[#0c0b13] border-x border-b border-gold-accent/20 rounded-b-md shadow-2xl relative z-10"
          >
            {/* Box Vertical Gold Ribbon */}
            <div className="absolute inset-x-0 mx-auto w-8 h-full bg-gradient-to-r from-gold-accent to-gold-light border-x border-[#08070d]/30" />

            {/* Glowing Core light */}
            {isOpened && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1.6 }}
                className="absolute inset-0 bg-[radial-gradient(circle,rgba(247,231,180,0.6)_0%,transparent_70%)] mix-blend-screen pointer-events-none"
              />
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Gold Orbs overlay */}
      <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
        <AnimatePresence>
          {orbs.map((orb) => (
            <motion.div
              key={orb.id}
              initial={{ y: '110vh', x: `${orb.x}vw`, opacity: 0 }}
              animate={{ 
                y: '-20vh', 
                x: [`${orb.x}vw`, `${orb.xDrift}vw`, `${orb.x}vw`],
                opacity: [0, 0.75, 0.75, 0]
              }}
              transition={{ 
                y: { duration: orb.duration, delay: orb.delay, ease: 'easeOut' },
                x: { duration: orb.duration, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: orb.duration }
              }}
              style={{
                position: 'absolute',
                width: orb.size,
                height: orb.size,
                background: 'radial-gradient(circle, rgba(247,231,180,0.85) 0%, rgba(212,175,55,0.4) 70%, transparent 100%)',
                borderRadius: '50%',
                boxShadow: '0 0 15px rgba(212, 175, 55, 0.55), inset -2px -2px 5px rgba(255,255,255,0.2)',
              }}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
