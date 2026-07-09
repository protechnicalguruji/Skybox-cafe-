import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Phone, Users, Clock, Gift, MessageSquare, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { CONTACT_INFO } from '../data';
import { ReservationData } from '../types';

export default function Reservation() {
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    phone: '',
    email: '',
    guests: 2,
    date: '',
    time: '',
    occasion: 'Casual Visit',
    specialRequest: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ReservationData, string>>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedId, setGeneratedId] = useState('');

  const occasions = [
    'Casual Visit',
    'Birthday',
    'Anniversary',
    'Family Dinner',
    'Business Meeting',
    'Other'
  ];

  // Helper to generate Booking ID: SKY-YYYYMMDD-HHMM
  const generateBookingID = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `SKY-${year}${month}${day}-${hours}${minutes}`;
  };

  const validateForm = () => {
    const newErrors: Partial<Record<keyof ReservationData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Please enter a valid name';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone Number is required';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number (min 10 digits)';
    }

    if (!formData.date) {
      newErrors.date = 'Preferred Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Booking date cannot be in the past';
      }
    }

    if (!formData.time) {
      newErrors.time = 'Preferred Time is required';
    }

    if (!formData.guests || formData.guests < 1) {
      newErrors.guests = 'Number of guests must be at least 1';
    } else if (formData.guests > 30) {
      newErrors.guests = 'For gatherings larger than 30, please contact us directly';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value, 10) || '' : value
    }));
    // Clear error as user types
    if (errors[name as keyof ReservationData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const bookingId = generateBookingID();
    setGeneratedId(bookingId);
    setIsSuccess(true);

    // Create the structured WhatsApp message format specified
    const rawMessage = `🍽️ Skybox Cafe Table Reservation

Booking ID:
${bookingId}

Name:
${formData.name}

Phone:
${formData.phone}

Guests:
${formData.guests}

Date:
${formData.date}

Time:
${formData.time}

Occasion:
${formData.occasion}

Special Request:
${formData.specialRequest || 'None'}

Please confirm my reservation.`;

    // Encode message
    const encodedText = encodeURIComponent(rawMessage);
    // WhatsApp redirect URL using the configured placeholder
    const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappPlaceholder}?text=${encodedText}`;

    // Graceful delayed redirect so the user sees success confirmation state
    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setIsSuccess(false); // Reset for next booking
    }, 1500);
  };

  return (
    <section id="reservation" className="py-24 bg-cafe-charcoal text-cafe-warmwhite relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cafe-brown/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cafe-olive/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center gap-2 mb-4"
          >
            <span className="w-8 h-[1px] bg-cafe-gold" />
            <span className="font-sans text-xs sm:text-sm tracking-[0.25em] uppercase text-cafe-gold font-bold">
              Instant Confirmations
            </span>
            <span className="w-8 h-[1px] bg-cafe-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6"
            id="reservation-heading"
          >
            Secure Your Balcony Table
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-sans text-base sm:text-lg text-gray-400 font-light max-w-xl mx-auto"
            id="reservation-subheading"
          >
            Skip the queue. Reserve your spot over WhatsApp in 30 seconds for the ultimate front-row cricket stadium view.
          </motion.p>
        </div>

        {/* Success Modal Overlay inside section */}
        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-8 sm:p-12 rounded-3xl bg-white/[0.03] border-2 border-cafe-gold/40 backdrop-blur-lg shadow-2xl flex flex-col items-center text-center max-w-md mx-auto"
              id="reservation-success-card"
            >
              <div className="w-20 h-20 rounded-full bg-cafe-gold/10 flex items-center justify-center border border-cafe-gold/30 text-cafe-gold mb-6 animate-bounce">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white mb-3">
                Reservation Ready!
              </h3>
              <p className="font-sans text-sm text-gray-300 mb-4">
                Booking ID <span className="font-mono text-cafe-lightgold font-semibold">{generatedId}</span> has been generated.
              </p>
              <p className="font-sans text-xs text-gray-400 leading-relaxed mb-6">
                We are opening WhatsApp to instantly hand over details to our guest manager. Please click "send" in the chat.
              </p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cafe-gold animate-ping" />
                <span className="font-sans text-xs text-cafe-lightgold font-medium tracking-widest uppercase">
                  Redirecting to WhatsApp...
                </span>
              </div>
            </motion.div>
          ) : (
            /* Premium Form Card */
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 sm:p-10 rounded-3xl bg-white/[0.02] border border-white/5 shadow-2xl relative"
              id="reservation-form-container"
            >
              {/* Corner Ornaments */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-cafe-gold/30" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-cafe-gold/30" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-cafe-gold/30" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-cafe-gold/30" />

              <form onSubmit={handleBookingSubmit} className="space-y-6" noValidate>
                
                {/* Dual Grid Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Full Name */}
                  <div className="flex flex-col">
                    <label htmlFor="name" className="font-sans text-xs font-semibold uppercase tracking-wider text-cafe-gold mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-cafe-gold" />
                      Full Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Priyanshu Singh"
                        className={`w-full pl-4 pr-10 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.05] border focus:bg-cafe-charcoal/90 text-white font-sans text-sm transition-all focus:outline-none focus:ring-1 ${
                          errors.name ? 'border-red-500/50 focus:ring-red-500' : 'border-white/10 focus:border-cafe-gold focus:ring-cafe-gold'
                        }`}
                      />
                      {errors.name && <AlertCircle className="w-4 h-4 text-red-500 absolute right-3 top-1/2 -translate-y-1/2" />}
                    </div>
                    {errors.name && <span className="text-[11px] text-red-400 mt-1">{errors.name}</span>}
                  </div>

                  {/* Phone Number */}
                  <div className="flex flex-col">
                    <label htmlFor="phone" className="font-sans text-xs font-semibold uppercase tracking-wider text-cafe-gold mb-2 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5" />
                      Phone Number *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +91 90123 45678"
                        className={`w-full pl-4 pr-10 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.05] border focus:bg-cafe-charcoal/90 text-white font-sans text-sm transition-all focus:outline-none focus:ring-1 ${
                          errors.phone ? 'border-red-500/50 focus:ring-red-500' : 'border-white/10 focus:border-cafe-gold focus:ring-cafe-gold'
                        }`}
                      />
                      {errors.phone && <AlertCircle className="w-4 h-4 text-red-500 absolute right-3 top-1/2 -translate-y-1/2" />}
                    </div>
                    {errors.phone && <span className="text-[11px] text-red-400 mt-1">{errors.phone}</span>}
                  </div>

                </div>

                {/* Second row grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Email Optional */}
                  <div className="flex flex-col">
                    <label htmlFor="email" className="font-sans text-xs font-semibold uppercase tracking-wider text-cafe-gold mb-2">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. contact@domain.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.05] border border-white/10 focus:bg-cafe-charcoal/90 focus:border-cafe-gold focus:ring-1 focus:ring-cafe-gold text-white font-sans text-sm transition-all focus:outline-none"
                    />
                  </div>

                  {/* Number of Guests */}
                  <div className="flex flex-col">
                    <label htmlFor="guests" className="font-sans text-xs font-semibold uppercase tracking-wider text-cafe-gold mb-2 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      Number of Guests *
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        id="guests"
                        name="guests"
                        min="1"
                        max="30"
                        value={formData.guests}
                        onChange={handleInputChange}
                        className={`w-full pl-4 pr-10 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.05] border focus:bg-cafe-charcoal/90 text-white font-sans text-sm transition-all focus:outline-none focus:ring-1 ${
                          errors.guests ? 'border-red-500/50 focus:ring-red-500' : 'border-white/10 focus:border-cafe-gold focus:ring-cafe-gold'
                        }`}
                      />
                    </div>
                    {errors.guests && <span className="text-[11px] text-red-400 mt-1">{errors.guests}</span>}
                  </div>

                </div>

                {/* Third row: Date, Time, Occasion */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  
                  {/* Preferred Date */}
                  <div className="flex flex-col">
                    <label htmlFor="date" className="font-sans text-xs font-semibold uppercase tracking-wider text-cafe-gold mb-2 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      Preferred Date *
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.05] border focus:bg-cafe-charcoal/90 text-white font-sans text-sm transition-all focus:outline-none focus:ring-1 [color-scheme:dark] ${
                          errors.date ? 'border-red-500/50 focus:ring-red-500' : 'border-white/10 focus:border-cafe-gold focus:ring-cafe-gold'
                        }`}
                      />
                    </div>
                    {errors.date && <span className="text-[11px] text-red-400 mt-1">{errors.date}</span>}
                  </div>

                  {/* Preferred Time */}
                  <div className="flex flex-col">
                    <label htmlFor="time" className="font-sans text-xs font-semibold uppercase tracking-wider text-cafe-gold mb-2 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      Preferred Time *
                    </label>
                    <div className="relative">
                      <input
                        type="time"
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.05] border focus:bg-cafe-charcoal/90 text-white font-sans text-sm transition-all focus:outline-none focus:ring-1 [color-scheme:dark] ${
                          errors.time ? 'border-red-500/50 focus:ring-red-500' : 'border-white/10 focus:border-cafe-gold focus:ring-cafe-gold'
                        }`}
                      />
                    </div>
                    {errors.time && <span className="text-[11px] text-red-400 mt-1">{errors.time}</span>}
                  </div>

                  {/* Occasion Dropdown */}
                  <div className="flex flex-col">
                    <label htmlFor="occasion" className="font-sans text-xs font-semibold uppercase tracking-wider text-cafe-gold mb-2 flex items-center gap-1.5">
                      <Gift className="w-3.5 h-3.5" />
                      Occasion
                    </label>
                    <select
                      id="occasion"
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.05] border border-white/10 focus:bg-cafe-charcoal/90 focus:border-cafe-gold focus:ring-1 focus:ring-cafe-gold text-white font-sans text-sm transition-all focus:outline-none cursor-pointer"
                    >
                      {occasions.map((o) => (
                        <option key={o} value={o} className="bg-cafe-dark text-white">
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>

                </div>

                {/* Special Request */}
                <div className="flex flex-col">
                  <label htmlFor="specialRequest" className="font-sans text-xs font-semibold uppercase tracking-wider text-cafe-gold mb-2 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" />
                    Special Request (Optional)
                  </label>
                  <textarea
                    id="specialRequest"
                    name="specialRequest"
                    rows={3}
                    value={formData.specialRequest}
                    onChange={handleInputChange}
                    placeholder="e.g. Balloon decor for birthday / Request a table directly adjacent to the glass balcony railing..."
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.05] border border-white/10 focus:bg-cafe-charcoal/90 focus:border-cafe-gold focus:ring-1 focus:ring-cafe-gold text-white font-sans text-sm transition-all focus:outline-none resize-none"
                  />
                </div>

                {/* Submit Action Block */}
                <div className="pt-4 text-center">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full sm:w-auto px-10 py-4 rounded-xl bg-cafe-brown hover:bg-cafe-lightbrown text-white font-sans text-sm font-bold tracking-widest uppercase shadow-xl hover:shadow-cafe-brown/10 transition-all duration-300 border border-cafe-gold/30 cursor-pointer flex items-center justify-center gap-3.5"
                    id="reservation-submit-btn"
                  >
                    {/* Tiny green WhatsApp Dot */}
                    <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] inline-block animate-ping" />
                    Reserve on WhatsApp
                  </motion.button>
                  <p className="font-sans text-[11px] text-gray-500 mt-3 font-light">
                    * Booking is 100% free. Clicking will generate your booking summary and open WhatsApp for confirmation.
                  </p>
                </div>

              </form>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
