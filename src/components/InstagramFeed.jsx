import React from 'react';
import { Play, Instagram, Eye } from 'lucide-react';
import ScrollCard from './ScrollCard';

const reels = [
  {
    title: 'Nanoplastia Gloss Reveal',
    views: '48.2K',
    tag: 'Hair Transformation',
  },
  {
    title: 'Celebrity Cut with Pradip',
    views: '62.5K',
    tag: 'Signature Styling',
  },
  {
    title: 'HydraFacial Glass Skin',
    views: '31.9K',
    tag: 'Luxury Skin Care',
  },
];

export default function InstagramFeed() {
  return (
    <section id="reels" className="py-20 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Studio Reels
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-2">
              Trending on Instagram @nammasalon
            </h2>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D4AF37]/50 text-[#F3E5AB] text-sm font-medium hover:bg-[#D4AF37]/10 transition-all self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4" />
            Follow on Instagram
          </a>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {reels.map((reel, idx) => (
            <ScrollCard key={reel.title} index={idx}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-[9/16] rounded-3xl overflow-hidden bg-gradient-to-b from-[#1E1A10] via-[#141414] to-[#0A0A0A] border border-[#2A2A2A] hover:border-[#D4AF37]/50 p-6 flex flex-col justify-between transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#D4AF37]/30 text-[11px] font-medium text-[#F3E5AB]">
                    {reel.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 text-[11px] text-[#FAF3E0]/80">
                    <Eye className="w-3 h-3 text-[#D4AF37]" />
                    {reel.views}
                  </span>
                </div>

                <div className="self-center w-16 h-16 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/60 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#D4AF37] transition-all">
                  <Play className="w-6 h-6 text-[#F3E5AB] group-hover:text-[#0A0A0A] fill-current ml-0.5" />
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#FAF3E0]">
                    {reel.title}
                  </h3>
                  <p className="text-xs text-[#D4AF37] mt-1">Watch on @nammasalon</p>
                </div>
              </a>
            </ScrollCard>
          ))}
        </div>
      </div>
    </section>
  );
}
