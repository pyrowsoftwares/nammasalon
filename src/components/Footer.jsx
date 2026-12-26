import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[#D4AF37]/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 pb-12 border-b border-[#2A2A2A]">
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="Namma Salon Crest"
                className="w-11 h-11 rounded-full object-cover border border-[#D4AF37]/40"
              />
              <div>
                <span className="block font-serif text-xl font-bold text-gold-gradient">
                  NAMMA SALON
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#F3E5AB]/70">
                  By Celebrity Artist Pradip
                </span>
              </div>
            </Link>
            <p className="text-xs text-[#FAF3E0]/60 leading-relaxed">
              Karaikal’s premier luxury unisex salon delivering celebrity hair artistry,
              clinical skin care, and bespoke bridal transformations.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-[#F3E5AB] mb-4">
              Explore Pages
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF3E0]/70">
              <li><Link to="/" className="hover:text-[#D4AF37]">Home</Link></li>
              <li><Link to="/services/women" className="hover:text-[#D4AF37]">Women Services</Link></li>
              <li><Link to="/services/men" className="hover:text-[#D4AF37]">Men Services</Link></li>
              <li><Link to="/treatments" className="hover:text-[#D4AF37]">Hair Science &amp; Transformations</Link></li>
              <li><Link to="/bridal" className="hover:text-[#D4AF37]">Bridal &amp; Packages</Link></li>
              <li><Link to="/offers" className="hover:text-[#D4AF37]">Offers &amp; Reels</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-[#F3E5AB] mb-4">
              Signature Services
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF3E0]/70">
              <li><Link to="/treatments" className="hover:text-[#D4AF37]">Nanoplastia &amp; Nanoplex</Link></li>
              <li><Link to="/treatments" className="hover:text-[#D4AF37]">Kerablast Hair Treatment</Link></li>
              <li><Link to="/services" className="hover:text-[#D4AF37]">Celebrity Cuts with Pradip</Link></li>
              <li><Link to="/services" className="hover:text-[#D4AF37]">HydraFacial &amp; 24K Golden Facial</Link></li>
              <li><Link to="/services" className="hover:text-[#D4AF37]">Olaplex &amp; Moroccan Hair Spa</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-[#F3E5AB] mb-4">
              Karaikal Flagship
            </h4>
            <p className="text-xs text-[#FAF3E0]/70 mb-4 leading-relaxed">
              No. 81, Lemaire Street, Bharathiyar Road (Opp. Indian Bank), Karaikal, Puducherry.
              <br />
              Mon – Sun: 09:30 AM – 09:00 PM
              <br />
              Phone: +91 95662 30568
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, href: 'https://www.instagram.com/namma_salon_karaikal/', label: 'Instagram' },
                { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
                { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
                { icon: MessageCircle, href: 'https://wa.me/919566230568', label: 'WhatsApp' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full bg-[#181818] border border-[#2A2A2A] hover:border-[#D4AF37] flex items-center justify-center text-[#F3E5AB] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF3E0]/50">
          <p>Copyright © 2026 NAMMA SALON. All Rights Reserved.</p>
          <p>(GOVERNMENT TAXES ARE APPLICABLE)</p>
        </div>
      </div>
    </footer>
  );
}
