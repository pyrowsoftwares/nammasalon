import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  Calendar,
  Clock,
  Scissors,
  Sparkles,
  MessageCircle,
  User,
  Phone,
  MapPin,
} from 'lucide-react';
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

  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSubmitted(false);
      if (!date) setDate(todayStr);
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

  const buildWhatsAppUrl = () => {
    const salonPhone = '919566230568';
    const servicesText =
      selectedServices.length > 0 ? selectedServices.join(', ') : 'General Consultation';
    const formattedDate = date
      ? new Date(date).toLocaleDateString('en-IN', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })
      : 'Flexible';

    const message =
      `✨ *New Appointment Request - NAMMA SALON* ✨\n\n` +
      `👤 *Client Name:* ${name.trim() || 'Guest'}\n` +
      `📞 *Phone:* ${phone.trim() || 'Not provided'}\n` +
      `✂️ *Service(s):* ${servicesText}\n` +
      `🌟 *Stylist:* ${stylist}\n` +
      `📅 *Preferred Date:* ${formattedDate}\n` +
      `⏰ *Preferred Time Slot:* ${timeSlot}\n` +
      `📍 *Branch:* No. 81, Bharathiyar Rd (Opp. Indian Bank), Karaikal\n` +
      (notes.trim() ? `📝 *Notes:* ${notes.trim()}\n` : '') +
      `\n_Please confirm my appointment slot._`;

    return `https://wa.me/${salonPhone}?text=${encodeURIComponent(message)}`;
  };

  const redirectToWhatsApp = () => {
    const url = buildWhatsAppUrl();
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) {
      window.location.href = url;
    }
  };

  const handleConfirmAndRedirect = (e) => {
    e.preventDefault();
    setSubmitted(true);
    redirectToWhatsApp();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            className="relative z-10 w-full max-w-2xl max-h-[92vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#121212] border border-[#D4AF37]/40 shadow-[0_24px_80px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Sticky Modal Header */}
            <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5 border-b border-[#2A2A2A] bg-[#121212] shrink-0">
              <div>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                  Karaikal Luxury Studio
                </span>
                <h3 className="font-serif text-xl sm:text-3xl font-bold text-[#FAF3E0] mt-0.5">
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
              <div className="p-6 sm:p-10 text-center space-y-5 overflow-y-auto">
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-[#FAF3E0]">
                  Redirecting to WhatsApp...
                </h4>
                <p className="text-sm text-[#FAF3E0]/75 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-[#F3E5AB] font-semibold">{name || 'Guest'}</span>.
                  Your appointment details for{' '}
                  <span className="text-[#F3E5AB]">
                    {selectedServices.length > 0 ? selectedServices.join(', ') : 'Consultation'}
                  </span>{' '}
                  with <span className="text-[#F3E5AB]">{stylist}</span> have been prepared for
                  WhatsApp confirmation.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Open WhatsApp Concierge
                  </a>
                  <button
                    onClick={onClose}
                    className="px-6 py-3.5 rounded-full border border-[#D4AF37]/40 text-[#F3E5AB] text-sm font-medium"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirmAndRedirect} className="flex flex-col flex-1 min-h-0">
                {/* Scrollable Body */}
                <div className="p-5 sm:p-8 space-y-6 overflow-y-auto flex-1">
                  {/* Step Indicator */}
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { num: 1, label: 'Services' },
                      { num: 2, label: 'Stylist' },
                      { num: 3, label: 'Date & Time' },
                      { num: 4, label: 'Confirm' },
                    ].map((s) => (
                      <button
                        type="button"
                        key={s.num}
                        onClick={() => setStep(s.num)}
                        className={`py-2 px-1 rounded-xl text-[11px] sm:text-xs font-semibold transition-colors ${
                          step === s.num
                            ? 'bg-[#D4AF37] text-[#0A0A0A]'
                            : step > s.num
                            ? 'bg-[#D4AF37]/25 text-[#F3E5AB]'
                            : 'bg-[#1A1A1A] text-[#FAF3E0]/50'
                        }`}
                      >
                        {s.num}. {s.label}
                      </button>
                    ))}
                  </div>

                  {/* Step 1: Services */}
                  {step === 1 && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif text-lg font-semibold text-[#F3E5AB] flex items-center gap-2">
                          <Scissors className="w-4 h-4 text-[#D4AF37]" />
                          Select Services
                        </h4>
                        <span className="text-xs text-[#D4AF37] font-medium">
                          {selectedServices.length} selected
                        </span>
                      </div>

                      <div className="space-y-5">
                        {salonServices.map((cat) => (
                          <div key={cat.category}>
                            <p className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-semibold mb-2">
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
                                    className={`px-3 py-1.5 rounded-full text-xs border text-left transition-all ${
                                      active
                                        ? 'bg-[#D4AF37] text-[#0A0A0A] border-[#D4AF37] font-semibold'
                                        : 'bg-[#1A1A1A] text-[#FAF3E0]/85 border-[#2A2A2A] hover:border-[#D4AF37]/40'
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

                  {/* Step 2: Stylist */}
                  {step === 2 && (
                    <div className="space-y-4">
                      <h4 className="font-serif text-lg font-semibold text-[#F3E5AB] flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                        Choose Your Stylist
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-3.5">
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

                  {/* Step 3: Date & Time */}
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
                          min={todayStr}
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
                              className={`p-3.5 rounded-xl border text-xs font-medium text-left transition-all ${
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

                  {/* Step 4: Contact Details + Appointment Summary */}
                  {step === 4 && (
                    <div className="space-y-5">
                      <h4 className="font-serif text-lg font-semibold text-[#F3E5AB]">
                        Your Details &amp; Summary
                      </h4>

                      {/* Appointment Summary Box */}
                      <div className="rounded-2xl bg-[#1A160B]/70 border border-[#D4AF37]/30 p-4 space-y-2 text-xs">
                        <div className="flex items-start gap-2 text-[#FAF3E0]/85">
                          <Scissors className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-[#F3E5AB]">Services:</strong>{' '}
                            {selectedServices.length > 0
                              ? selectedServices.join(', ')
                              : 'General Consultation'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[#FAF3E0]/85">
                          <User className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                          <span>
                            <strong className="text-[#F3E5AB]">Stylist:</strong> {stylist}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[#FAF3E0]/85">
                          <Calendar className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                          <span>
                            <strong className="text-[#F3E5AB]">Slot:</strong> {date || 'Flexible'} •{' '}
                            {timeSlot}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[#FAF3E0]/85">
                          <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                          <span>
                            <strong className="text-[#F3E5AB]">Branch:</strong> Karaikal (Opp. Indian Bank)
                          </span>
                        </div>
                      </div>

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
                          <div className="relative">
                            <Phone className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+91 95662 30568"
                              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF3E0]"
                            />
                          </div>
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
                </div>

                {/* Sticky Footer Actions */}
                <div className="px-5 py-4 sm:px-8 sm:py-5 border-t border-[#2A2A2A] bg-[#121212] flex items-center justify-between gap-3 shrink-0">
                  <div className="flex items-center gap-2">
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={() => setStep(step - 1)}
                        className="px-4 sm:px-5 py-2.5 rounded-full border border-[#2A2A2A] text-xs sm:text-sm text-[#FAF3E0]/80 hover:border-[#D4AF37]/40"
                      >
                        Back
                      </button>
                    )}
                    {step < 4 && (
                      <button
                        type="button"
                        onClick={() => setStep(step + 1)}
                        className="px-5 sm:px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-xs sm:text-sm"
                      >
                        Continue
                      </button>
                    )}
                  </div>

                  {step === 4 ? (
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-xs sm:text-sm hover:shadow-[0_0_24px_rgba(212,175,55,0.45)] transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Confirm &amp; Send on WhatsApp
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={redirectToWhatsApp}
                      className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full border border-[#D4AF37]/50 text-[#F3E5AB] hover:bg-[#D4AF37]/10 text-xs sm:text-sm font-medium transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span className="hidden sm:inline">Express WhatsApp</span>
                      <span className="sm:hidden">WhatsApp</span>
                    </button>
                  )}
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
