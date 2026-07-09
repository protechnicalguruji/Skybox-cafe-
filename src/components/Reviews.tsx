import { motion } from 'motion/react';
import { Star, MessageSquareQuote, ShieldCheck, Sparkles } from 'lucide-react';
import { TESTIMONIALS } from '../data';
import { Testimonial } from '../types';

export default function Reviews() {
  // Render solid or empty stars
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, idx) => (
      <Star
        key={idx}
        className={`w-4 h-4 ${
          idx < rating ? 'text-cafe-gold fill-cafe-gold' : 'text-gray-200'
        }`}
      />
    ));
  };

  return (
    <section id="reviews" className="py-24 bg-cafe-beige relative overflow-hidden">
      {/* Decorative Ornaments */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-cafe-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block with Google Trust Rating */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="w-8 h-[1px] bg-cafe-brown" />
              <span className="font-sans text-xs sm:text-sm tracking-[0.2em] uppercase text-cafe-brown font-bold">
                Guest Experiences
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-cafe-charcoal mb-4"
              id="reviews-heading"
            >
              Love from Gwalior and Beyond
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-sans text-base sm:text-lg text-gray-600 font-light"
              id="reviews-subheading"
            >
              We pride ourselves on flawless customer care, panoramic sky layouts, and exquisite flavors. Read reviews from our amazing local community.
            </motion.p>
          </div>

          {/* Large Trust Box Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-6 p-8 rounded-2xl bg-white border border-cafe-gold/15 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6"
            id="reviews-trust-badge"
          >
            <div>
              <div className="flex items-center gap-1.5 mb-2.5">
                <ShieldCheck className="w-5 h-5 text-cafe-brown" />
                <span className="font-sans text-xs font-bold uppercase tracking-wider text-cafe-brown">
                  Verified Google Profile
                </span>
              </div>
              <h3 className="font-serif text-4xl font-extrabold text-cafe-charcoal leading-none block mb-2">
                4.8 <span className="text-xl text-gray-400">/ 5</span>
              </h3>
              <div className="flex items-center gap-1 mb-2">
                {renderStars(5)}
              </div>
              <span className="font-sans text-xs text-gray-500 font-medium">
                Based on 1,420+ genuine guest ratings
              </span>
            </div>

            <div className="h-px w-full sm:h-16 sm:w-px bg-gray-100" />

            <div className="text-center sm:text-left">
              <span className="font-sans text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">
                Recommend Rate
              </span>
              <span className="font-serif text-3xl font-bold text-cafe-olive block mb-1">
                98.7%
              </span>
              <span className="font-sans text-xs text-gray-400">
                Of guests recommend our balcony tables
              </span>
            </div>
          </motion.div>

        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="reviews-testimonials-grid">
          {TESTIMONIALS.map((testimonial: Testimonial, idx: number) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6, ease: 'easeOut' }}
              className="p-8 rounded-2xl bg-white border border-cafe-gold/10 hover:border-cafe-gold/25 hover:shadow-xl transition-all duration-300 flex flex-col justify-between shadow-sm relative group"
            >
              {/* Soft Quote Icon Decorative */}
              <div className="absolute top-6 right-6 text-cafe-beige group-hover:text-cafe-gold/10 transition-colors duration-300">
                <MessageSquareQuote className="w-12 h-12 rotate-180" />
              </div>

              <div>
                {/* Star Ratings */}
                <div className="flex items-center gap-1 mb-5">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Comment Text */}
                <p className="font-sans text-sm sm:text-base text-gray-700 leading-relaxed font-light mb-6 italic">
                  "{testimonial.comment}"
                </p>
              </div>

              {/* User Avatar details */}
              <div className="flex items-center gap-3.5 pt-5 border-t border-gray-100">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-11 h-11 rounded-full object-cover border border-cafe-gold/20"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-serif text-sm font-bold text-cafe-charcoal leading-snug">
                    {testimonial.name}
                  </h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="font-sans text-[10px] text-gray-400">
                      {testimonial.date}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span className="font-sans text-[10px] text-cafe-brown font-semibold uppercase tracking-wider">
                      {testimonial.source}
                    </span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
