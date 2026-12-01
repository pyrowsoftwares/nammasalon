import React from 'react';
import AboutFounder from '../components/AboutFounder';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';

export default function AboutPage({ onOpenBooking }) {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <section className="pt-14 pb-10 bg-gradient-to-b from-[#161209] to-[#121212] border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Our Story &amp; Artistry
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#FAF3E0] mt-2">
            Celebrity Artist Pradip &amp; Namma Salon
          </h1>
          <p className="text-sm sm:text-base text-[#FAF3E0]/70 mt-2 max-w-2xl">
            Over 10+ years of editorial hair artistry and 50,000+ transformations, now
            anchoring Karaikal’s premier luxury unisex salon.
          </p>
        </div>
      </section>

      <AboutFounder onOpenBooking={onOpenBooking} />
      <WhyChooseUs />
      <Testimonials />
    </div>
  );
}
