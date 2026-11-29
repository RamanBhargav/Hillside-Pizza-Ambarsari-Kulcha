import React, { useState, useEffect, useMemo } from 'react';
import menuData from '../data/menu.json';
import { MenuCategory } from '../types/menu';
import { MenuSidebar } from '../components/menu/MenuSidebar';
import { CategoryChips } from '../components/menu/CategoryChips';
import { CategorySection } from '../components/menu/CategorySection';
import { MenuSearch } from '../components/menu/MenuSearch';
import { DietFilter, DietFilterType } from '../components/menu/DietFilter';
import { matchesQuery } from '../lib/search';
import { RotateCcw } from 'lucide-react';
import { WhatsAppIcon, SolidPhoneIcon } from '../components/common/Icons';
import { SITE } from '../data/site';
import { getWhatsAppLink } from '../lib/whatsapp';
import { Reveal } from '../lib/motion';

export const MenuPage: React.FC = () => {
  const categories = menuData as MenuCategory[];
  const [activeSlug, setActiveSlug] = useState<string>(categories[0]?.slug || '');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dietFilter, setDietFilter] = useState<DietFilterType>('all');

  // Total items in menu
  const totalItems = useMemo(
    () => categories.reduce((sum, cat) => sum + cat.subsections.flatMap((s) => s.items).length, 0),
    [categories]
  );

  // Compute map of item visibility based on search and diet filter
  const { filteredItemsMap, categoryCounts, totalMatches } = useMemo(() => {
    const itemMap = new Map<string, boolean>();
    const catCounts = new Map<string, number>();
    let matchesCount = 0;

    for (const cat of categories) {
      let catMatchCount = 0;
      for (const sub of cat.subsections) {
        for (const item of sub.items) {
          // Check diet
          const matchesDiet =
            dietFilter === 'all' ||
            (dietFilter === 'veg' && item.diet === 'veg') ||
            (dietFilter === 'non-veg' && item.diet === 'non-veg');

          // Check search query against name, description, and serving note
          const matchesSearch = matchesQuery(searchQuery, item.name, item.description, item.servingNote || '');

          const isVisible = matchesDiet && matchesSearch;
          itemMap.set(item.id, isVisible);

          if (isVisible) {
            catMatchCount++;
            matchesCount++;
          }
        }
      }
      catCounts.set(cat.slug, catMatchCount);
    }

    return { filteredItemsMap: itemMap, categoryCounts: catCounts, totalMatches: matchesCount };
  }, [categories, searchQuery, dietFilter]);

  // Deep linking and URL hash handling
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const el = document.getElementById(hash);
      if (el) {
        setActiveSlug(hash);
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  // IntersectionObserver for scrollspy
  useEffect(() => {
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          setActiveSlug(id);
          window.history.replaceState(null, '', `#${id}`);
        }
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0,
    });

    categories.forEach((cat) => {
      const el = document.getElementById(cat.slug);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [categories]);

  const handleSelectCategory = (slug: string) => {
    setActiveSlug(slug);
    window.history.replaceState(null, '', `#${slug}`);
    const el = document.getElementById(slug);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setDietFilter('all');
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Page Header */}
      <header className="pt-10 pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-sand/60">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paper border border-sand/80 text-xs font-sans font-semibold text-tomato uppercase tracking-wider mb-3">
              <span>All 12 Categories · 120 Fresh Dishes</span>
            </div>
            <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-charcoal tracking-tight">
              Our Complete Menu
            </h1>
            <p className="font-sans text-sm sm:text-base text-charcoal/70 mt-2 max-w-2xl">
              Authentic clay-oven Amritsari stuffed kulchas, handcrafted stone-baked pizzas, sizzled tandoori specials, and Punjabi dhaba comfort classics.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 flex-shrink-0">
            <a
              href={SITE.contact.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tomato text-paper font-sans font-semibold text-xs sm:text-sm hover:bg-tomato/90 shadow-warm transition-transform active:scale-95"
            >
              <SolidPhoneIcon className="w-4 h-4 text-white" />
              <span>Call to Order: {SITE.contact.phone}</span>
            </a>
            <div className="flex items-center gap-2">
              <span className="font-sans text-xs font-semibold px-2.5 py-0.5 rounded-md bg-paper border border-sand text-charcoal/70">
                CAD
              </span>
              <span className="font-sans text-xs text-charcoal/60">
                Kitchen Hours: Mon–Fri 10am–10pm
              </span>
            </div>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-8 pt-6 border-t border-sand/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <MenuSearch
            query={searchQuery}
            onChange={setSearchQuery}
            resultCount={totalMatches}
            totalCount={totalItems}
          />
          <DietFilter
            currentFilter={dietFilter}
            onChange={setDietFilter}
          />
        </div>
      </header>

      {/* Mobile Sticky Category Chips */}
      <CategoryChips
        categories={categories}
        activeSlug={activeSlug}
        onSelectCategory={handleSelectCategory}
        filteredCounts={categoryCounts}
      />

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Desktop Sticky Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <MenuSidebar
              categories={categories}
              activeSlug={activeSlug}
              onSelectCategory={handleSelectCategory}
              filteredCounts={categoryCounts}
            />
          </aside>

          {/* Main Menu Content Area */}
          <main className="lg:col-span-9 space-y-2">
            {totalMatches === 0 ? (
              <div className="bg-paper rounded-card p-12 text-center border border-sand my-8">
                <h3 className="font-serif font-bold text-xl text-charcoal mb-2">No matching items found</h3>
                <p className="font-sans text-sm text-charcoal/70 mb-6 max-w-md mx-auto">
                  We could not find any dishes matching "{searchQuery}". Try searching for another ingredient or reset your filters.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal text-paper text-sm font-sans font-semibold hover:bg-tomato transition-colors shadow-warm-sm"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Filters</span>
                </button>
              </div>
            ) : (
              categories.map((category) => (
                <CategorySection
                  key={category.slug}
                  category={category}
                  filteredItemsMap={filteredItemsMap}
                  searchQuery={searchQuery}
                />
              ))
            )}

            {/* Questions Strip */}
            <Reveal className="mt-16 p-8 rounded-card-lg bg-paper border border-sand/80 shadow-warm-sm hover:shadow-card-hover transition-shadow flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
              <div>
                <h3 className="font-serif font-bold text-xl text-charcoal mb-1">
                  Questions about our menu or preparation?
                </h3>
                <p className="font-sans text-sm text-charcoal/70">
                  Call our kitchen directly or message us on WhatsApp. We are happy to help with dietary preferences, custom spice levels, or platter orders.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 flex-shrink-0 w-full sm:w-auto">
                <a
                  href={SITE.contact.phoneHref}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-charcoal text-paper font-sans font-semibold text-sm hover:bg-tomato hover:-translate-y-0.5 shadow-warm transition-all active:scale-95"
                >
                  <SolidPhoneIcon className="w-4 h-4 text-tomato" />
                  <span>Call {SITE.contact.phone}</span>
                </a>

                <a
                  href={getWhatsAppLink('Hello Hillside Pizza & Ambarsari Kulcha! I have a question about your menu.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white font-sans font-semibold text-sm hover:bg-[#20ba5a] hover:-translate-y-0.5 shadow-[0_4px_16px_rgba(37,211,102,0.35)] transition-all active:scale-95 group"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </Reveal>
          </main>
        </div>
      </div>
    </div>
  );
};
