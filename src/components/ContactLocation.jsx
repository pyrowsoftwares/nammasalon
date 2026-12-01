import React from 'react';
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';

export default function ContactLocation({ onOpenBooking }) {
  return (
    <section id="contact" className="py-20 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Info Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#141414] border border-[#D4AF37]/25 p-7 sm:p-9 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                  Visit Our Sanctuary
                </span>
                <h2 className="font-serif text-3xl font-bold text-[#FAF3E0] mt-2">
                  Karaikal Flagship Studio
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#FAF3E0]/80">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#FAF3E0]">Address</p>
                    <p className="mt-0.5 leading-relaxed">
                      No. 81, Lemaire Street, Bharathiyar Road (Opp. Indian Bank), Karaikal.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#FAF3E0]">Working Hours</p>
                    <p className="mt-0.5">Mon – Sun: 09:30 AM – 09:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#FAF3E0]">Direct Concierge</p>
                    <p className="mt-0.5">+91 95662 30568</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#2A2A2A] space-y-3">
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => onOpenBooking()}
                  className="flex-1 px-5 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-sm text-center"
                >
                  Book Appointment
                </button>
                <a
                  href="https://wa.me/919566230568"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#D4AF37]/50 text-[#F3E5AB] text-sm font-medium hover:bg-[#D4AF37]/10"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
              <p className="text-[11px] uppercase tracking-wider text-[#FAF3E0]/50 text-center">
                (GOVERNMENT TAXES ARE APPLICABLE)
              </p>
            </div>
          </div>

          {/* Right Google Map Embed */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#2A2A2A] min-h-[360px] bg-[#141414]">
            <iframe
              title="Namma Salon Karaikal Location"
              src="https://www.google.com/maps?q=Bharathiyar+Road+Karaikal&output=embed"
              className="w-full h-full min-h-[360px] grayscale contrast-125 opacity-90"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
