import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, MessageCircle, Utensils, Sparkles } from 'lucide-react';

// Import Modular Section Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Reservation from './components/Reservation';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { CONTACT_INFO } from './data';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Simulated Splash Screen Loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  // Scroll & Progress Tracker
  useEffect(() => {
    const handleScroll = () => {
      // Back to top visibility
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      // Progress calculation
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppFloatingClick = () => {
    const rawGreeting = "Hello Skybox Cafe! I'd like to ask a question about table availability and menu options.";
    const encodedText = encodeURIComponent(rawGreeting);
    window.open(`https://wa.me/${CONTACT_INFO.whatsappPlaceholder}?text=${encodedText}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Loading Splash screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
            className="fixed inset-0 z-[100] bg-cafe-charcoal flex flex-col items-center justify-center text-cafe-warmwhite"
            id="splash-loader"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="flex flex-col items-center"
            >
              {/* Spinning / Pulsing Premium Brand Icon */}
              <div className="w-16 h-16 rounded-2xl bg-cafe-brown flex items-center justify-center text-cafe-gold shadow-2xl mb-4 relative">
                <Utensils className="w-8 h-8" />
                <div className="absolute inset-0 rounded-2xl border-2 border-cafe-gold/20 animate-ping" />
              </div>

              <span className="font-serif text-3xl font-extrabold tracking-wider leading-none mb-1">
                SKYBOX
              </span>
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-cafe-gold font-bold mb-6">
                Cafe & Balcony
              </span>

              {/* Progress animation line */}
              <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                  className="h-full bg-cafe-gold"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content (Loaded after/under splash screen) */}
      <div className="min-h-screen flex flex-col justify-between" id="app-viewport">
        
        {/* Real-time Scroll Progress indicator line at very top */}
        <div
          className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-cafe-brown via-cafe-gold to-cafe-lightgold z-[60] transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
          id="scroll-progress-indicator"
        />

        <Navbar onReserveClick={() => scrollToSection('#reservation')} />

        <main className="flex-grow">
          
          {/* Hero Landing */}
          <Hero
            onReserveClick={() => scrollToSection('#reservation')}
            onGalleryClick={() => scrollToSection('#gallery')}
          />

          {/* Section Divider: Elegant Wave / Line */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-cafe-gold/20 to-transparent" />

          {/* Elegant About story */}
          <About />

          {/* Section Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-cafe-gold/25 to-transparent" />

          {/* Features cards */}
          <Features />

          {/* Section Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-cafe-gold/15 to-transparent" />

          {/* Popular Menu */}
          <Menu onReserveClick={() => scrollToSection('#reservation')} />

          {/* Section Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-cafe-gold/25 to-transparent" />

          {/* Photo Gallery */}
          <Gallery />

          {/* Section Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-cafe-gold/15 to-transparent" />

          {/* Customer Reviews */}
          <Reviews />

          {/* Section Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-cafe-gold/25 to-transparent" />

          {/* Table Reservations (WhatsApp formatted engine) */}
          <Reservation />

          {/* Section Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-cafe-gold/15 to-transparent" />

          {/* Location details & Map coordinates */}
          <Contact />

        </main>

        <Footer onReserveClick={() => scrollToSection('#reservation')} />

        {/* --- EXTRA PERSISTENT INTERACTIVE ELEMENTS --- */}

        {/* Floating Pulsing WhatsApp Widget */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1, translateY: -2 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleWhatsAppFloatingClick}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center cursor-pointer border border-white/20 focus:outline-none"
          title="Chat with us on WhatsApp"
          aria-label="Chat with us on WhatsApp"
          id="floating-whatsapp-widget"
        >
          <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
          {/* Radiant pulse circle */}
          <span className="absolute -inset-1 rounded-full border-2 border-[#25D366]/40 animate-ping -z-10" />
        </motion.button>

        {/* Floating Back to Top button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => scrollToSection('#home')}
              className="fixed bottom-24 right-6 sm:bottom-28 sm:right-8 z-40 w-11 h-11 rounded-xl bg-cafe-charcoal/90 hover:bg-cafe-brown text-cafe-gold hover:text-white border border-cafe-gold/30 flex items-center justify-center cursor-pointer shadow-xl backdrop-blur-md transition-all duration-300"
              title="Back to Top"
              aria-label="Back to Top"
              id="floating-back-to-top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Mobile Sticky CTA Footer bar (locks to viewport under MD screens) */}
        <div className="fixed bottom-0 left-0 w-full bg-cafe-dark/95 border-t border-white/10 px-4 py-3 z-30 flex items-center justify-between backdrop-blur-lg md:hidden shadow-2xl" id="mobile-sticky-cta-bar">
          <div className="flex flex-col items-start">
            <span className="font-serif text-[10px] uppercase text-cafe-gold font-bold tracking-widest leading-none mb-0.5">
              Stadium Balcony View
            </span>
            <span className="font-sans text-xs text-gray-300 leading-none">
              Free Table Bookings
            </span>
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('#reservation')}
            className="px-5 py-2.5 bg-cafe-brown hover:bg-cafe-lightbrown text-white font-sans text-xs font-bold tracking-wider uppercase rounded-lg border border-cafe-gold/30 shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-cafe-lightgold animate-pulse" />
            Book Table
          </motion.button>
        </div>

      </div>
    </>
  );
}
