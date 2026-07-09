import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu as MenuIcon, X, Utensils, CalendarCheck, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onReserveClick: () => void;
}

export default function Navbar({ onReserveClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Why Us', href: '#why-choose-us' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav-scrolled py-3 shadow-lg'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#home');
              }}
              className="flex items-center gap-2 group cursor-pointer"
              id="nav-logo"
            >
              <div className="w-10 h-10 rounded-xl bg-cafe-brown flex items-center justify-center text-cafe-warmwhite group-hover:scale-110 transition-transform duration-300 shadow-md">
                <Utensils className="w-5 h-5 text-cafe-gold" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-wider text-cafe-warmwhite group-hover:text-cafe-gold transition-colors duration-300 leading-tight">
                  SKYBOX
                </span>
                <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-cafe-gold font-semibold">
                  Cafe & Balcony
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <ul className="flex items-center gap-7">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.href);
                      }}
                      className="font-sans text-sm font-medium tracking-wide text-gray-300 hover:text-cafe-gold transition-colors duration-200 cursor-pointer relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-cafe-gold hover:after:w-full after:transition-all after:duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.03, translateY: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onReserveClick}
                className="flex items-center gap-2 px-5 py-2.5 bg-cafe-brown hover:bg-cafe-lightbrown text-cafe-warmwhite font-sans text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-full shadow-lg hover:shadow-cafe-brown/20 transition-all duration-300 border border-cafe-gold/20"
                id="desktop-reserve-btn"
              >
                <CalendarCheck className="w-4 h-4 text-cafe-gold" />
                Reserve Now
              </motion.button>
            </div>

            {/* Mobile Menu Trigger */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-300 hover:text-cafe-gold transition-colors"
                aria-label="Toggle menu"
                id="mobile-menu-toggle"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <MenuIcon className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[64px] left-0 w-full z-40 bg-cafe-dark border-b border-white/5 py-6 px-6 shadow-xl lg:hidden flex flex-col gap-6"
            id="mobile-nav-drawer"
          >
            <ul className="flex flex-col gap-4">
              {navLinks.map((link, idx) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="block font-sans text-base font-medium text-gray-300 hover:text-cafe-gold py-2 border-b border-white/5"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              onClick={() => {
                setIsMobileMenuOpen(false);
                onReserveClick();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 bg-cafe-brown hover:bg-cafe-lightbrown text-cafe-warmwhite font-sans text-sm font-semibold tracking-widest uppercase rounded-xl shadow-lg border border-cafe-gold/20"
              id="mobile-reserve-btn"
            >
              <CalendarCheck className="w-4 h-4 text-cafe-gold" />
              Reserve on WhatsApp
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
