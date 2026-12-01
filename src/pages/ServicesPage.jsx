import React, { useState, useEffect } from 'react';
import Services from '../components/Services';

export default function ServicesPage({ initialGender = 'All', onBookMultiple }) {
  const [genderFilter, setGenderFilter] = useState(initialGender);

  useEffect(() => {
    setGenderFilter(initialGender);
  }, [initialGender]);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Page Hero Banner */}
      <section className="pt-14 pb-10 bg-gradient-to-b from-[#161209] to-[#121212] border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Official Karaikal Menu
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#FAF3E0] mt-2">
              {genderFilter === 'Women'
                ? "Women's Luxury Services"
                : genderFilter === 'Men'
                ? "Men's Grooming & Styling"
                : 'Complete Salon Services & Price List'}
            </h1>
            <p className="text-sm sm:text-base text-[#FAF3E0]/70 mt-2 max-w-2xl">
              Browse every service from our official menu. Add multiple services to your
              booking bag or book a single treatment directly.
            </p>
          </div>

          {/* Gender Switcher */}
          <div className="inline-flex p-1 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] self-start md:self-auto">
            {['All', 'Women', 'Men'].map((g) => (
              <button
                key={g}
                onClick={() => setGenderFilter(g)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                  genderFilter === g
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A]'
                    : 'text-[#FAF3E0]/70 hover:text-[#F3E5AB]'
                }`}
              >
                {g === 'All' ? 'All Services' : `${g}'s`}
              </button>
            ))}
          </div>
        </div>
      </section>

      <Services
        onBookMultiple={onBookMultiple}
        genderFilter={genderFilter}
      />
    </div>
  );
}
