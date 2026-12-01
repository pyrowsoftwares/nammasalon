import React from 'react';
import ContactLocation from '../components/ContactLocation';

export default function ContactPage({ onOpenBooking }) {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <section className="pt-14 pb-10 bg-gradient-to-b from-[#161209] to-[#0A0A0A] border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Salon Locator
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#FAF3E0] mt-2">
            Visit Namma Salon Karaikal
          </h1>
          <p className="text-sm sm:text-base text-[#FAF3E0]/70 mt-2 max-w-2xl">
            No. 81, Lemaire Street, Bharathiyar Road (Opp. Indian Bank), Karaikal. Open daily
            from 09:30 AM to 09:00 PM.
          </p>
        </div>
      </section>

      <ContactLocation onOpenBooking={onOpenBooking} />
    </div>
  );
}
