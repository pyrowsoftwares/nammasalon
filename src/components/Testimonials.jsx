import React from 'react';
import { Star, Quote } from 'lucide-react';
import ScrollCard from './ScrollCard';

const reviews = [
  {
    name: 'Priya Dharshini',
    service: 'Nanoplastia Treatment',
    quote:
      'My hair has never felt this healthy and glossy. The fact that it is 100% formaldehyde-free gave me complete peace of mind. Truly the best luxury salon in Karaikal.',
  },
  {
    name: 'Karthik Raja',
    service: 'Hair Cut (with Pradip)',
    quote:
      'Pradip understands face structure like no one else. Worth every rupee—the consultation, hygiene, and final styling are on par with top metro celebrity studios.',
  },
  {
    name: 'Sneha Sundaram',
    service: 'HydraFacial & Balayage',
    quote:
      'I booked the HydraFacial and Balayage before my sister’s wedding. The staff is warm, unhurried, and the results were genuinely red-carpet ready.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-[#121212] border-t border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Verified Google Reviews
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-2">
            Loved by 50,000+ Clients
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <ScrollCard key={review.name} index={idx}>
              <div className="h-full rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A] p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-[#D4AF37]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-[#D4AF37]/40" />
                  </div>

                  <p className="text-sm text-[#FAF3E0]/80 leading-relaxed italic">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#2A2A2A]">
                  <p className="font-serif text-lg font-semibold text-[#FAF3E0]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#D4AF37] mt-0.5">{review.service}</p>
                </div>
              </div>
            </ScrollCard>
          ))}
        </div>
      </div>
    </section>
  );
}
