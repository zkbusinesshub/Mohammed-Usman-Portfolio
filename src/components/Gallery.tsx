import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { galleryImages } from '../data';

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState(1);

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
      setZoomScale(1); // reset zoom on slide change
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length);
      setZoomScale(1); // reset zoom on slide change
    }
  };

  const handleZoomToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomScale((prev) => (prev === 1 ? 1.5 : 1));
  };

  return (
    <section id="gallery" className="py-24 px-6 md:px-12 relative overflow-hidden border-t border-white/[0.02]">
      {/* Background neon spot */}
      <div className="absolute top-[30%] left-[-10%] w-[300px] h-[300px] rounded-full bg-indigo-500/5 blur-[90px] -z-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-16">
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="font-display text-xs uppercase tracking-[0.25em] text-blue-400 font-semibold">
            Moments
          </h2>
          <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white max-w-2xl">
            Photo Gallery
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="group relative h-64 rounded-3xl overflow-hidden border border-white/5 bg-neutral-900 cursor-pointer shadow-xl"
              onClick={() => {
                setLightboxIndex(index);
                setZoomScale(1);
              }}
            >
              {/* Image with zoom and lazy load */}
              <img
                src={image.src}
                alt={image.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 grayscale group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />

              {/* Glassmorphic hover details overlay */}
              <div className="absolute inset-0 bg-neutral-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 md:p-8 backdrop-blur-sm">
                <span className="font-mono text-[10px] uppercase tracking-widest text-blue-400 font-semibold mb-2 block">
                  {image.category}
                </span>
                <p className="font-sans text-white text-sm leading-relaxed font-light mb-4 line-clamp-3">
                  {image.caption}
                </p>
                <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono font-medium group-hover:text-white transition-colors">
                  <Maximize2 size={12} className="text-blue-400" />
                  <span>Click to Expand</span>
                </div>
              </div>

              {/* Static visual indicator for mobile */}
              <div className="absolute top-4 right-4 p-2 rounded-full bg-neutral-950/50 backdrop-blur-md border border-white/5 group-hover:hidden transition-all text-neutral-400">
                <Maximize2 size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-[100] flex flex-col justify-between p-4 md:p-6 bg-neutral-950/95 backdrop-blur-xl select-none">
            {/* Backdrop click to exit */}
            <div className="absolute inset-0 -z-10" onClick={() => setLightboxIndex(null)} />

            {/* Lightbox Header Bar */}
            <div className="w-full flex items-center justify-between max-w-7xl mx-auto py-2 px-4 border-b border-white/5 z-10">
              <span className="font-mono text-xs text-neutral-400">
                {lightboxIndex + 1} / {galleryImages.length} • {galleryImages[lightboxIndex].category}
              </span>
              
              <div className="flex items-center gap-4">
                {/* Zoom control toggle */}
                <button
                  onClick={handleZoomToggle}
                  className="p-2 rounded-full border border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  title="Toggle Zoom"
                >
                  {zoomScale === 1 ? <ZoomIn size={16} /> : <ZoomOut size={16} />}
                </button>
                {/* Close */}
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-2 rounded-full border border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  title="Close Lightbox"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Middle slider view */}
            <div className="flex-1 flex items-center justify-center relative my-4 max-w-7xl mx-auto w-full">
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="absolute left-2 md:left-4 p-3 rounded-full border border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:text-white transition-all z-10 hover:bg-neutral-800 cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Main Expanded Image Container */}
              <div 
                className="w-full h-full max-h-[70vh] flex items-center justify-center overflow-hidden cursor-pointer"
                onClick={() => setLightboxIndex(null)}
              >
                <motion.img
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ 
                    opacity: 1, 
                    scale: zoomScale,
                  }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 250 }}
                  src={galleryImages[lightboxIndex].src}
                  alt={galleryImages[lightboxIndex].caption}
                  className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl transition-transform duration-300"
                  style={{ cursor: zoomScale === 1 ? 'zoom-in' : 'zoom-out' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleZoomToggle(e);
                  }}
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-2 md:right-4 p-3 rounded-full border border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:text-white transition-all z-10 hover:bg-neutral-800 cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Lightbox Footer text bar */}
            <div className="w-full text-center max-w-3xl mx-auto p-4 glass-panel rounded-2xl border border-white/5 bg-neutral-900/50 backdrop-blur-md mb-2">
              <p className="font-sans text-neutral-300 text-sm md:text-base leading-relaxed font-light">
                {galleryImages[lightboxIndex].caption}
              </p>
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
