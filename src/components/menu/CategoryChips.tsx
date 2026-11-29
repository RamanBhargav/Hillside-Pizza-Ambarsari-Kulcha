import React, { useEffect, useRef, useState } from 'react';
import { MenuCategory } from '../../types/menu';
import { Grid } from 'lucide-react';
import { CategorySheet } from './CategorySheet';

export interface CategoryChipsProps {
  categories: MenuCategory[];
  activeSlug: string;
  onSelectCategory: (slug: string) => void;
  filteredCounts?: Map<string, number>;
}

export const CategoryChips: React.FC<CategoryChipsProps> = ({
  categories,
  activeSlug,
  onSelectCategory,
  filteredCounts,
}) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const activeBtnRef = useRef<HTMLButtonElement>(null);

  // Auto-scroll active chip into view
  useEffect(() => {
    if (activeBtnRef.current && containerRef.current) {
      const container = containerRef.current;
      const button = activeBtnRef.current;
      const containerRect = container.getBoundingClientRect();
      const buttonRect = button.getBoundingClientRect();

      if (buttonRect.left < containerRect.left || buttonRect.right > containerRect.right) {
        button.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [activeSlug]);

  return (
    <>
      <div className="sticky top-16 z-30 bg-cream/95 backdrop-blur-md border-b border-sand/70 py-2.5 px-4 lg:hidden">
        <div className="flex items-center gap-2">
          {/* Bottom Sheet Trigger */}
          <button
            type="button"
            onClick={() => setIsSheetOpen(true)}
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-full bg-paper border border-sand text-xs font-semibold font-sans text-charcoal shadow-warm-sm active:scale-95 transition-transform"
            aria-label="Open all categories list"
          >
            <Grid className="w-3.5 h-3.5 text-tomato" />
            <span>Categories</span>
          </button>

          {/* Horizontally scrollable chips */}
          <div
            ref={containerRef}
            className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5"
            role="tablist"
            aria-label="Menu categories"
          >
            {categories.map((cat) => {
              const count = filteredCounts ? filteredCounts.get(cat.slug) ?? 0 : cat.subsections.flatMap(s => s.items).length;
              const isActive = activeSlug === cat.slug;
              if (count === 0) return null;

              return (
                <button
                  key={cat.slug}
                  ref={isActive ? activeBtnRef : null}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(cat.slug)}
                  className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-sans font-medium transition-all ${
                    isActive
                      ? 'bg-charcoal text-paper font-semibold shadow-sm'
                      : 'bg-paper/80 border border-sand/70 text-charcoal/80 hover:bg-paper'
                  }`}
                >
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <CategorySheet
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        categories={categories}
        activeSlug={activeSlug}
        onSelectCategory={onSelectCategory}
        filteredCounts={filteredCounts}
      />
    </>
  );
};
