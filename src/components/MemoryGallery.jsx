import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayConfig } from '../birthdayConfig';
import { X, ChevronLeft, ChevronRight, Maximize2, Play } from 'lucide-react';

export default function MemoryGallery({ onNextStage }) {
  const [selectedIdx, setSelectedIdx] = useState(null);

  // Dynamic image loader for Vite
  const getImgUrl = (fileName) => {
    if (!fileName) return '';
    return new URL(`../assets/images/${fileName}`, import.meta.url).href;
  };

  // Dynamic video loader for Vite with online stream fallback
  const getVideoUrl = (fileName, fallbackUrl) => {
    if (!fileName) return fallbackUrl;
    try {
      // Check if file can be resolved locally
      const localUrl = new URL(`../assets/images/${fileName}`, import.meta.url).href;
      return localUrl;
    } catch {
      return fallbackUrl;
    }
  };

  const galleryItems = birthdayConfig.memories;

  const openLightbox = (idx) => {
    setSelectedIdx(idx);
  };

  const closeLightbox = () => {
    setSelectedIdx(null);
  };

  const showPrev = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  const showNext = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-svh w-full flex flex-col items-center px-4 py-8 z-10 overflow-y-auto no-scrollbar">
      
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-6 mb-12 select-none"
      >
        <h2 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold-accent to-gold-dark text-glow-gold font-serif">
          Our Shared Journey & Memories ✨
        </h2>
        <p className="text-gray-400 text-xs sm:text-sm mt-2 tracking-widest font-light uppercase">
          A visual record of milestones we've created together.
        </p>
      </motion.div>

      {/* Masonry Grid (9 Photos + 1 Video) */}
      <div className="w-full max-w-lg md:max-w-2xl grid grid-cols-2 gap-4 pb-16">
        {galleryItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => openLightbox(index)}
            className={`glass-card rounded-2xl overflow-hidden cursor-pointer flex flex-col shadow-xl border border-gold-accent/10 group relative ${
              index === 4 ? 'col-span-2 h-72' : index % 3 === 0 ? 'col-span-2 h-64' : 'h-52'
            }`}
          >
            {/* Media Box */}
            {item.type === 'video' ? (
              <div className="relative w-full flex-grow overflow-hidden bg-black/60">
                <video
                  src={getVideoUrl(item.videoFile, item.videoUrl)}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to online stream if local resolution fails at runtime
                    if (e.target.src !== item.videoUrl) {
                      e.target.src = item.videoUrl;
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08070d]/90 via-transparent to-transparent opacity-50" />
                <div className="absolute top-3 right-3 p-2 rounded-full bg-gold-accent text-[#08070d] shadow-lg border border-white/20">
                  <Play size={12} fill="currentColor" />
                </div>
              </div>
            ) : (
              <div className="relative w-full flex-grow overflow-hidden bg-gray-950/60">
                <img
                  src={getImgUrl(item.imgFile)}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=400';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08070d]/90 via-transparent to-transparent opacity-70" />
                <div className="absolute top-3 right-3 p-1.5 rounded-full bg-black/50 text-gold-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-gold-accent/20">
                  <Maximize2 size={14} />
                </div>
              </div>
            )}

            {/* Description Text */}
            <div className="p-3.5 bg-gradient-to-b from-[#13111c]/90 to-[#08070d] border-t border-gold-accent/10 select-none">
              <h3 className="text-xs sm:text-sm font-bold text-white mb-0.5">{item.title}</h3>
              <p className="text-[10px] sm:text-xs text-gray-400 font-light truncate">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Navigation to Next Stage (Letter) */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="w-full max-w-xs flex justify-center pb-12 z-10"
      >
        <button
          onClick={onNextStage}
          className="w-full py-4 rounded-full bg-gradient-to-r from-gold-dark to-gold-accent font-bold text-sm tracking-widest uppercase glow-btn-gold text-[#08070d] active:scale-95 hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          Read My Personal Letter 💌
        </button>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#060411]/95 flex flex-col items-center justify-center p-4 touch-none"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all cursor-pointer"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {/* Previous Image Trigger */}
            <button
              onClick={showPrev}
              className="absolute left-4 p-2.5 rounded-full bg-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-all cursor-pointer hidden md:flex"
              aria-label="Previous"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Main Lightbox Frame */}
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-gradient-to-b from-[#13111c] to-[#08070d] rounded-3xl overflow-hidden border border-gold-accent/20 shadow-2xl flex flex-col items-center"
            >
              <div className="relative w-full h-[60vh] overflow-hidden bg-black/60 flex items-center justify-center">
                {galleryItems[selectedIdx].type === 'video' ? (
                  <video
                    src={getVideoUrl(galleryItems[selectedIdx].videoFile, galleryItems[selectedIdx].videoUrl)}
                    controls
                    autoPlay
                    loop
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <img
                    src={getImgUrl(galleryItems[selectedIdx].imgFile)}
                    alt={galleryItems[selectedIdx].title}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=400';
                    }}
                  />
                )}
              </div>

              {/* Text captions inside modal */}
              <div className="w-full p-6 text-center border-t border-gold-accent/10 select-none">
                <h3 className="text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold-accent to-gold-dark text-glow-gold font-serif">
                  {galleryItems[selectedIdx].title}
                </h3>
                <p className="text-sm text-gray-300 mt-2 font-light leading-relaxed px-4">
                  {galleryItems[selectedIdx].desc}
                </p>
              </div>
            </motion.div>

            {/* Next Image Trigger */}
            <button
              onClick={showNext}
              className="absolute right-4 p-2.5 rounded-full bg-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-all cursor-pointer hidden md:flex"
              aria-label="Next"
            >
              <ChevronRight size={24} />
            </button>

            {/* Mobile swipe hint */}
            <div className="text-gray-500 text-xs mt-4 select-none pointer-events-none md:hidden">
              Swipe left/right to browse memories
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
