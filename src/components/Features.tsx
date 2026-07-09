import { motion } from 'motion/react';
import { Eye, Wind, Utensils, Tags } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data';

export default function Features() {
  // Map our data-driven icon names to actual Lucide icons
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'stadium':
        return <Eye className="w-6 h-6 text-cafe-gold group-hover:text-white transition-colors duration-300" />;
      case 'balcony':
        return <Wind className="w-6 h-6 text-cafe-gold group-hover:text-white transition-colors duration-300" />;
      case 'food':
        return <Utensils className="w-6 h-6 text-cafe-gold group-hover:text-white transition-colors duration-300" />;
      case 'pricing':
        return <Tags className="w-6 h-6 text-cafe-gold group-hover:text-white transition-colors duration-300" />;
      default:
        return <Utensils className="w-6 h-6 text-cafe-gold" />;
    }
  };

  return (
    <section id="why-choose-us" className="py-24 bg-cafe-charcoal text-cafe-warmwhite relative overflow-hidden">
      {/* Abstract Grid Overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-cafe-brown/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-cafe-olive/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center gap-2 mb-4"
          >
            <span className="w-6 h-[1px] bg-cafe-gold" />
            <span className="font-sans text-xs sm:text-sm tracking-[0.25em] uppercase text-cafe-gold font-bold">
              Uncompromising Quality
            </span>
            <span className="w-6 h-[1px] bg-cafe-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6"
            id="features-heading"
          >
            What Makes Skybox Cafe Exceptional?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-sans text-base sm:text-lg text-gray-400 font-light"
            id="features-subheading"
          >
            We don’t just serve premium meals; we curate sensory experiences high above Gwalior with custom visual layouts, ambient light scripts, and fine comfort.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8" id="features-cards-grid">
          {WHY_CHOOSE_US.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6, ease: 'easeOut' }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-cafe-gold/30 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between shadow-2xl relative"
            >
              {/* Card top border glow effect */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-cafe-gold/20 to-transparent group-hover:via-cafe-gold/60 transition-all duration-300" />

              <div>
                {/* Icon Wrapper */}
                <div className="w-12 h-12 rounded-xl bg-white/[0.03] group-hover:bg-cafe-brown border border-white/10 group-hover:border-cafe-gold flex items-center justify-center transition-all duration-300 mb-6 shadow-inner">
                  {getIcon(feature.iconName)}
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl font-bold text-white mb-4 group-hover:text-cafe-lightgold transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors font-light">
                  {feature.description}
                </p>
              </div>

              {/* Subtle hover accent line */}
              <div className="mt-8 w-0 group-hover:w-12 h-[2px] bg-cafe-gold transition-all duration-300" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
