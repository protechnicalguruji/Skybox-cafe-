import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { POPULAR_MENU } from '../data';
import { MenuItem } from '../types';

interface MenuProps {
  onReserveClick: () => void;
}

export default function Menu({ onReserveClick }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Specialties' },
    { id: 'pizza', name: 'Gourmet Pizza' },
    { id: 'burger', name: 'Craft Burgers' },
    { id: 'pasta', name: 'Classic Pasta' },
    { id: 'coffee', name: 'Hot Brews' },
    { id: 'mocktails', name: 'Mocktails' },
    { id: 'chinese', name: 'Wok Chinese' }
  ];

  const filteredMenu = activeCategory === 'all'
    ? POPULAR_MENU
    : POPULAR_MENU.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-cafe-beige/60 relative overflow-hidden">
      {/* Background Graphic Accents */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-cafe-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-cafe-olive/5 rounded-full blur-3xl pointer-events-none" />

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
            <span className="w-6 h-[1px] bg-cafe-brown" />
            <span className="font-sans text-xs sm:text-sm tracking-[0.25em] uppercase text-cafe-brown font-bold">
              Gastronomic Art
            </span>
            <span className="w-6 h-[1px] bg-cafe-brown" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-cafe-charcoal mb-6"
            id="menu-heading"
          >
            Savor Our Signature Selection
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-sans text-base sm:text-lg text-gray-600 font-light"
            id="menu-subheading"
          >
            A perfect collection of handcrafted dishes and premium brews, prepared fresh with seasonal, premium ingredients.
          </motion.p>
        </div>

        {/* Dynamic Category Tabs */}
        <div className="flex justify-center mb-12 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex gap-2 p-1.5 bg-cafe-charcoal/5 rounded-2xl border border-cafe-gold/15 backdrop-blur-md max-w-full">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 whitespace-nowrap relative cursor-pointer ${
                  activeCategory === category.id
                    ? 'text-white'
                    : 'text-gray-600 hover:text-cafe-brown'
                }`}
                id={`menu-filter-${category.id}`}
              >
                {activeCategory === category.id && (
                  <motion.div
                    layoutId="activeCategoryIndicator"
                    className="absolute inset-0 bg-cafe-brown rounded-xl shadow-md"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Menu Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="menu-items-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((item: MenuItem, idx: number) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group flex flex-col justify-between bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-cafe-gold/10 hover:border-cafe-gold/30 transition-all duration-300 relative h-full"
              >
                {/* Image Section */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  {/* Subtle Dark Bottom Fade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

                  {/* Glass Tag Badge */}
                  {item.tag && (
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-md bg-cafe-charcoal/80 backdrop-blur-md border border-white/10 flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-cafe-gold animate-pulse" />
                      <span className="font-sans text-[10px] font-bold text-cafe-lightgold uppercase tracking-wider">
                        {item.tag}
                      </span>
                    </div>
                  )}

                  {/* Floating Price Tag */}
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-cafe-brown text-cafe-warmwhite font-serif text-sm font-bold shadow-md border border-cafe-gold/20">
                    {item.price}
                  </div>
                </div>

                {/* Text Content Section */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-cafe-charcoal mb-2 group-hover:text-cafe-brown transition-colors">
                      {item.name}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* CTA button inside card */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="font-sans text-[10px] font-semibold text-cafe-olive uppercase tracking-widest">
                      Freshly Prepared
                    </span>
                    <button
                      onClick={onReserveClick}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cafe-brown hover:text-cafe-lightbrown transition-colors group/btn cursor-pointer"
                    >
                      Book Table
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="font-sans text-sm text-gray-500 mb-4">
            Craving something else? We have an extensive menu containing Chinese wok-bowls, mocktails, continental, and more!
          </p>
          <button
            onClick={onReserveClick}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cafe-brown hover:bg-cafe-lightbrown text-white font-sans text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-md hover:shadow-xl transition-all duration-300"
            id="menu-view-all-btn"
          >
            Reserve Table to Explore Full Menu
          </button>
        </motion.div>

      </div>
    </section>
  );
}
