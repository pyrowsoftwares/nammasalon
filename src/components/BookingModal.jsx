import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Calendar, Clock, Scissors, Sparkles, MessageCircle } from 'lucide-react';
import { salonServices } from '../data/services';

const timeSlots = [
  'Morning (10:00 AM – 1:00 PM)',
  'Afternoon (1:00 PM – 5:00 PM)',
  'Evening (5:00 PM – 9:00 PM)',
];

const stylists = [
  {
    name: 'Celebrity Artist Pradip',
    role: 'Founder & Lead Stylist',
  },
  {
    name: 'Senior Salon Specialist',
    role: 'Certified Hair & Skin Expert',
  },
];

export default function BookingModal({ isOpen, onClose, initialData }) {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState([]);
  const [stylist, setStylist] = useState('Celebrity Artist Pradip');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(timeSlots[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSubmitted(false);
      if (initialData?.services && Array.isArray(initialData.services)) {
        setSelectedServices(initialData.services);
      } else if (initialData?.service) {
        setSelectedServices([initialData.service]);
      } else {
        setSelectedServices([]);
      }
      if (initialData?.stylist) {
        setStylist(initialData.stylist);
      }
    }
  }, [isOpen, initialData]);

  const toggleService = (serviceName) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((s) => s !== serviceName)
        : [...prev, serviceName]
    );
  };

  const handleWhatsAppBooking = () => {
    const salonPhone = '919566230568';
    const servicesText =
      selectedServices.length > 0 ? selectedServices.join(', ') : 'General Consultation';
    const message =
      `✨ *New Appointment Request - NAMMA SALON* ✨\n\n` +
      `👤 *Client Name:* ${name || 'Guest'}\n` +
      `📞 *Phone:* ${phone || 'Not provided'}\n` +
      `✂️ *Service(s):* ${servicesText}\n` +
      `🌟 *Stylist:* ${stylist}\n` +
      `📅 *Preferred Date:* ${date || 'Flexible'}\n` +
      `⏰ *Preferred Time Slot:* ${timeSlot}\n` +
      `📍 *Branch:* Karaikal (Opp. Indian Bank)\n` +
      (notes ? `📝 *Notes:* ${notes}\n` : '') +
      `\n_Please confirm availability._`;

    window.open(`https://wa.me/${salonPhone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleDirectSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#121212] border border-[#D4AF37]/40 shadow-[0_24px_80px_rgba(0,0,0,0.85)] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#2A2A2A]">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                  Karaikal Luxury Studio
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FAF3E0] mt-1">
                  Book Your Appointment
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="p-2 rounded-full bg-[#1A1A1A] text-[#FAF3E0]/70 hover:text-[#D4AF37] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-[#FAF3E0]">
                  Request Received!
                </h4>
                <p className="text-sm text-[#FAF3E0]/75 max-w-md mx-auto">
                  Thank you, <span className="text-[#F3E5AB] font-semibold">{name || 'Guest'}</span>.
                  Our Karaikal concierge will confirm your slot with{' '}
                  <span className="text-[#F3E5AB]">{stylist}</span> shortly.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={handleWhatsAppBooking}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Also Send via WhatsApp
                  </button>
                  <button
                    onClick={onClose}
                    className="px-6 py-3 rounded-full border border-[#D4AF37]/40 text-[#F3E5AB] text-sm font-medium"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleDirectSubmit} className="mt-6 space-y-6">
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setStep(s)}
                      className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                        step === s
                          ? 'bg-[#D4AF37] text-[#0A0A0A]'
                          : step > s
                          ? 'bg-[#D4AF37]/25 text-[#F3E5AB]'
                          : 'bg-[#1A1A1A] text-[#FAF3E0]/50'
                      }`}
                    >
                      Step {s}
                    </button>
                  ))}
                </div>

                {step === 1 && (
                  <div className="space-y-4">
                    <h4 className="font-serif text-lg font-semibold text-[#F3E5AB] flex items-center gap-2">
                      <Scissors className="w-4 h-4 text-[#D4AF37]" />
                      Select Services (Multi-select)
                    </h4>
                    <div className="max-h-64 overflow-y-auto pr-1 space-y-4">
                      {salonServices.map((cat) => (
                        <div key={cat.category}>
                          <p className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold mb-2">
                            {cat.category}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {cat.subgroups.flatMap((sub) => sub.items).map((item) => {
                              const active = selectedServices.includes(item.name);
                              return (
                                <button
                                  type="button"
                                  key={item.name}
                                  onClick={() => toggleService(item.name)}
                                  className={`px-3 py-1.5 rounded-full text-xs border transition-all ${
                                    active
                                      ? 'bg-[#D4AF37] text-[#0A0A0A] border-[#D4AF37] font-semibold'
                                      : 'bg-[#1A1A1A] text-[#FAF3E0]/80 border-[#2A2A2A] hover:border-[#D4AF37]/40'
                                  }`}
                                >
                                  {item.name} ({item.price})
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <h4 className="font-serif text-lg font-semibold text-[#F3E5AB] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                      Choose Your Stylist
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {stylists.map((s) => (
                        <button
                          type="button"
                          key={s.name}
                          onClick={() => setStylist(s.name)}
                          className={`text-left p-5 rounded-2xl border transition-all ${
                            stylist === s.name
                              ? 'bg-[#1A160B] border-[#D4AF37]'
                              : 'bg-[#1A1A1A] border-[#2A2A2A] hover:border-[#D4AF37]/40'
                          }`}
                        >
                          <p className="font-serif text-lg font-semibold text-[#FAF3E0]">
                            {s.name}
                          </p>
                          <p className="text-xs text-[#D4AF37] mt-1">{s.role}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <h4 className="font-serif text-lg font-semibold text-[#F3E5AB] flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#D4AF37]" />
                      Preferred Date &amp; Time Slot
                    </h4>
                    <div>
                      <label className="block text-xs text-[#FAF3E0]/70 mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF3E0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#FAF3E0]/70 mb-1.5">
                        Preferred Time Slot
                      </label>
                      <div className="grid sm:grid-cols-3 gap-2.5">
                        {timeSlots.map((slot) => (
                          <button
                            type="button"
                            key={slot}
                            onClick={() => setTimeSlot(slot)}
                            className={`p-3 rounded-xl border text-xs font-medium text-left transition-all ${
                              timeSlot === slot
                                ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#F3E5AB]'
                                : 'bg-[#1A1A1A] border-[#2A2A2A] text-[#FAF3E0]/75'
                            }`}
                          >
                            <Clock className="w-3.5 h-3.5 text-[#D4AF37] mb-1" />
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <h4 className="font-serif text-lg font-semibold text-[#F3E5AB]">
                      Your Contact Details
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-[#FAF3E0]/70 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full px-4 py-3 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF3E0]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[#FAF3E0]/70 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 95662 30568"
                          className="w-full px-4 py-3 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF3E0]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-[#FAF3E0]/70 mb-1.5">
                        Optional Notes
                      </label>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Any hair history or special requests..."
                        className="w-full px-4 py-3 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF3E0]"
                      />
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-[#2A2A2A] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={() => setStep(step - 1)}
                        className="px-5 py-2.5 rounded-full border border-[#2A2A2A] text-sm text-[#FAF3E0]/80 hover:border-[#D4AF37]/40"
                      >
                        Back
                      </button>
                    )}
                    {step < 4 && (
                      <button
                        type="button"
                        onClick={() => setStep(step + 1)}
                        className="px-6 py-2.5 rounded-full bg-[#D4AF37] text-[#0A0A0A] font-semibold text-sm"
                      >
                        Continue
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleWhatsAppBooking}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D4AF37]/60 text-[#F3E5AB] hover:bg-[#D4AF37]/10 text-sm font-medium transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Book Online via WhatsApp
                    </button>

                    {step === 4 && (
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
                      >
                        Submit Direct Request
                      </button>
                    )}
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
