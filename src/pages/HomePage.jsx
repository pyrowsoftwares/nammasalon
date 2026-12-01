import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Scissors, Crown, Droplets, HeartHandshake } from 'lucide-react';
import Hero from '../components/Hero';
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

export default function HomePage({ onOpenBooking }) {
  return (
    <>
      <Hero onOpenBooking={onOpenBooking} />

      {/* Lakmé-Style Runway Category Showcase (Curated Experiences) */}
      <section className="py-20 bg-[#121212] border-t border-[#D4AF37]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                Curated Experiences
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-2">
                Explore Signature Departments
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F3E5AB] hover:text-[#D4AF37] transition-colors"
            >
              View Full Price List <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {pillarCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  variants={cardVariants}
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                >
                  <Link
                    to={card.to}
                    className="group h-full rounded-3xl bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#D4AF37]/70 hover:shadow-[0_16px_40px_rgba(212,175,55,0.12)] p-7 flex flex-col justify-between transition-all duration-300"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center group-hover:bg-[#D4AF37]/20 group-hover:scale-110 transition-all duration-300">
                          <Icon className="w-6 h-6 text-[#D4AF37]" />
                        </div>
                        <span className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-semibold">
                          {card.subtitle}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-[#FAF3E0] group-hover:text-[#F3E5AB] transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-sm text-[#FAF3E0]/70 mt-3 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#2A2A2A] flex items-center justify-between text-xs font-semibold text-[#F3E5AB]">
                      <span>Explore Department</span>
                      <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1.5 transition-transform duration-300" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Official Brand Science Spotlight */}
      <section className="py-20 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
          >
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
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden border border-[#D4AF37]/30 bg-[#141414]"
            >
              <img
                src="/images/nanoplastia.jpg"
                alt="Why Nanoplastia Treatment is a Game-Changer"
                className="w-full h-auto object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden border border-[#D4AF37]/30 bg-[#141414]"
            >
              <img
                src="/images/kerablast.jpg"
                alt="Kerablast Hair Treatment Myth vs Truth"
                className="w-full h-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <AboutFounder onOpenBooking={onOpenBooking} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <WhyChooseUs />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <InstagramFeed />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <Testimonials />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <ContactLocation onOpenBooking={onOpenBooking} />
      </motion.div>
    </>
  );
}
