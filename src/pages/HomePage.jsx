import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Scissors, Crown, Droplets, HeartHandshake } from 'lucide-react';
import Hero from '../components/Hero';
import ScrollCard from '../components/ScrollCard';
import AboutFounder from '../components/AboutFounder';
import WhyChooseUs from '../components/WhyChooseUs';
import InstagramFeed from '../components/InstagramFeed';
import Testimonials from '../components/Testimonials';
import ContactLocation from '../components/ContactLocation';

const pillarCards = [
  {
    title: "Women's Couture Cut & Colour",
    subtitle: 'Starting ₹ 199 • With Artist Pradip',
    description: 'Signature face-framing cuts, Balayage, Ombre, and global colour artistry.',
    to: '/services/women',
    icon: Scissors,
  },
  {
    title: "Men's Grooming & Styling",
    subtitle: 'Starting ₹ 249 • Precision Fades',
    description: 'Celebrity cuts with Pradip, razor beard sculpting, and cap highlights.',
    to: '/services/men',
    icon: Crown,
  },
  {
    title: 'Nanoplastia & Kerablast',
    subtitle: '100% Formaldehyde-Free',
    description: 'Clinical-grade hair restructuring for mirror-gloss shine up to 75 washes.',
    to: '/treatments',
    icon: Sparkles,
  },
  {
    title: 'HydraFacial & 24K Skin Rituals',
    subtitle: 'Ageing • Sensitive • Dry • Oily',
    description: 'Medical-grade vortex hydration, Golden Facials, and advanced D-Tan.',
    to: '/services',
    icon: Droplets,
  },
  {
    title: 'Golden Bridal & Groom Studio',
    subtitle: 'Limited Slots Available',
    description: 'Pre-bridal timelines, trial sessions, and complete wedding-day artistry.',
    to: '/bridal',
    icon: HeartHandshake,
  },
];

export default function HomePage({ onOpenBooking }) {
  return (
    <>
      <Hero onOpenBooking={onOpenBooking} />

      {/* Apple / Framer-Inspired Pinned Storytelling Showcase: Curated Experiences */}
      <section className="py-24 bg-[#121212] border-t border-[#D4AF37]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky Editorial Narrative Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-40 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                Curated Experiences
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#FAF3E0] leading-[1.12]">
                Explore Signature Departments
              </h2>
              <p className="text-sm sm:text-base text-[#FAF3E0]/75 leading-relaxed">
                Each department at Namma Salon is engineered around clinical precision,
                formaldehyde-free formulations, and the editorial artistry of Celebrity
                Stylist Pradip. Scroll through our five pillars to explore services and
                transparent pricing.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-sm hover:shadow-[0_0_24px_rgba(212,175,55,0.4)] transition-all"
                >
                  View Full Price List <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Storytelling Scroll Cards Column */}
            <div className="lg:col-span-7 space-y-8">
              {pillarCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <ScrollCard key={card.title} index={idx}>
                    <Link
                      to={card.to}
                      className="group block rounded-3xl bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#D4AF37]/70 p-7 sm:p-8 transition-colors duration-500"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-colors">
                          <Icon className="w-6 h-6 text-[#D4AF37]" />
                        </div>
                        <span className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-semibold">
                          {card.subtitle}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FAF3E0] group-hover:text-[#F3E5AB] transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#FAF3E0]/70 mt-3 leading-relaxed">
                        {card.description}
                      </p>

                      <div className="mt-6 pt-4 border-t border-[#2A2A2A] flex items-center justify-between text-xs font-semibold text-[#F3E5AB]">
                        <span>Explore Department</span>
                        <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1.5 transition-transform duration-300" />
                      </div>
                    </Link>
                  </ScrollCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Official Brand Science Spotlight */}
      <section className="py-20 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                Clinical Hair Science
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-2">
                Nanoplastia &amp; Kerablast Transformations
              </h2>
            </div>
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D4AF37]/50 text-[#F3E5AB] text-sm font-medium hover:bg-[#D4AF37]/10 transition-all self-start md:self-auto"
            >
              Explore Hair Science <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <ScrollCard index={0}>
              <div className="rounded-3xl overflow-hidden border border-[#D4AF37]/30 bg-[#141414]">
                <img
                  src="/images/nanoplastia.jpg"
                  alt="Why Nanoplastia Treatment is a Game-Changer"
                  className="w-full h-auto object-cover"
                />
              </div>
            </ScrollCard>
            <ScrollCard index={1}>
              <div className="rounded-3xl overflow-hidden border border-[#D4AF37]/30 bg-[#141414]">
                <img
                  src="/images/kerablast.jpg"
                  alt="Kerablast Hair Treatment Myth vs Truth"
                  className="w-full h-auto object-cover"
                />
              </div>
            </ScrollCard>
          </div>
        </div>
      </section>

      <AboutFounder onOpenBooking={onOpenBooking} />
      <WhyChooseUs />
      <InstagramFeed />
      <Testimonials />
      <ContactLocation onOpenBooking={onOpenBooking} />
    </>
  );
}
