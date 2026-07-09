import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'view', name: 'Stadium View' },
    { id: 'ambience', name: 'Rooftop Ambience' },
    { id: 'food', name: 'Culinary Masterpieces' },
    { id: 'celebration', name: 'Events & Celebrations' }
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (id: string) => {
    const globalIndex = GALLERY_ITEMS.findIndex((item) => item.id === id);
    if (globalIndex !== -1) {
      setLightboxIndex(globalIndex);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : (prev ?? 0) - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : (prev ?? 0) + 1));
    }
  };

  return (
    <section id="gallery" className="py-24 bg-cafe-beige relative overflow-hidden">
      {/* Background Graphic Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cafe-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="w-8 h-[1px] bg-cafe-brown" />
            <span className="font-sans text-xs sm:text-sm tracking-[0.2em] uppercase text-cafe-brown font-bold">
              Visual Elegance
            </span>
            <span className="w-8 h-[1px] bg-cafe-brown" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-cafe-charcoal mb-6"
            id="gallery-heading"
          >
            A Glimpse Into the Skybox Vibe
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-sans text-base sm:text-lg text-gray-600 font-light"
            id="gallery-subheading"
          >
            Browse through some of our favorite moments—from sunset stadium sights to warm candlelit birthday table arrangements.
          </motion.p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex justify-center mb-12 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex gap-2 p-1 bg-white/80 rounded-2xl border border-cafe-gold/10 backdrop-blur-md">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                  activeCategory === category.id
                    ? 'bg-cafe-charcoal text-cafe-warmwhite shadow-md'
                    : 'text-gray-500 hover:text-cafe-brown hover:bg-gray-100/50'
                }`}
                id={`gallery-filter-${category.id}`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          id="gallery-items-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item: GalleryItem, idx: number) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => openLightbox(item.id)}
                className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl cursor-pointer aspect-square bg-gray-100 border border-white"
              >
                {/* Image */}
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Dark Hover Reveal Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

                {/* Hover Details */}
                <div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-between text-white z-10">
                  <div>
                    <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-cafe-lightgold block mb-1">
                      {item.category === 'view' ? 'Stadium View' : item.category === 'ambience' ? 'Rooftop Vibe' : item.category === 'food' ? 'Fresh Food' : 'Event Layout'}
                    </span>
                    <h3 className="font-serif text-lg font-bold">
                      {item.title}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-cafe-brown flex items-center justify-center text-white shrink-0 shadow-lg border border-cafe-gold/20">
                    <ZoomIn className="w-5 h-5 text-cafe-lightgold" />
                  </div>
                </div>

                {/* Premium corner accents on hover */}
                <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-cafe-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-cafe-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox / Modal Modal Panel */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-10"
            id="gallery-lightbox"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all z-50 cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Lightbox Content Frame */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col items-center justify-center"
            >
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative max-h-[75vh] rounded-xl overflow-hidden shadow-2xl border border-white/10"
              >
                <img
                  src={GALLERY_ITEMS[lightboxIndex].url}
                  alt={GALLERY_ITEMS[lightboxIndex].title}
                  className="max-h-[75vh] w-auto max-w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Title Overlay */}
              <div className="text-center text-white mt-4 max-w-2xl px-4">
                <span className="font-sans text-xs uppercase tracking-widest text-cafe-gold font-bold block mb-1">
                  {GALLERY_ITEMS[lightboxIndex].category.toUpperCase()}
                </span>
                <h4 className="font-serif text-lg sm:text-2xl font-bold">
                  {GALLERY_ITEMS[lightboxIndex].title}
                </h4>
              </div>

              {/* Navigation Controls */}
              <button
                onClick={handlePrev}
                className="absolute left-0 sm:-left-12 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white hover:bg-white/5 rounded-full transition-all cursor-pointer z-50"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-8 sm:w-10 h-8 sm:h-10" />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-0 sm:-right-12 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white hover:bg-white/5 rounded-full transition-all cursor-pointer z-50"
                aria-label="Next Image"
              >
                <ChevronRight className="w-8 sm:w-10 h-8 sm:h-10" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
