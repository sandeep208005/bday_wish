import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayConfig } from '../birthdayConfig';
import { Sparkles, Clock, Heart } from 'lucide-react';

export default function BirthdayGreetings({ onNextStage }) {
  const [friendshipDiff, setFriendshipDiff] = useState({ years: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [ageDiff, setAgeDiff] = useState({ years: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Quote rotation
  useEffect(() => {
    const quoteTimer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % birthdayConfig.quotes.length);
    }, 4500);
    return () => clearInterval(quoteTimer);
  }, []);

  // Ticking counters calculation
  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();

      // 1. Friendship counter
      const fStart = new Date(birthdayConfig.friendshipStartDate);
      const fDiffMs = now - fStart;
      const fSecs = Math.floor(fDiffMs / 1000);
      const fMins = Math.floor(fSecs / 60);
      const fHrs = Math.floor(fMins / 60);
      const fDays = Math.floor(fHrs / 24);
      setFriendshipDiff({
        years: Math.floor(fDays / 365),
        days: fDays % 365,
        hours: fHrs % 24,
        minutes: fMins % 60,
        seconds: fSecs % 60
      });

      // 2. Age counter
      const bStart = new Date(birthdayConfig.birthdayDate);
      const bDiffMs = now - bStart;
      const bSecs = Math.floor(bDiffMs / 1000);
      const bMins = Math.floor(bSecs / 60);
      const bHrs = Math.floor(bMins / 60);
      const bDays = Math.floor(bHrs / 24);
      setAgeDiff({
        years: Math.floor(bDays / 365),
        days: bDays % 365,
        hours: bHrs % 24,
        minutes: bMins % 60,
        seconds: bSecs % 60
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-svh w-full flex flex-col items-center justify-start px-4 py-8 overflow-y-auto no-scrollbar z-10">
      
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="text-center mt-6 mb-4"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-gold-accent bg-gold-accent/10 mb-2 border border-gold-accent/20">
          <Sparkles size={12} className="animate-spin text-gold-accent" /> Today is a special day!
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold-accent to-gold-dark text-glow-gold font-serif">
          Happy Birthday, {birthdayConfig.bestieName}! 🎂✨
        </h2>
      </motion.div>

      {/* Main Content Layout */}
      <div className="w-full max-w-md flex flex-col gap-6 select-none z-10">
        
        {/* Animated Royal Cake Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center items-center py-2"
        >
          <div className="relative w-36 h-36 flex flex-col items-center justify-end">
            {/* Candle Flame */}
            <div className="absolute top-[18px] w-3 h-5 bg-gradient-to-t from-gold-accent to-[#ef4444] rounded-full animate-pulse shadow-[0_0_12px_#d4af37] origin-bottom scale-[1.2] animate-bounce" />
            {/* Candle */}
            <div className="absolute top-[35px] w-2 h-10 bg-gradient-to-r from-gold-accent to-white rounded-t-sm" />
            
            {/* Cake Top Layer */}
            <div className="w-24 h-10 bg-gradient-to-r from-[#211e2f] to-[#12111b] rounded-t-lg border border-gold-accent/30 shadow-md relative z-10">
              <div className="absolute bottom-1 w-full flex justify-between px-2">
                <div className="w-1.5 h-1.5 rounded-full bg-gold-accent" />
                <div className="w-1.5 h-1.5 rounded-full bg-gold-accent" />
                <div className="w-1.5 h-1.5 rounded-full bg-gold-accent" />
                <div className="w-1.5 h-1.5 rounded-full bg-gold-accent" />
              </div>
            </div>

            {/* Cake Bottom Layer */}
            <div className="w-32 h-12 bg-gradient-to-r from-[#171524] to-[#0c0b13] border-x border-b border-gold-accent/30 rounded-t-lg shadow-2xl relative z-0 flex items-center justify-center">
              <span className="text-gold-accent font-bold text-xs tracking-widest font-serif">{birthdayConfig.bestieName.toUpperCase()}</span>
              <div className="absolute top-0 w-full flex justify-around">
                <div className="w-2 h-2 bg-gold-accent/70 rounded-b-md" />
                <div className="w-2 h-1 bg-gold-accent/70 rounded-b-md" />
                <div className="w-2 h-3 bg-gold-accent/70 rounded-b-md" />
              </div>
            </div>
            
            {/* Golden Plate */}
            <div className="w-38 h-2 bg-gradient-to-r from-gold-dark via-gold-accent to-gold-dark rounded-full shadow-lg border-t border-white/10" />
          </div>
        </motion.div>

        {/* Counter 1: Time Blessed on Earth */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-4.5 rounded-2xl flex flex-col items-center relative overflow-hidden"
        >
          <div className="absolute top-[-10px] left-[-10px] w-16 h-16 bg-gold-accent/5 rounded-full blur-xl pointer-events-none" />
          
          <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3 flex items-center gap-1.5">
            <Heart size={13} className="text-gold-accent" fill="currentColor" /> Time Blessed on Earth ✨
          </h3>
          
          <div className="grid grid-cols-5 gap-2 w-full text-center">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 font-mono">
                {ageDiff.years}
              </span>
              <span className="text-[9px] uppercase font-bold text-gray-500 mt-1">Yrs</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 font-mono">
                {ageDiff.days}
              </span>
              <span className="text-[9px] uppercase font-bold text-gray-500 mt-1">Days</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 font-mono">
                {String(ageDiff.hours).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase font-bold text-gray-500 mt-1">Hrs</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 font-mono">
                {String(ageDiff.minutes).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase font-bold text-gray-500 mt-1">Min</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black text-gold-accent font-mono animate-pulse">
                {String(ageDiff.seconds).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase font-bold text-gray-500 mt-1">Sec</span>
            </div>
          </div>
        </motion.div>

        {/* Counter 2: Friendship Journey */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-4.5 rounded-2xl flex flex-col items-center relative overflow-hidden"
        >
          <div className="absolute top-[-10px] right-[-10px] w-16 h-16 bg-gold-accent/5 rounded-full blur-xl pointer-events-none" />
          
          <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3 flex items-center gap-1.5">
            <Clock size={13} className="text-gold-accent" /> Our Friendship Journey 🌟
          </h3>
          
          <div className="grid grid-cols-5 gap-2 w-full text-center">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 font-mono">
                {friendshipDiff.years}
              </span>
              <span className="text-[9px] uppercase font-bold text-gray-500 mt-1">Yrs</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 font-mono">
                {friendshipDiff.days}
              </span>
              <span className="text-[9px] uppercase font-bold text-gray-500 mt-1">Days</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 font-mono">
                {String(friendshipDiff.hours).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase font-bold text-gray-500 mt-1">Hrs</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 font-mono">
                {String(friendshipDiff.minutes).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase font-bold text-gray-500 mt-1">Min</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black text-gold-accent font-mono animate-pulse">
                {String(friendshipDiff.seconds).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase font-bold text-gray-500 mt-1">Sec</span>
            </div>
          </div>
        </motion.div>

        {/* Quote Slider */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="glass-card px-5 py-4 rounded-xl text-center min-h-[72px] flex items-center justify-center relative overflow-hidden"
        >
          <div className="absolute bottom-[-15px] left-[-15px] w-12 h-12 bg-gold-accent/5 rounded-full blur-xl pointer-events-none" />
          <AnimatePresence mode="wait">
            <motion.p
              key={quoteIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-xs sm:text-sm text-gray-300 italic font-medium leading-relaxed font-serif"
            >
              "{birthdayConfig.quotes[quoteIndex]}"
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="flex justify-center mt-2 mb-6"
        >
          <button
            onClick={onNextStage}
            className="group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-dark via-gold-accent to-gold-dark text-[#08070d] font-bold text-sm tracking-widest uppercase glow-btn-gold active:scale-95 hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            Open Our Memory Vault 📸
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </motion.div>

      </div>
    </div>
  );
}
