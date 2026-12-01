import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Calendar,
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
    id: 'celebrity',
    eyebrow: '★ CELEBRITY HAIRSTYLIST • FOUNDER & OWNER',
    headline: 'Where Celebrity Expertise Meets',
    highlight: 'Your Personal Style.',
    subtitle:
      'Transform Your Look, Elevate Your Confidence. Experience premium hair, skin, and grooming care at Karaikal’s premier luxury salon by Celebrity Artist Pradip.',
    ctaText: 'Book With Pradip',
    image: '/images/logo.jpg',
    imageAlt: 'Namma Salon Official Crest',
    badge: '50,000+ Transformations',
    isLogo: true,
  },
  {
    id: 'nanoplastia',
    eyebrow: 'RUNWAY HAIR SCIENCE • FORMALDEHYDE-FREE',
    headline: 'Mirror-Gloss Hair With',
    highlight: 'Nanoplastia & Kerablast.',
    subtitle:
      'Repair damage, eliminate frizz, and rebuild natural cuticle structure with our 100% chemical-safe, lightweight luxury hair therapies.',
    ctaText: 'Book Hair Therapy',
    image: '/images/nanoplastia.jpg',
    imageAlt: 'Nanoplastia Hair Treatment at Namma Salon',
    badge: 'Starting ₹ 7,999 onwards',
    isLogo: false,
  },
  {
    id: 'kerablast',
    eyebrow: 'MYTH VS TRUTH • CLINICAL HAIR INTEGRITY',
    headline: 'Silky, Strengthened Strands',
    highlight: 'Up to 75 Washes.',
    subtitle:
      'From Kerablast cuticle reconstruction to Nanoplex and Olaplex bond repair—experience salon science trusted by over 50,000+ clients.',
    ctaText: 'Explore Treatments',
    image: '/images/kerablast.jpg',
    imageAlt: 'Kerablast Before and After Transformation',
    badge: '4.9 ★ Rated Studio',
    isLogo: false,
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
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0A0A0A] pt-10 pb-16 lg:pt-16 lg:pb-24"
    >
      {/* Editorial radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.16),transparent_55%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Lakmé-style Editorial Carousel */}
        <div className="grid lg:grid-cols-12 gap-10 items-center min-h-[460px]">
          <div className="lg:col-span-7 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#1A160B]/85 text-[#F3E5AB] text-xs font-semibold tracking-[0.18em] uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{slide.eyebrow}</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-wide text-[#FAF3E0]">
                  {slide.headline}{' '}
                  <span className="text-gold-gradient italic font-semibold block sm:inline">
                    {slide.highlight}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-[#FAF3E0]/75 max-w-2xl leading-relaxed">
                  {slide.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    onClick={() => onOpenBooking()}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-sm sm:text-base hover:shadow-[0_0_28px_rgba(212,175,55,0.45)] transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    {slide.ctaText}
                  </button>

                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#D4AF37]/50 text-[#F3E5AB] font-medium text-sm sm:text-base hover:bg-[#D4AF37]/10 transition-all"
                  >
                    Explore Services &amp; Prices
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel Controls */}
            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={() =>
                  setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
                }
                aria-label="Previous slide"
                className="w-9 h-9 rounded-full border border-[#2A2A2A] hover:border-[#D4AF37] flex items-center justify-center text-[#F3E5AB] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === currentSlide
                        ? 'w-8 bg-[#D4AF37]'
                        : 'w-2 bg-[#2A2A2A] hover:bg-[#D4AF37]/50'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                aria-label="Next slide"
                className="w-9 h-9 rounded-full border border-[#2A2A2A] hover:border-[#D4AF37] flex items-center justify-center text-[#F3E5AB] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Visual Showcase */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-3xl border border-[#D4AF37]/35 bg-[#121212] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
              >
                <div className="aspect-square rounded-2xl overflow-hidden bg-[#0A0A0A] border border-[#D4AF37]/20 relative">
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    className={`w-full h-full ${
                      slide.isLogo ? 'object-contain p-6' : 'object-cover'
                    }`}
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-[#0A0A0A]/85 backdrop-blur-md border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#F3E5AB]">{slide.badge}</span>
                    <span className="text-[11px] text-[#D4AF37] uppercase tracking-wider font-semibold">
                      Karaikal Flagship
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Lakmé-style Inline Quick-Book Concierge Bar */}
        <div className="mt-10 rounded-2xl lg:rounded-full bg-[#141414]/95 backdrop-blur-md border border-[#D4AF37]/35 p-4 lg:pl-7 lg:pr-3 shadow-[0_16px_48px_rgba(0,0,0,0.65)]">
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
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-[#141414] border border-[#2A2A2A] hover:border-[#D4AF37]/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <div className="font-serif text-xl sm:text-2xl font-bold text-[#F3E5AB]">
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
