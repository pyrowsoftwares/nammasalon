import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ChevronLeft,
  Star,
  Award,
  ShieldCheck,
  Users,
  Scissors,
} from 'lucide-react';

const slides = [
  {
    id: 'transformation',
    image: '/images/hero-banner-1.jpg',
    imageAlt: 'Namma Salon — Luxury Care for Your Complete Transformation by Celebrity Hairstylist Pradip',
    bookingData: { stylist: 'Celebrity Artist Pradip' },
  },
  {
    id: 'membership',
    image: '/images/hero-banner-2.jpg',
    imageAlt: 'Namma Salon Membership — Celebrity Hairstylist Pradip, 50,000+ Happy Clients',
    bookingData: { service: 'Namma Salon Membership Inquiry', stylist: 'Celebrity Artist Pradip' },
  },
  {
    id: 'welcome-offer',
    image: '/images/hero-banner-3.jpg',
    imageAlt: 'Welcome to Namma Salon — 10% Off for New Customers',
    bookingData: { service: 'New Customer 10% Off Offer' },
  },
];

const stats = [
  { icon: Users, value: '50,000+', label: 'Transformations' },
  { icon: Award, value: '10+ Years', label: 'Celebrity Artistry' },
  { icon: ShieldCheck, value: '100%', label: 'Formaldehyde-Free Hair Treatments' },
  { icon: Star, value: '4.9 ★', label: 'Rated Salon' },
];

export default function Hero({ onOpenBooking }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [quickService, setQuickService] = useState('Hair Cut (with Pradip)');
  const [quickStylist, setQuickStylist] = useState('Celebrity Artist Pradip');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0A0A0A] pt-4 pb-16 lg:pt-6 lg:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.12),transparent_55%)]" />

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Full-Bleed Widescreen Banner Carousel */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D4AF37]/35 bg-[#0A0A0A] shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
          <div className="relative w-full aspect-[2/1]">
            <AnimatePresence mode="wait">
              <motion.button
                type="button"
                key={slide.id}
                onClick={() => onOpenBooking(slide.bookingData)}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="block w-full h-full cursor-pointer focus:outline-none"
                aria-label={slide.imageAlt}
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  className="w-full h-full object-cover object-center"
                />
              </motion.button>
            </AnimatePresence>

            {/* Left / Right Carousel Arrows */}
            <button
              type="button"
              onClick={() =>
                setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
              }
              aria-label="Previous slide"
              className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/60 backdrop-blur-md border border-[#D4AF37]/40 hover:border-[#D4AF37] hover:bg-black/80 flex items-center justify-center text-[#F3E5AB] transition-all"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              type="button"
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              aria-label="Next slide"
              className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/60 backdrop-blur-md border border-[#D4AF37]/40 hover:border-[#D4AF37] hover:bg-black/80 flex items-center justify-center text-[#F3E5AB] transition-all"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Bottom Dot Indicators */}
            <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-[#D4AF37]/25">
              {slides.map((s, idx) => (
                <button
                  type="button"
                  key={s.id}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === currentSlide
                      ? 'w-7 bg-[#D4AF37]'
                      : 'w-2 bg-[#FAF3E0]/40 hover:bg-[#D4AF37]/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Lakmé-style Inline Quick-Book Concierge Bar */}
        <div className="mt-8 rounded-2xl lg:rounded-full bg-[#141414]/95 backdrop-blur-md border border-[#D4AF37]/35 p-4 lg:pl-7 lg:pr-3 shadow-[0_16px_48px_rgba(0,0,0,0.65)]">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
            <div className="flex items-center gap-3 px-2">
              <Scissors className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <div className="w-full">
                <label className="block text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                  Quick Select Service
                </label>
                <select
                  value={quickService}
                  onChange={(e) => setQuickService(e.target.value)}
                  className="w-full bg-transparent text-sm text-[#FAF3E0] font-medium focus:outline-none cursor-pointer"
                >
                  <option className="bg-[#121212]" value="Hair Cut (with Pradip)">
                    Hair Cut (with Pradip) — ₹799
                  </option>
                  <option className="bg-[#121212]" value="Hair Cut Onwards (With Pradip)">
                    Women&apos;s Cut (With Pradip) — ₹1,500
                  </option>
                  <option className="bg-[#121212]" value="Nanoplastia Treatment">
                    Nanoplastia Treatment — ₹8,999+
                  </option>
                  <option className="bg-[#121212]" value="Kerablast Treatment">
                    Kerablast Treatment — ₹7,999+
                  </option>
                  <option className="bg-[#121212]" value="HydraFacial">
                    HydraFacial — ₹4,999
                  </option>
                  <option className="bg-[#121212]" value="Balayage / Ombre / Free Hand Technique">
                    Balayage / Ombre — ₹2,999+
                  </option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3 px-2 md:border-l md:border-[#2A2A2A] md:pl-5">
              <Award className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <div className="w-full">
                <label className="block text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                  Stylist Tier
                </label>
                <select
                  value={quickStylist}
                  onChange={(e) => setQuickStylist(e.target.value)}
                  className="w-full bg-transparent text-sm text-[#FAF3E0] font-medium focus:outline-none cursor-pointer"
                >
                  <option className="bg-[#121212]" value="Celebrity Artist Pradip">
                    Celebrity Artist Pradip
                  </option>
                  <option className="bg-[#121212]" value="Senior Salon Specialist">
                    Senior Salon Specialist
                  </option>
                </select>
              </div>
            </div>

            <div className="px-2 md:border-l md:border-[#2A2A2A] md:pl-5">
              <span className="block text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                Branch Location
              </span>
              <span className="block text-sm text-[#FAF3E0]/90 font-medium truncate">
                Bharathiyar Rd, Karaikal
              </span>
            </div>

            <button
              onClick={() =>
                onOpenBooking({
                  service: quickService,
                  stylist: quickStylist,
                })
              }
              className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-sm hover:shadow-[0_0_24px_rgba(212,175,55,0.45)] transition-all"
            >
              Book Instant Slot
            </button>
          </div>
        </div>

        {/* Trust Badges / Stats Bar */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A] hover:border-[#D4AF37]/40 transition-colors"
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <div className="font-serif text-lg sm:text-2xl font-bold text-[#F3E5AB]">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-[#FAF3E0]/70">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
