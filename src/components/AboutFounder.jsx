import React from 'react';
import { Award, Scissors, Sparkles, CheckCircle2 } from 'lucide-react';
import logoSvg from '../assets/logo.svg';

export default function AboutFounder({ onOpenBooking }) {
  return (
    <section id="about" className="py-20 bg-[#121212] border-y border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Editorial Profile Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#1A1A1A] border border-[#D4AF37]/30 p-7 sm:p-8 relative overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <span className="px-3.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F3E5AB] text-xs font-semibold tracking-wider uppercase">
                  Founder Spotlight
                </span>
                <img src={logoSvg} alt="Namma Salon Crest" className="w-10 h-10" />
              </div>

              <h3 className="font-serif text-3xl font-bold text-[#FAF3E0]">
                Celebrity Artist <span className="text-gold-gradient">Pradip</span>
              </h3>
              <p className="text-sm text-[#D4AF37] mt-1 font-medium">
                10+ Years of Editorial &amp; Celebrity Hair Artistry
              </p>

              <p className="mt-5 text-sm sm:text-base text-[#FAF3E0]/75 leading-relaxed">
                Renowned for precision couture cutting, bespoke colour architecture, and
                formaldehyde-free hair restoration protocols, Pradip brings metropolitan
                celebrity salon standards directly to Karaikal.
              </p>

              <div className="mt-6 pt-6 border-t border-[#2A2A2A] grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#FAF3E0]/85">
                  <Scissors className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Precision Cutting</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#FAF3E0]/85">
                  <Award className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Custom Restoration</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Salon Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              <Sparkles className="w-4 h-4" />
              <span>The Namma Salon Philosophy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF3E0] leading-tight">
              A Luxury Unisex Sanctuary in the Heart of Karaikal
            </h2>

            <p className="text-base text-[#FAF3E0]/75 leading-relaxed">
              Every appointment at Namma Salon begins with a one-on-one diagnostic consultation.
              Whether you are visiting for a signature haircut with Pradip, a 100%
              formaldehyde-free Nanoplex treatment, or a medical-grade HydraFacial, our studio
              combines clinical-grade hygiene with unhurried luxury.
            </p>

            <ul className="space-y-3 pt-2">
              {[
                'Private, sanitized luxury styling stations with international-grade equipment',
                'Bespoke hair & skin analysis before every treatment protocol',
                'Direct supervision and signature styling by Celebrity Artist Pradip',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#FAF3E0]/85">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <button
                onClick={() => onOpenBooking({ stylist: 'Celebrity Artist Pradip' })}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D4AF37]/50 text-[#F3E5AB] font-medium text-sm hover:bg-[#D4AF37]/10 transition-all"
              >
                Book Consultation with Pradip
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
