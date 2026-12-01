import React from 'react';
import { Sparkles, Calendar } from 'lucide-react';
import ScrollCard from './ScrollCard';

const offers = [
  {
    title: 'Golden Bridal & Groom Packages',
    subtitle: 'Complete Pre-Wedding & Muhurtham Artistry',
    description:
      'Bespoke hair styling, 24K Golden Facial, manicure/pedicure, and celebrity finishing by Artist Pradip’s team.',
    badge: 'Limited Slots Available',
  },
  {
    title: 'Nanoplastia + Hair Spa Combo',
    subtitle: 'Complete Frizz-Free Restoration',
    description:
      '100% Formaldehyde-free Nanoplastia paired with a deep restorative Olaplex or Moroccan Hair Spa.',
    badge: 'Limited Slots Available',
  },
  {
    title: 'HydraFacial + Tan Removal Package',
    subtitle: 'Instant Glass-Skin Radiance',
    description:
      'Medical-grade vortex HydraFacial combined with clinical-grade face & neck D-Tan therapy.',
    badge: 'Limited Slots Available',
  },
];

export default function SpecialOffers({ onOpenBooking }) {
  return (
    <section id="offers" className="py-20 bg-[#121212] border-y border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Exclusive Curated Combos
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-2">
            Special Packages &amp; Offers
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {offers.map((offer, idx) => (
            <ScrollCard key={offer.title} index={idx}>
              <div className="relative h-full flex flex-col justify-between rounded-3xl bg-[#1A1A1A] border border-[#D4AF37]/30 p-7 overflow-hidden hover:border-[#D4AF37] transition-colors">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#C2185B] text-white text-[11px] font-semibold tracking-wider uppercase mb-5">
                    {offer.badge}
                  </span>

                  <h3 className="font-serif text-2xl font-bold text-[#FAF3E0]">
                    {offer.title}
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-[#D4AF37] mt-1.5 font-semibold">
                    {offer.subtitle}
                  </p>
                  <p className="text-sm text-[#FAF3E0]/75 mt-4 leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                <button
                  onClick={() => onOpenBooking({ service: offer.title })}
                  className="mt-7 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-sm hover:shadow-[0_0_24px_rgba(212,175,55,0.4)] transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  Claim Package
                </button>
              </div>
            </ScrollCard>
          ))}
        </div>
      </div>
    </section>
  );
}
