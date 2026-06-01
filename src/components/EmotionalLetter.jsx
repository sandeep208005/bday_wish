import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayConfig } from '../birthdayConfig';
import { Sparkles } from 'lucide-react';

export default function EmotionalLetter({ onNextStage }) {
  const [revealedLines, setRevealedLines] = useState([]);
  const [showButton, setShowButton] = useState(false);
  const [floatingGlints, setFloatingGlints] = useState([]);

  const letterLines = [
    `Dear ${birthdayConfig.bestieName || 'Ankita Ji'},`,
    "Thank you for being such an inspiring and wonderful presence in my life.",
    "Every memory with you is special, and I cherish them all.",
    birthdayConfig.greetingsMessage,
    "I wish you happiness, success, and endless smiles on your birthday and always.",
    "With lots of love,",
    "Your Friend ❤️"
  ];

  // Animate lines typing/revealing
  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < letterLines.length) {
        setRevealedLines((prev) => [...prev, letterLines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
        setShowButton(true);
      }
    }, 2000); // Reveal a new line every 2 seconds

    return () => clearInterval(interval);
  }, []);

  // Spawn small decorative star glints within the card
  useEffect(() => {
    const spawnGlint = () => {
      const newGlint = {
        id: Math.random(),
        x: Math.random() * 80 + 10,
        driftX: Math.random() * 10 - 5,
        size: Math.random() * 10 + 6,
        delay: Math.random() * 0.5,
        duration: Math.random() * 3 + 2.5
      };
      setFloatingGlints((prev) => [...prev.slice(-15), newGlint]); // Keep last 15 elements
    };

    const glintTimer = setInterval(spawnGlint, 800);
    return () => clearInterval(glintTimer);
  }, []);

  return (
    <div className="min-h-svh w-full flex flex-col items-center justify-center px-4 py-8 z-10 select-none overflow-y-auto no-scrollbar">
      
      {/* Animated Envelope / Cream Parchment Card wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, type: 'spring' }}
        className="relative w-full max-w-md bg-[#faf7ef] text-gray-800 rounded-3xl p-8 shadow-2xl border-2 border-gold-accent/40 flex flex-col items-start min-h-[460px] overflow-hidden"
      >
        {/* Luxury Inner double gold outline border */}
        <div className="absolute inset-4 border border-gold-accent/25 rounded-2xl pointer-events-none" />
        <div className="absolute inset-5 border border-gold-accent/15 rounded-2xl pointer-events-none" />
        
        {/* Gold wax stamp seal background decoration (Ankita Ji's monogram A) */}
        <div className="absolute right-8 top-8 w-12 h-12 bg-gold-accent/10 rounded-full border-2 border-double border-gold-accent/40 flex items-center justify-center text-gold-dark font-serif font-black text-xl opacity-40 shadow-inner">
          A
        </div>

        {/* Text Area */}
        <div className="pl-4 pr-4 py-4 w-full font-handwriting text-2xl leading-loose text-gray-700 select-text selection:bg-amber-100 z-10">
          <AnimatePresence>
            {revealedLines.map((line, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className={`mb-4 ${
                  idx === 0 
                    ? 'font-bold text-gold-dark text-3xl' 
                    : idx === letterLines.length - 1 || idx === letterLines.length - 2 
                    ? 'text-right pr-4 font-bold text-gray-500' 
                    : ''
                }`}
              >
                {line}
              </motion.p>
            ))}
          </AnimatePresence>
        </div>

        {/* Internal floating gold sparkles decoration */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <AnimatePresence>
            {floatingGlints.map((g) => (
              <motion.div
                key={g.id}
                initial={{ y: '110%', x: `${g.x}%`, opacity: 0, scale: 0 }}
                animate={{ y: '-10%', x: `${g.x + g.driftX}%`, opacity: [0, 0.75, 0.75, 0], scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: g.duration, ease: 'easeOut' }}
                style={{ position: 'absolute' }}
                className="text-gold-accent/75"
              >
                <Sparkles size={g.size} fill="currentColor" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Action Button after letters print */}
      <div className="h-20 mt-8 flex items-center justify-center w-full z-10">
        <AnimatePresence>
          {showButton && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={onNextStage}
              className="px-10 py-4 rounded-full bg-gradient-to-r from-gold-dark via-gold-accent to-gold-dark text-[#08070d] font-black text-sm tracking-widest uppercase glow-btn-gold hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
            >
              Enter the Celebration Vault! 🎆
            </motion.button>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
