import { motion } from 'motion/react';
import { Sparkles, CalendarHeart, Users, Trophy } from 'lucide-react';

export default function About() {
  const stats = [
    { value: '15,000+', label: 'Delighted Guests', icon: Users },
    { value: '4.8 ★', label: 'Google Rating', icon: Trophy },
    { value: '180°', label: 'Panoramic Balcony', icon: Sparkles },
    { value: '100%', label: 'Memories Created', icon: CalendarHeart }
  ];

  return (
    <section id="about" className="py-24 bg-cafe-beige relative overflow-hidden">
      {/* Background Decorative Graphic */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cafe-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cafe-olive/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Stunning Dual-Image Collage with Frame */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
            id="about-images-collage"
          >
            {/* Background Accent Box */}
            <div className="absolute -inset-4 rounded-3xl border border-cafe-gold/20 translate-x-2 translate-y-2 pointer-events-none" />
            
            {/* Primary Main Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80"
                alt="Cozy Skybox Cafe Seating at Twilight"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-cafe-charcoal/40 to-transparent" />
            </div>

            {/* Small Floating Image Overlay */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute -bottom-8 -right-8 w-1/2 rounded-xl overflow-hidden shadow-2xl border-4 border-white aspect-square hidden sm:block"
            >
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80"
                alt="Fresh Cafe Pizza Crafting"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>

          {/* Right Side: Copywriting & Bulleted Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Section Tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="w-8 h-[1px] bg-cafe-brown" />
              <span className="font-sans text-xs sm:text-sm tracking-[0.2em] uppercase text-cafe-brown font-bold">
                Our Story & Vibe
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-cafe-charcoal mb-6 leading-tight"
              id="about-heading"
            >
              Where Exquisite Food Meets an <span className="italic text-cafe-brown">Unrivaled Stadium View</span>
            </motion.h2>

            {/* Description Paragraph */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-sans text-base sm:text-lg text-gray-700 leading-relaxed space-y-4 mb-6"
              id="about-description"
            >
              <p>
                <strong>Skybox Cafe</strong> is Gwalior’s premiere rooftop dining destination, uniquely situated to offer a stunning, front-row balcony view of the historic cricket stadium. Here, we seamlessly marry the energy of sports heritage with the quiet luxury of a modern, warm open-air sky deck.
              </p>
              <p>
                Whether you are organizing a romantic candlelit date, gathering with family, celebrating major birthdays, or seeking a quiet, breezy corner to work with an exceptional cup of hazelnut espresso, Skybox Cafe provides the perfect backdrop. Our curated global menu, comfortable plush seating, and highly customized services ensure that every single visit feels like a grand occasion.
              </p>
            </motion.div>

            {/* Editorial Link to Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mb-8"
            >
              <button
                onClick={() => {
                  const gallerySection = document.querySelector('#gallery');
                  if (gallerySection) {
                    gallerySection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2 text-cafe-brown hover:text-cafe-lightbrown font-sans text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors group cursor-pointer"
                id="about-gallery-link"
              >
                <span>View Ambience & Gallery</span>
                <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
              </button>
            </motion.div>

            {/* Stats/Counters grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4" id="about-stats-grid">
              {stats.map((stat, idx) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * idx, duration: 0.5 }}
                    className="p-4 bg-white/60 rounded-xl border border-cafe-gold/10 hover:border-cafe-gold/30 hover:shadow-md transition-all duration-300 flex flex-col items-center text-center group"
                  >
                    <div className="w-10 h-10 rounded-full bg-cafe-brown/5 flex items-center justify-center text-cafe-brown group-hover:bg-cafe-brown group-hover:text-cafe-gold transition-colors duration-300 mb-2.5">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-cafe-charcoal leading-none block mb-1">
                      {stat.value}
                    </span>
                    <span className="font-sans text-[10px] sm:text-xs text-gray-500 font-medium leading-tight">
                      {stat.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
