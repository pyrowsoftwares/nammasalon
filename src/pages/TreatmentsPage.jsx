import React from 'react';
import { ShieldCheck, Sparkles, Calendar } from 'lucide-react';
import { salonServices } from '../data/services';
import Transformations from '../components/Transformations';

export default function TreatmentsPage({ onOpenBooking }) {
  const hairTreatments =
    salonServices.find((c) => c.category === 'Hair Treatments')?.subgroups[0]?.items || [];

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Page Hero */}
      <section className="pt-14 pb-14 bg-gradient-to-b from-[#161209] to-[#0A0A0A] border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#1A160B] text-[#F3E5AB] text-xs font-semibold tracking-[0.18em] uppercase mb-5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>100% Formaldehyde-Free Options</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#FAF3E0]">
            Runway Hair Science &amp; Transformations
          </h1>
          <p className="text-base text-[#FAF3E0]/75 mt-3 max-w-2xl leading-relaxed">
            Discover clinical-grade hair restoration protocols—from Nanoplastia and Kerablast to
            Nanoplex and Olaplex bond repair—tailored to your hair’s exact porosity and texture.
          </p>
        </div>
      </section>

      {/* Official Creatives + Myth vs Truth */}
      <Transformations onOpenBooking={onOpenBooking} />

      {/* Complete 8 Clinical Treatments Grid */}
      <section className="py-20 bg-[#121212] border-t border-[#D4AF37]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Official Treatment Menu
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-2">
              All Clinical Hair Therapies
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {hairTreatments.map((item) => (
              <div
                key={item.name}
                className="rounded-3xl bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#D4AF37]/50 p-7 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-serif text-2xl font-bold text-[#FAF3E0]">
                      {item.name}
                    </h3>
                    {item.tag && (
                      <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#F3E5AB] text-xs font-semibold">
                        <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#FAF3E0]/75 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#2A2A2A] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#FAF3E0]/50 block">
                      Indicative Price
                    </span>
                    <span className="text-xl font-bold text-[#F3E5AB]">{item.price}</span>
                  </div>

                  <button
                    onClick={() => onOpenBooking({ service: item.name })}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-xs sm:text-sm"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Therapy
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
