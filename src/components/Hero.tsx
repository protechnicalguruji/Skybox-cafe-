import { motion } from 'motion/react';
import { Calendar, Sparkles } from 'lucide-react';

interface HeroProps {
  onReserveClick: () => void;
}

export default function Hero({ onReserveClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[80vh] sm:min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center bg-cafe-charcoal overflow-hidden pt-28 pb-20"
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
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-cafe-warmwhite flex flex-col items-center">
        {/* Subtle Luxury Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cafe-gold/10 border border-cafe-gold/20 backdrop-blur-md mb-8"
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
          className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-8 leading-[1.15]"
          id="hero-heading"
        >
          Experience Gwalior’s <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cafe-lightgold via-cafe-gold to-cafe-lightbrown drop-shadow-sm">
            Best Stadium View Cafe
          </span>
        </motion.h1>

        {/* Subtitle / Short description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sans text-sm sm:text-base md:text-lg text-gray-300 max-w-xl mb-12 leading-relaxed font-light"
          id="hero-subheading"
        >
          An exclusive rooftop sanctuary overlooking Gwalior's historic stadium. Indulge in artisanal culinary craft and a breathtaking dining view.
        </motion.p>

        {/* Button Section - Only Keep Reserve Table */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex justify-center w-full sm:w-auto"
          id="hero-actions"
        >
          <motion.button
            whileHover={{ scale: 1.03, translateY: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onReserveClick}
            className="flex items-center justify-center gap-2.5 px-10 py-4.5 bg-cafe-brown hover:bg-cafe-lightbrown text-white font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] rounded-xl shadow-2xl shadow-cafe-brown/20 border border-cafe-gold/30 transition-all duration-300 w-full sm:w-auto"
            id="hero-reserve-btn"
          >
            <Calendar className="w-4 h-4 text-cafe-lightgold" />
            Reserve Table
          </motion.button>
        </motion.div>
      </div>

      {/* Subtle bottom fade layer to blend sections */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-cafe-beige to-transparent pointer-events-none" />
    </section>
  );
}
