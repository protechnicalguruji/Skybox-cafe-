import React from 'react';
import { motion } from 'motion/react';
import { Utensils, Instagram, Facebook, Twitter, Phone, MessageSquare, Heart } from 'lucide-react';
import { CONTACT_INFO } from '../data';

interface FooterProps {
  onReserveClick: () => void;
}

export default function Footer({ onReserveClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com/skybox_cafe_gwalior', label: 'Instagram' },
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: MessageSquare, href: `https://wa.me/${CONTACT_INFO.whatsappPlaceholder}`, label: 'WhatsApp chat' }
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Our Vibe', href: '#about' },
    { name: 'Why Skybox', href: '#why-choose-us' },
    { name: 'Popular Menu', href: '#menu' },
    { name: 'Photo Gallery', href: '#gallery' },
    { name: 'Guest Reviews', href: '#reviews' },
    { name: 'Get Directions', href: '#contact' }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-cafe-charcoal text-gray-400 py-16 border-t border-white/5 relative overflow-hidden" id="footer">
      
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-cafe-brown/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-12">
          
          {/* Brand Col (4 span) */}
          <div className="md:col-span-5 flex flex-col items-start">
            <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="flex items-center gap-2 group mb-6">
              <div className="w-10 h-10 rounded-xl bg-cafe-brown flex items-center justify-center text-cafe-warmwhite group-hover:scale-105 transition-transform shadow-md">
                <Utensils className="w-5 h-5 text-cafe-gold" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-wider text-white group-hover:text-cafe-gold transition-colors duration-300 leading-tight">
                  SKYBOX
                </span>
                <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-cafe-gold font-semibold">
                  Cafe & Balcony
                </span>
              </div>
            </a>
            <p className="font-sans text-sm text-gray-400 leading-relaxed font-light mb-6 max-w-sm">
              Perched high on the rooftop overlooking Captain Roop Singh Cricket Stadium, Skybox Cafe is Gwalior’s premier open-air balcony lounge. Experience luxury dining, specialty brewing, and match-day energy.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cafe-gold hover:bg-cafe-brown hover:text-white transition-all duration-300 flex items-center justify-center text-cafe-gold"
                    aria-label={social.label}
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links (3 span) */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-sm font-bold uppercase tracking-widest text-white mb-6">
              Quick Navigation
            </h3>
            <ul className="space-y-3.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="font-sans text-xs sm:text-sm text-gray-400 hover:text-cafe-gold transition-colors block font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Reserve / Booking Info (4 span) */}
          <div className="md:col-span-4 flex flex-col items-start justify-between">
            <div>
              <h3 className="font-serif text-sm font-bold uppercase tracking-widest text-white mb-6">
                Instant Reservations
              </h3>
              <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed mb-6 font-light">
                Have a special request? Hosting an anniversary or birthday bash? Book a premium balcony table instantly via WhatsApp.
              </p>
              <button
                onClick={onReserveClick}
                className="px-6 py-3 bg-cafe-brown hover:bg-cafe-lightbrown text-white font-sans text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg border border-cafe-gold/20 hover:border-cafe-gold/50 transition-all duration-300 cursor-pointer"
                id="footer-reserve-btn"
              >
                Book Balcony Seat
              </button>
            </div>
          </div>

        </div>

        {/* Separator */}
        <div className="h-px w-full bg-white/5 mb-8" />

        {/* Bottom Credits Panel */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-gray-500 font-light" id="footer-bottom-credits">
          <p>
            &copy; {currentYear} Skybox Cafe. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 justify-center sm:justify-start">
            Designed with <Heart className="w-3.5 h-3.5 text-cafe-brown fill-cafe-brown animate-pulse" /> &amp; Developed by{' '}
            <span className="font-sans font-bold text-cafe-lightgold uppercase tracking-widest hover:text-white transition-colors cursor-pointer">
              Spark Station
            </span>
          </p>
        </div>

      </div>
    </footer>
  );
}
