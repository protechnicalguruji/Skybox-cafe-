import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ShieldAlert, Navigation } from 'lucide-react';
import { CONTACT_INFO } from '../data';

export default function Contact() {
  const contactDetails = [
    {
      icon: MapPin,
      title: 'Our Location',
      info: CONTACT_INFO.address,
      actionText: 'Get Directions',
      link: `https://maps.google.com/?q=${encodeURIComponent(CONTACT_INFO.address)}`
    },
    {
      icon: Phone,
      title: 'Call Us Directly',
      info: CONTACT_INFO.phone,
      actionText: 'Dial Now',
      link: `tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`
    },
    {
      icon: Mail,
      title: 'Email Address',
      info: CONTACT_INFO.email,
      actionText: 'Send Email',
      link: `mailto:${CONTACT_INFO.email}`
    },
    {
      icon: Clock,
      title: 'Business Hours',
      info: `${CONTACT_INFO.hours.weekdays} (Weekdays)\n${CONTACT_INFO.hours.weekends} (Weekends)`,
      actionText: 'Open Daily',
      link: null
    }
  ];

  return (
    <section id="contact" className="py-24 bg-cafe-beige/40 relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cafe-olive/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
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
              Find & Reach Us
            </span>
            <span className="w-8 h-[1px] bg-cafe-brown" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-cafe-charcoal mb-6"
            id="contact-heading"
          >
            We Are Waiting For You
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-sans text-base sm:text-lg text-gray-600 font-light"
            id="contact-subheading"
          >
            Conveniently situated right adjacent to Captain Roop Singh Stadium in Gwalior. Drop by for a cup of coffee or book your sky deck dining table.
          </motion.p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch" id="contact-details-grid">
          
          {/* Details Column (5 Span) */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            {contactDetails.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="p-6 bg-white rounded-2xl border border-cafe-gold/10 hover:border-cafe-gold/25 hover:shadow-md transition-all duration-300 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-cafe-brown/5 text-cafe-brown flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-serif text-base font-bold text-cafe-charcoal mb-1">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed whitespace-pre-line mb-3 font-light">
                      {item.info}
                    </p>
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-sans text-xs font-bold text-cafe-brown hover:text-cafe-lightbrown transition-colors group"
                      >
                        {item.actionText}
                        <Navigation className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    ) : (
                      <span className="font-sans text-xs text-cafe-olive font-semibold uppercase tracking-wider block">
                        {item.actionText}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Map Column (7 Span) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl overflow-hidden border-2 border-white shadow-xl relative aspect-video lg:aspect-auto min-h-[350px] bg-gray-200 flex flex-col"
            id="contact-map-wrapper"
          >
            {/* Visual satellite/map style graphic banner representing Roop Singh Stadium view */}
            <div className="absolute inset-0 bg-slate-900 overflow-hidden">
              {/* Using a dark abstract image representing a sports stadium landscape with overlays */}
              <img
                src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80"
                alt="Captain Roop Singh Stadium Vicinity Map View"
                className="w-full h-full object-cover opacity-35 scale-105 pointer-events-none filter brightness-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cafe-charcoal via-cafe-charcoal/40 to-transparent" />
            </div>

            {/* Simulated Interactive Map Pin Marker card */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-12 h-12 rounded-full bg-cafe-brown border-4 border-white flex items-center justify-center text-cafe-gold shadow-2xl relative z-10 cursor-pointer"
                onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(CONTACT_INFO.address)}`, '_blank')}
              >
                <MapPin className="w-5 h-5" />
              </motion.div>
              {/* Radar pulse ripples under pin */}
              <div className="w-8 h-2 bg-black/60 rounded-full blur-[2px] mt-1 relative z-0 animate-pulse" />
            </div>

            {/* Bottom Glass Overlay representing Google Map Details */}
            <div className="absolute bottom-4 left-4 right-4 p-5 rounded-2xl glass-panel-dark text-cafe-warmwhite border border-white/10 flex items-center justify-between gap-4">
              <div>
                <span className="font-sans text-[10px] text-cafe-gold uppercase tracking-widest font-bold block mb-1">
                  Captain Roop Singh Stadium Overlook
                </span>
                <h4 className="font-serif text-sm sm:text-base font-bold text-white mb-1">
                  Skybox Cafe & Rooftop
                </h4>
                <p className="font-sans text-[11px] text-gray-400">
                  Stadium View Complex, Gwalior
                </p>
              </div>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(CONTACT_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-cafe-brown hover:bg-cafe-lightbrown text-white font-sans text-xs font-semibold tracking-wider uppercase transition-colors shrink-0 shadow-lg border border-cafe-gold/30 flex items-center gap-1.5"
              >
                Open Maps
                <Navigation className="w-3 h-3" />
              </a>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
