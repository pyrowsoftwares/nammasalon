import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import ScrollCard from './ScrollCard';

const transformationTabs = [
  {
    id: 'smoothing',
    label: 'Hair Smoothing',
    items: [
      {
        title: 'Nanoplastia Silk Transformation',
        before: 'Frizzy, porous & heat-damaged texture',
        after: 'Mirror-shine, weightless & formaldehyde-free',
        duration: '3.5 Hours • By Senior Specialist',
      },
      {
        title: 'Kerablast Cuticle Rebuild',
        before: 'Dull, brittle & uneven volume',
        after: 'Ultra-sleek, hydrated & manageable finish',
        duration: '3 Hours • By Artist Pradip',
      },
    ],
  },
  {
    id: 'balayage',
    label: 'Balayage & Colour',
    items: [
      {
        title: 'Sun-Kissed Caramel Balayage',
        before: 'Flat single-tone virgin dark hair',
        after: 'Hand-painted dimensional caramel ribbons',
        duration: '4 Hours • Olaplex Protected',
      },
      {
        title: 'Global Rich Espresso + Highlights',
        before: 'Uneven regrowth & brassy ends',
        after: 'Seamless root-to-tip lustre',
        duration: '3 Hours • Custom Tone',
      },
    ],
  },
  {
    id: 'hydrafacial',
    label: 'HydraFacial',
    items: [
      {
        title: 'Medical-Grade Vortex HydraFacial',
        before: 'Congested pores & dull skin tone',
        after: 'Glass-skin hydration & instant radiance',
        duration: '60 Mins • All Skin Types',
      },
      {
        title: '24K Golden Brightening Ritual',
        before: 'Sun tan & fatigued complexion',
        after: 'Luminous, even-toned bridal glow',
        duration: '75 Mins • Pure Gold Foil',
      },
    ],
  },
  {
    id: 'mens',
    label: "Men's Styling",
    items: [
      {
        title: 'Celebrity Precision Crop & Beard',
        before: 'Overgrown bulk & undefined neckline',
        after: 'Tailored fade, textured top & razor beard',
        duration: '45 Mins • With Artist Pradip',
      },
      {
        title: 'Men Cap Highlights & Styling',
        before: 'Flat straight hair',
        after: 'Natural dimensional texture',
        duration: '90 Mins • Custom Finish',
      },
    ],
  },
];

export default function Transformations({ onOpenBooking }) {
  const [activeTab, setActiveTab] = useState('smoothing');
  const current = transformationTabs.find((t) => t.id === activeTab) || transformationTabs[0];

  return (
    <section id="transformations" className="py-20 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Real Results
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-2">
            Our Signature Transformations
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {transformationTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold'
                  : 'bg-[#181818] text-[#FAF3E0]/75 border border-[#2A2A2A] hover:border-[#D4AF37]/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Official Brand Treatment Spotlights */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="rounded-3xl overflow-hidden border border-[#D4AF37]/30 bg-[#141414]">
            <img
              src="/images/nanoplastia.jpg"
              alt="Namma Salon Nanoplastia Treatment"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-3xl overflow-hidden border border-[#D4AF37]/30 bg-[#141414]">
            <img
              src="/images/kerablast.jpg"
              alt="Namma Salon Kerablast Hair Treatment"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Before / After Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {current.items.map((item, idx) => (
            <ScrollCard key={item.title} index={idx}>
              <div className="h-full rounded-3xl bg-[#181818] border border-[#2A2A2A] hover:border-[#D4AF37]/40 p-6 sm:p-8 transition-colors">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h3 className="font-serif text-2xl font-semibold text-[#FAF3E0]">
                    {item.title}
                  </h3>
                  <Sparkles className="w-5 h-5 text-[#D4AF37] shrink-0" />
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="rounded-2xl bg-[#121212] border border-[#2A2A2A] p-4">
                    <span className="text-[11px] uppercase tracking-wider text-[#FAF3E0]/50 font-semibold">
                      Before
                    </span>
                    <p className="text-sm text-[#FAF3E0]/80 mt-1.5">{item.before}</p>
                  </div>
                  <div className="rounded-2xl bg-[#1A160B] border border-[#D4AF37]/35 p-4">
                    <span className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-semibold">
                      After
                    </span>
                    <p className="text-sm text-[#F3E5AB] mt-1.5 font-medium">{item.after}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-[#FAF3E0]/60">
                  <span>{item.duration}</span>
                  <button
                    onClick={() => onOpenBooking({ service: item.title })}
                    className="inline-flex items-center gap-1 text-[#D4AF37] hover:text-[#F3E5AB] font-semibold"
                  >
                    Book This Look <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </ScrollCard>
          ))}
        </div>
      </div>
    </section>
  );
}
