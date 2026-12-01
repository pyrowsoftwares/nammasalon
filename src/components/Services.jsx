import React, { useState, useMemo, useEffect } from 'react';
import { Search, Sparkles, Calendar, Check, ShoppingBag } from 'lucide-react';
import { salonServices } from '../data/services';
import ScrollCard from './ScrollCard';

export default function Services({ onBookMultiple, genderFilter = 'All' }) {
  const [activeCategory, setActiveCategory] = useState(salonServices[0].category);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBag, setSelectedBag] = useState([]);

  const toggleBag = (serviceName) => {
    setSelectedBag((prev) =>
      prev.includes(serviceName)
        ? prev.filter((s) => s !== serviceName)
        : [...prev, serviceName]
    );
  };

  const matchesGender = (sub, item) => {
    if (genderFilter === 'All') return true;
    if (sub.gender && sub.gender !== 'All' && sub.gender !== genderFilter) return false;
    const text = `${sub.title} ${item.name}`.toLowerCase();
    if (genderFilter === 'Men' && text.includes('women')) return false;
    if (
      genderFilter === 'Women' &&
      (text.includes('men ') ||
        text.includes("men's") ||
        text.includes('beard') ||
        text.includes('mustache') ||
        text.includes('boys'))
    ) {
      return false;
    }
    return true;
  };

  const availableCategories = useMemo(() => {
    return salonServices.filter((cat) =>
      cat.subgroups.some((sub) => sub.items.some((item) => matchesGender(sub, item)))
    );
  }, [genderFilter]);

  useEffect(() => {
    if (
      availableCategories.length > 0 &&
      !availableCategories.some((c) => c.category === activeCategory)
    ) {
      setActiveCategory(availableCategories[0].category);
    }
  }, [genderFilter, availableCategories, activeCategory]);

  const displayedSubgroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      const cat = salonServices.find((c) => c.category === activeCategory);
      if (!cat) return [];
      return cat.subgroups
        .map((sub) => ({
          ...sub,
          items: sub.items.filter((item) => matchesGender(sub, item)),
        }))
        .filter((sub) => sub.items.length > 0);
    }

    return salonServices.flatMap((cat) =>
      cat.subgroups
        .map((sub) => ({
          title: `${cat.category} • ${sub.title}`,
          items: sub.items.filter(
            (item) =>
              matchesGender(sub, item) &&
              (item.name.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q) ||
                sub.title.toLowerCase().includes(q))
          ),
        }))
        .filter((sub) => sub.items.length > 0)
    );
  }, [activeCategory, searchQuery, genderFilter]);

  return (
    <section id="services" className="py-20 bg-[#121212] border-t border-[#D4AF37]/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Official Salon Menu
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-2">
              Salon Services &amp; Price List
            </h2>
            <p className="text-sm text-[#FAF3E0]/65 mt-2">
              Select one or more services below to build your custom appointment. (Government taxes are applicable)
            </p>
          </div>

          {/* Live Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#D4AF37] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search HydraFacial, Waxing, D-Tan..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF3E0] placeholder:text-[#FAF3E0]/40 transition-colors"
            />
          </div>
        </div>

        {/* Category Tabs */}
        {!searchQuery && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-10 border-b border-[#2A2A2A]">
            {availableCategories.map((cat) => {
              const isActive = cat.category === activeCategory;
              return (
                <button
                  key={cat.category}
                  onClick={() => setActiveCategory(cat.category)}
                  className={`relative whitespace-nowrap px-4 py-2.5 text-sm font-medium rounded-t-lg transition-colors ${
                    isActive
                      ? 'text-[#F3E5AB]'
                      : 'text-[#FAF3E0]/60 hover:text-[#FAF3E0]'
                  }`}
                >
                  {cat.category}
                  {isActive && (
                    <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Subgroups & Service Cards */}
        {displayedSubgroups.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-[#181818] border border-[#2A2A2A]">
            <p className="text-[#FAF3E0]/70">
              No services matched &ldquo;{searchQuery}&rdquo;. Try another keyword.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {displayedSubgroups.map((sub) => (
              <div key={sub.title}>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F3E5AB] mb-5 flex items-center gap-3">
                  <span className="w-6 h-px bg-[#D4AF37]" />
                  {sub.title}
                </h3>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {sub.items.map((item, idx) => {
                    const isSelected = selectedBag.includes(item.name);
                    return (
                      <ScrollCard key={`${sub.title}-${item.name}`} index={idx}>
                        <div
                          className={`h-full flex flex-col justify-between rounded-2xl p-6 border transition-colors duration-300 ${
                            isSelected
                              ? 'bg-[#1A160B] border-[#D4AF37]'
                              : 'bg-[#1A1A1A] border-[#2A2A2A] hover:border-[#D4AF37]/45'
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3 mb-2.5">
                              <h4 className="font-serif text-lg font-semibold text-[#FAF3E0] leading-snug">
                                {item.name}
                              </h4>
                              {item.tag && (
                                <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#D4AF37]/15 text-[#F3E5AB] border border-[#D4AF37]/30">
                                  <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                                  {item.tag}
                                </span>
                              )}
                            </div>

                            <p className="text-sm text-[#FAF3E0]/70 leading-relaxed mb-5">
                              {item.description}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-[#2A2A2A] flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <span className="text-[10px] uppercase tracking-wider text-[#FAF3E0]/50 block">
                                Price
                              </span>
                              <span className="text-base sm:text-lg font-bold text-[#F3E5AB]">
                                {item.price}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                onClick={() => toggleBag(item.name)}
                                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                                  isSelected
                                    ? 'bg-[#D4AF37] text-[#0A0A0A] border-[#D4AF37]'
                                    : 'bg-[#121212] text-[#F3E5AB] border-[#D4AF37]/40 hover:bg-[#D4AF37]/15'
                                }`}
                              >
                                {isSelected ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" />
                                    Added
                                  </>
                                ) : (
                                  '+ Add'
                                )}
                              </button>

                              <button
                                onClick={() => onBookMultiple([item.name])}
                                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] text-xs font-semibold hover:shadow-[0_0_16px_rgba(212,175,55,0.4)] transition-all"
                              >
                                <Calendar className="w-3.5 h-3.5" />
                                Book
                              </button>
                            </div>
                          </div>
                        </div>
                      </ScrollCard>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Multi-Service Booking Bar */}
      {selectedBag.length > 0 && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[92vw] max-w-xl rounded-full bg-[#121212]/95 backdrop-blur-md border border-[#D4AF37] px-5 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.85)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <div className="truncate">
              <p className="text-xs font-semibold text-[#F3E5AB]">
                {selectedBag.length} Service{selectedBag.length > 1 ? 's' : ''} Selected
              </p>
              <p className="text-[11px] text-[#FAF3E0]/70 truncate">
                {selectedBag.join(', ')}
              </p>
            </div>
          </div>

          <button
            onClick={() => onBookMultiple(selectedBag)}
            className="shrink-0 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C07B] text-[#0A0A0A] font-semibold text-xs sm:text-sm"
          >
            Book Selected
          </button>
        </div>
      )}
    </section>
  );
}
