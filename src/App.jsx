import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BackgroundParticles from './components/BackgroundParticles';
import MusicPlayer from './components/MusicPlayer';
import OpeningSurprise from './components/OpeningSurprise';
import BirthdayGreetings from './components/BirthdayGreetings';
import MemoryGallery from './components/MemoryGallery';
import EmotionalLetter from './components/EmotionalLetter';
import FinalCelebration from './components/FinalCelebration';

export default function App() {
  const [stage, setStage] = useState('opening'); // opening, greeting, gallery, letter, celebration
  const [startMusic, setStartMusic] = useState(false);

  // Transition animations
  const pageVariants = {
    initial: {
      opacity: 0,
      scale: 0.98,
      y: 15
    },
    animate: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.6, 0.3, 1]
      }
    },
    exit: {
      opacity: 0,
      scale: 1.02,
      y: -15,
      transition: {
        duration: 0.4,
        ease: 'easeIn'
      }
    }
  };

  return (
    <div className="relative min-h-svh w-full flex flex-col justify-between overflow-x-hidden">
      {/* Global Interactive Canvas Particles */}
      <BackgroundParticles />

      {/* Global Floating Music Player */}
      <MusicPlayer triggerPlay={startMusic} />

      {/* Page Transitions Stage Controller */}
      <main className="flex-grow w-full flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {stage === 'opening' && (
            <motion.div
              key="opening"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <OpeningSurprise 
                onOpenComplete={() => {
                  setStage('greeting');
                  setStartMusic(true);
                }} 
              />
            </motion.div>
          )}

          {stage === 'greeting' && (
            <motion.div
              key="greeting"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <BirthdayGreetings onNextStage={() => setStage('gallery')} />
            </motion.div>
          )}

          {stage === 'gallery' && (
            <motion.div
              key="gallery"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <MemoryGallery onNextStage={() => setStage('letter')} />
            </motion.div>
          )}

          {stage === 'letter' && (
            <motion.div
              key="letter"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <EmotionalLetter onNextStage={() => setStage('celebration')} />
            </motion.div>
          )}

          {stage === 'celebration' && (
            <motion.div
              key="celebration"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <FinalCelebration 
                onReplay={() => {
                  setStage('opening');
                  setStartMusic(false);
                }} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
