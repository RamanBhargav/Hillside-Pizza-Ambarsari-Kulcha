import React from 'react';
import { MenuCategory } from '../../types/menu';
import { MenuItemCard } from './MenuItemCard';
import { getCategoryHeroImage } from '../../data/dishImages';
import { Info } from 'lucide-react';

export interface CategorySectionProps {
  category: MenuCategory;
  filteredItemsMap?: Map<string, boolean>;
  searchQuery?: string;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  category,
  filteredItemsMap,
  searchQuery,
}) => {
  const formatNumber = (num: number) => (num < 10 ? `0${num}` : `${num}`);

  // Calculate total visible items
  const allCategoryItems = category.subsections.flatMap((s) => s.items);
  const visibleItems = filteredItemsMap
    ? allCategoryItems.filter((item) => filteredItemsMap.get(item.id) !== false)
    : allCategoryItems;

  if (visibleItems.length === 0) {
    return null;
  }

  const heroImg = getCategoryHeroImage(category.slug);

  return (
    <section
      id={category.slug}
      aria-labelledby={`heading-${category.slug}`}
      className="pt-8 pb-14 border-b border-sand/60 last:border-b-0"
    >
      {/* Category Visual Header Card */}
      <div className="relative rounded-2xl overflow-hidden mb-8 border border-sand/80 shadow-warm-sm bg-charcoal text-paper">
        {/* Background Image with Dark Vignette Gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg.url}
            alt={heroImg.alt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-charcoal/70" />
        </div>

        {/* Header Content */}
        <div className="relative z-10 p-6 sm:p-8">
          <div className="flex items-center gap-3 text-orange font-sans font-bold text-xs sm:text-sm tracking-widest uppercase mb-2">
            <span>Category {formatNumber(category.number)}</span>
            <span className="w-8 h-px bg-orange/40" />
            <span className="text-paper/80 font-medium">
              {visibleItems.length} {visibleItems.length === 1 ? 'Dish' : 'Dishes'}
            </span>
          </div>

          <h2
            id={`heading-${category.slug}`}
            className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-paper tracking-tight mb-2.5"
          >
            {category.name}
          </h2>

          {category.intro && (
            <p className="font-sans text-paper/80 text-sm sm:text-base max-w-2xl leading-relaxed">
              {category.intro}
            </p>
          )}

          {/* Size Note Pill (e.g. Pizza Sizes) */}
          {category.sizeNote && (
            <div className="mt-4 text-xs sm:text-sm font-sans font-medium text-orange bg-paper/10 border border-orange/30 px-3.5 py-1.5 rounded-full inline-block backdrop-blur-sm">
              {category.sizeNote}
            </div>
          )}
        </div>
      </div>

      {/* Notice Banner (e.g. Dhaba Combo Offer) */}
      {category.notice && (
        <div className="mb-8 p-4 rounded-xl bg-orange/10 border border-orange/30 flex items-start gap-3 text-charcoal">
          <Info className="w-5 h-5 text-orange flex-shrink-0 mt-0.5" />
          <div className="font-sans text-xs sm:text-sm font-medium leading-relaxed">
            <strong className="font-bold text-tomato block sm:inline mr-1">Special Notice:</strong>
            {category.notice}
          </div>
        </div>
      )}

      {/* Subsections & Item Cards */}
      <div className="space-y-10">
        {category.subsections.map((subsection) => {
          const subVisibleItems = filteredItemsMap
            ? subsection.items.filter((item) => filteredItemsMap.get(item.id) !== false)
            : subsection.items;

          if (subVisibleItems.length === 0) return null;

          const hasMultipleSubsections = category.subsections.length > 1;

          return (
            <div key={subsection.id} className="space-y-4">
              {hasMultipleSubsections && (
                <div className="pt-2 pb-1 border-b border-sand/40 flex items-baseline justify-between">
                  <h3 className="font-serif font-bold text-xl text-charcoal flex items-center gap-2">
                    <span>{subsection.title}</span>
                    <span className="text-xs font-sans font-normal text-charcoal/50">
                      ({subVisibleItems.length})
                    </span>
                  </h3>
                  {subsection.intro && (
                    <p className="text-xs sm:text-sm font-sans text-charcoal/60">
                      {subsection.intro}
                    </p>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {subVisibleItems.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    highlightQuery={searchQuery}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
