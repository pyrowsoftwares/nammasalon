import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Women Services', to: '/services/women' },
  { label: 'Men Services', to: '/services/men' },
  { label: 'Hair Science', to: '/treatments' },
  { label: 'Bridal', to: '/bridal' },
  { label: 'Offers', to: '/offers' },
  { label: 'About Pradip', to: '/about' },
  { label: 'Salon Locator', to: '/contact' },
];

export default function Navbar({ onOpenBooking }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#0A0A0A]/95 shadow-[0_10px_35px_rgba(0,0,0,0.75)]'
            : 'bg-[#0A0A0A]/95'
        }`}
      >
        {/* Gold Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] origin-left bg-gradient-to-r from-[#997A15] via-[#D4AF37] to-[#F3E5AB]"
        />
        {/* FIRST NAVBAR: Only Logo + Book Appointment */}
        <div className="border-b border-[#D4AF37]/20 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">
            <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
              <img
                src="/images/logo.jpg"
                alt="Namma Salon Crest"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border border-[#D4AF37]/50 shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="min-w-0">
                <span className="block font-serif text-base sm:text-2xl font-bold tracking-wider text-gold-gradient truncate">
                  NAMMA SALON
                </span>
                <span className="block text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.22em] uppercase text-[#F3E5AB]/80 truncate">
                  By Celebrity Artist Pradip
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-xs sm:text-sm hover:shadow-[0_0_25px_rgba(212,175,55,0.45)] transition-all whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="sm:hidden">Book Now</span>
                <span className="hidden sm:inline">Book Appointment</span>
              </button>

              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="lg:hidden p-2 rounded-lg border border-[#D4AF37]/30 text-[#F3E5AB] hover:bg-[#D4AF37]/10 transition-colors"
              >
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* SECOND NAVBAR: All Menu Links (Visible & Scrollable on Mobile, Centered on Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="bg-[#0E0E0E]/95 border-b border-[#D4AF37]/25 backdrop-blur-md"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-11 sm:h-12 flex items-center justify-start lg:justify-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative py-2.5 sm:py-3 text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#F3E5AB]'
                      : 'text-[#FAF3E0]/75 hover:text-[#D4AF37]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      {/* Mobile Slide-Out Drawer (Rendered outside <header> so fixed positioning is never trapped) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-[#121212] border-l border-[#D4AF37]/30 z-50 p-6 flex flex-col justify-between lg:hidden overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#D4AF37]/20">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/images/logo.jpg"
                      alt="Namma Salon"
                      className="w-9 h-9 rounded-full object-cover border border-[#D4AF37]/40"
                    />
                    <span className="font-serif text-lg font-bold text-gold-gradient">
                      NAMMA SALON
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-2 rounded-lg text-[#F3E5AB] hover:bg-[#D4AF37]/10"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-5 flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#D4AF37]/15 text-[#F3E5AB] border border-[#D4AF37]/30'
                            : 'text-[#FAF3E0]/85 hover:text-[#D4AF37] hover:bg-[#1A1A1A]'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[#D4AF37]/20">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-sm"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
