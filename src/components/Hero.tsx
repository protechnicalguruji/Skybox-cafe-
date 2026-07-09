import { motion } from 'motion/react';
import { ChevronDown, Calendar, Image as ImageIcon, Sparkles } from 'lucide-react';

interface HeroProps {
  onReserveClick: () => void;
  onGalleryClick: () => void;
}

export default function Hero({ onReserveClick, onGalleryClick }: HeroProps) {
  const featuresList = [
    'Panoramic Stadium View',
    'Chic Rooftop Balcony',
    'Specialty Coffee',
    'Artisanal Dishes',
    'Enchanting Atmosphere'
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-cafe-charcoal overflow-hidden pt-16"
    >
      {/* Immersive Background Image with Premium Dark Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=90"
          alt="Skybox Cafe Rooftop Atmosphere"
          className="w-full h-full object-cover scale-105 motion-safe:animate-[pulse_10s_infinite_alternate]"
          referrerPolicy="no-referrer"
        />
        {/* Gradients to blend into dark, luxurious feel */}
        <div className="absolute inset-0 bg-gradient-to-t from-cafe-charcoal via-cafe-charcoal/60 to-cafe-charcoal/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-cafe-charcoal/90 via-transparent to-cafe-charcoal/55" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-cafe-warmwhite flex flex-col items-center">
        {/* Subtle Luxury Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cafe-gold/10 border border-cafe-gold/30 backdrop-blur-md mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-cafe-gold animate-pulse" />
          <span className="font-sans text-[10px] sm:text-xs tracking-[0.25em] uppercase text-cafe-gold font-bold">
            Gwalior's Ultimate Dining View
          </span>
        </motion.div>

        {/* Main Title with Serif Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
          id="hero-heading"
        >
          Experience Gwalior’s <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cafe-lightgold via-cafe-gold to-cafe-lightbrown drop-shadow-sm">
            Best Stadium View Cafe
          </span>
        </motion.h1>

        {/* Subtitle listing features */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sans text-base sm:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed font-light"
          id="hero-subheading"
        >
          Unwind on our luxury rooftop balcony featuring spectacular sights, artisan coffee, sizzling gourmet food, and a warm, vibrant ambiance.
        </motion.p>

        {/* Floating Core Highlights (Pills) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.45 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 max-w-4xl"
        >
          {featuresList.map((feature, idx) => (
            <span
              key={idx}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium tracking-wide bg-white/5 hover:bg-white/10 border border-white/10 text-cafe-lightgold transition-all duration-300"
            >
              • {feature}
            </span>
          ))}
        </motion.div>

        {/* Buttons Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-5 w-full sm:w-auto"
          id="hero-actions"
        >
          <motion.button
            whileHover={{ scale: 1.05, translateY: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onReserveClick}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-cafe-brown hover:bg-cafe-lightbrown text-white font-sans text-sm font-semibold uppercase tracking-wider rounded-xl shadow-xl shadow-cafe-brown/15 border border-cafe-gold/30 transition-all duration-300"
            id="hero-reserve-btn"
          >
            <Calendar className="w-4 h-4 text-cafe-lightgold" />
            Reserve Table
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, translateY: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onGalleryClick}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-sans text-sm font-semibold uppercase tracking-wider rounded-xl border border-white/20 backdrop-blur-sm transition-all duration-300"
            id="hero-gallery-btn"
          >
            <ImageIcon className="w-4 h-4 text-cafe-gold" />
            View Gallery
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative Elegant Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 cursor-pointer"
        onClick={() => {
          const aboutSection = document.querySelector('#about');
          if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        id="hero-scroll-indicator"
      >
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-cafe-gold/70 font-semibold">
          Scroll Down
        </span>
        <ChevronDown className="w-5 h-5 text-cafe-gold/70" />
      </motion.div>

      {/* Subtle bottom fade layer to blend sections */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-cafe-beige to-transparent pointer-events-none" />
    </section>
  );
}
