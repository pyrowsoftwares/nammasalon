import React, { useEffect, useRef, useState } from 'react';
import { Play, Instagram, X, ExternalLink, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import ScrollCard from './ScrollCard';

const INSTAGRAM_HANDLE = 'namma_salon_karaikal';
const INSTAGRAM_PROFILE_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

function formatCaptionTitle(caption) {
  if (!caption) return 'Studio Reel';
  const firstLine = caption.split('\n')[0].trim();
  return firstLine.length > 52 ? `${firstLine.slice(0, 49)}...` : firstLine;
}

function formatDate(timestamp) {
  if (!timestamp) return '';
  try {
    return new Date(timestamp).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export default function InstagramFeed() {
  const [reels, setReels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const carouselRef = useRef(null);

  const scrollCarousel = (direction) => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.75, 290);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  useEffect(() => {
    const primaryUrl = import.meta.env.VITE_INSTAGRAM_FEED_URL || '/api/instagram-feed';
    let cancelled = false;

    const fetchJson = async (url) => {
      const res = await fetch(url);
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        throw new Error(`HTTP ${res.status}`);
      }
      return res.json();
    };

    fetchJson(primaryUrl)
      .catch(() => (primaryUrl === '/instagram-feed.json' ? Promise.reject() : fetchJson('/instagram-feed.json')))
      .then((payload) => {
        if (cancelled) return;
        const items = Array.isArray(payload) ? payload : payload?.data;
        if (!Array.isArray(items) || items.length === 0) {
          setReels([]);
          setLoading(false);
          return;
        }

        const videos = items.filter((item) => item.media_type === 'VIDEO' && item.media_url);
        const selected = (videos.length > 0 ? videos : items).slice(0, 12);

        const mapped = selected.map((item) => ({
          id: item.id,
          title: formatCaptionTitle(item.caption),
          caption: item.caption || '',
          date: formatDate(item.timestamp),
          tag: item.media_type === 'VIDEO' ? 'Instagram Reel' : 'Studio Post',
          thumbnail: item.thumbnail_url || item.media_url,
          videoUrl: item.media_type === 'VIDEO' ? item.media_url : null,
          permalink: item.permalink || INSTAGRAM_PROFILE_URL,
        }));

        setReels(mapped);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % reels.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + reels.length) % reels.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, reels.length]);

  const activeReel = activeIndex !== null ? reels[activeIndex] : null;

  return (
    <section id="reels" className="py-20 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Live Studio Reels
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-2">
              Latest from @{INSTAGRAM_HANDLE}
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            {!loading && reels.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollCarousel(-1)}
                  aria-label="Scroll reels left"
                  className="w-10 h-10 rounded-full border border-[#D4AF37]/40 bg-[#141414] text-[#F3E5AB] hover:bg-[#D4AF37]/15 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(1)}
                  aria-label="Scroll reels right"
                  className="w-10 h-10 rounded-full border border-[#D4AF37]/40 bg-[#141414] text-[#F3E5AB] hover:bg-[#D4AF37]/15 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D4AF37]/50 text-[#F3E5AB] text-sm font-medium hover:bg-[#D4AF37]/10 transition-all"
            >
              <Instagram className="w-4 h-4" />
              Follow on Instagram
            </a>
          </div>
        </div>

        {loading && (
          <div className="flex gap-5 overflow-hidden">
            {[0, 1, 2, 3].map((skeleton) => (
              <div
                key={skeleton}
                className="shrink-0 w-[72vw] sm:w-[270px] lg:w-[290px] aspect-[9/16] rounded-3xl bg-[#141414] border border-[#2A2A2A] animate-pulse p-6 flex flex-col justify-between"
              >
                <div className="h-6 w-28 rounded-full bg-[#222]" />
                <div className="self-center w-16 h-16 rounded-full bg-[#222]" />
                <div className="space-y-2">
                  <div className="h-5 w-3/4 rounded bg-[#222]" />
                  <div className="h-3 w-1/2 rounded bg-[#222]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && (error || reels.length === 0) && (
          <div className="rounded-3xl border border-[#2A2A2A] bg-[#141414] p-10 text-center">
            <Instagram className="w-10 h-10 text-[#D4AF37] mx-auto mb-3" />
            <h3 className="font-serif text-xl font-semibold text-[#FAF3E0]">
              Watch Our Latest Reels on Instagram
            </h3>
            <p className="text-sm text-[#FAF3E0]/70 mt-2 max-w-md mx-auto">
              Explore our newest hair transformations, bridal looks, and skin treatments directly on @{INSTAGRAM_HANDLE}.
            </p>
            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full bg-[#D4AF37] text-[#0A0A0A] text-sm font-semibold hover:bg-[#F3E5AB] transition-colors"
            >
              <Instagram className="w-4 h-4" />
              Open @{INSTAGRAM_HANDLE}
            </a>
          </div>
        )}

        {!loading && !error && reels.length > 0 && (
          <div
            ref={carouselRef}
            className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {reels.map((reel, idx) => (
              <ScrollCard
                key={reel.id}
                index={idx}
                className="shrink-0 w-[72vw] sm:w-[270px] lg:w-[290px] snap-start"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="w-full text-left group relative aspect-[9/16] rounded-3xl overflow-hidden bg-[#141414] border border-[#2A2A2A] hover:border-[#D4AF37]/70 p-6 flex flex-col justify-between transition-all cursor-pointer"
                >
                  {reel.videoUrl ? (
                    <video
                      src={reel.videoUrl}
                      poster={reel.thumbnail}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    reel.thumbnail && (
                      <img
                        src={reel.thumbnail}
                        alt={reel.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                      />
                    )
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/50" />

                  <div className="relative z-10 flex items-center justify-between w-full">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#D4AF37]/40 text-[11px] font-medium text-[#F3E5AB]">
                      {reel.tag}
                    </span>
                    {reel.date && (
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] text-[#FAF3E0]/80">
                        {reel.date}
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 self-center w-16 h-16 rounded-full bg-black/50 backdrop-blur-md border border-[#D4AF37]/70 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#D4AF37] transition-all">
                    <Play className="w-6 h-6 text-[#F3E5AB] group-hover:text-[#0A0A0A] fill-current ml-0.5" />
                  </div>

                  <div className="relative z-10 w-full">
                    <h3 className="font-serif text-lg font-semibold text-[#FAF3E0] line-clamp-2">
                      {reel.title}
                    </h3>
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] mt-1.5">
                      <Volume2 className="w-3.5 h-3.5" />
                      Tap to watch with sound
                    </p>
                  </div>
                </button>
              </ScrollCard>
            ))}
          </div>
        )}
      </div>

      {activeReel && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-md max-h-[90vh] flex flex-col bg-[#111] border border-[#D4AF37]/30 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-2 min-w-0">
                <Instagram className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-sm font-medium text-[#FAF3E0] truncate">
                  @{INSTAGRAM_HANDLE}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeReel.permalink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 text-xs text-[#F3E5AB] transition-colors"
                >
                  Instagram
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close video player"
                  className="p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-[#FAF3E0] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative bg-black flex-1 min-h-0 flex items-center justify-center">
              {activeReel.videoUrl ? (
                <video
                  key={activeReel.id}
                  src={activeReel.videoUrl}
                  poster={activeReel.thumbnail}
                  controls
                  controlsList="nofullscreen"
                  disablePictureInPicture
                  autoPlay
                  playsInline
                  className="w-full max-h-[70vh] object-contain bg-black"
                />
              ) : (
                <img
                  src={activeReel.thumbnail}
                  alt={activeReel.title}
                  className="w-full max-h-[70vh] object-contain bg-black"
                />
              )}

              {reels.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous reel"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + reels.length) % reels.length)
                    }
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next reel"
                    onClick={() => setActiveIndex((activeIndex + 1) % reels.length)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {activeReel.caption && (
              <div className="px-4 py-3 max-h-28 overflow-y-auto border-t border-white/10">
                <p className="text-xs text-[#FAF3E0]/80 whitespace-pre-line leading-relaxed">
                  {activeReel.caption}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
