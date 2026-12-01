import React from 'react';
import { Crown, Sparkles, Calendar, CheckCircle2 } from 'lucide-react';
import SpecialOffers from '../components/SpecialOffers';

const timeline = [
  {
    phase: '60–90 Days Before',
    title: 'Hair Architecture & Scalp Prep',
    details:
      'Consultation with Celebrity Artist Pradip, Nanoplastia or Nanoplex smoothing, and Olaplex bond repair.',
  },
  {
    phase: '30 Days Before',
    title: 'Skin Luminosity & Tan Reversal',
    details:
      'HydraFacial vortex hydration, 24K Golden Facial, and Advanced Face & Neck Tan Removal.',
  },
  {
    phase: '3–5 Days Before',
    title: 'Grooming, Manicure & Final Polish',
    details:
      'Ice Cream Manicure & Pedicure, precision threading, full-body waxing/D-Tan, and groom beard sculpting.',
  },
];

export default function BridalPage({ onOpenBooking }) {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <section className="pt-14 pb-16 bg-gradient-to-b from-[#161209] to-[#0A0A0A] border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#1A160B] text-[#F3E5AB] text-xs font-semibold tracking-[0.18em] uppercase mb-5">
            <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Golden Bridal &amp; Groom Studio</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#FAF3E0] max-w-3xl">
            Bespoke Bridal &amp; Groom Transformations
          </h1>
          <p className="text-base text-[#FAF3E0]/75 mt-4 max-w-2xl leading-relaxed">
            Inspired by runway couture and tailored for Karaikal weddings. Book a private
            pre-bridal consultation with Celebrity Artist Pradip and our senior skin &amp; hair
            specialists.
          </p>

          <div className="mt-8">
            <button
              onClick={() =>
                onOpenBooking({
                  service: 'Golden Bridal & Groom Packages',
                  stylist: 'Celebrity Artist Pradip',
                })
              }
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-sm hover:shadow-[0_0_25px_rgba(212,175,55,0.45)] transition-all"
            >
              <Calendar className="w-4 h-4" />
              Book Bridal Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Pre-Bridal Timeline */}
      <section className="py-20 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Curated Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-2">
              Your Pre-Wedding Transformation Timeline
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {timeline.map((step) => (
              <div
                key={step.phase}
                className="rounded-3xl bg-[#181818] border border-[#2A2A2A] hover:border-[#D4AF37]/45 p-7 transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  <Sparkles className="w-3.5 h-3.5" />
                  {step.phase}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#FAF3E0] mt-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[#FAF3E0]/75 mt-3 leading-relaxed">
                  {step.details}
                </p>
                <div className="mt-5 pt-4 border-t border-[#2A2A2A] flex items-center gap-2 text-xs text-[#F3E5AB]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>Customized for Bride, Groom &amp; Family</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SpecialOffers onOpenBooking={onOpenBooking} />
    </div>
  );
}
