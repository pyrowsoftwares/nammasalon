import React from 'react';
import { Award, ShieldCheck, Sparkles, Crown } from 'lucide-react';
import ScrollCard from './ScrollCard';

const pillars = [
  {
    icon: Crown,
    title: 'Celebrity Stylist Lead',
    description:
      'Direct styling, precision cuts, and personal supervision by Celebrity Artist Pradip.',
  },
  {
    icon: ShieldCheck,
    title: 'Clinical Hair Integrity',
    description:
      'Safe, high-grade ingredients including Nanoplastia, Olaplex, and Kerablast—100% formaldehyde-free options.',
  },
  {
    icon: Sparkles,
    title: 'Bespoke Consultations',
    description:
      'Personalized hair and skin analysis before every service to match your texture and lifestyle.',
  },
  {
    icon: Award,
    title: 'Luxury Unisex Sanctuary',
    description:
      'Premium comfort, hygienic stations, and editorial hospitality in the heart of Karaikal.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Why Namma Salon
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-2">
            The Gold Standard of Hair &amp; Skin Care
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <ScrollCard key={pillar.title} index={idx}>
                <div className="group h-full rounded-2xl bg-[#181818] border border-[#2A2A2A] hover:border-[#D4AF37]/50 p-6 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mb-5 group-hover:bg-[#D4AF37]/20 transition-colors">
                    <Icon className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#FAF3E0] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#FAF3E0]/70 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </ScrollCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
