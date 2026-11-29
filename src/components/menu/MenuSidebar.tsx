import React from 'react';
import { MenuCategory } from '../../types/menu';

export interface MenuSidebarProps {
  categories: MenuCategory[];
  activeSlug: string;
  onSelectCategory: (slug: string) => void;
  filteredCounts?: Map<string, number>;
}

export const MenuSidebar: React.FC<MenuSidebarProps> = ({
  categories,
  activeSlug,
  onSelectCategory,
  filteredCounts,
}) => {
  return (
    <nav
      aria-label="Menu categories navigation"
      className="sticky top-28 max-h-[calc(100vh-140px)] overflow-y-auto pr-3 no-scrollbar"
    >
      <div className="font-sans font-bold text-xs uppercase tracking-wider text-charcoal/50 px-3 mb-3">
        Categories
      </div>
      <ul className="space-y-1">
        {categories.map((cat) => {
          const count = filteredCounts ? filteredCounts.get(cat.slug) ?? 0 : cat.subsections.flatMap(s => s.items).length;
          const isActive = activeSlug === cat.slug;
          const isDisabled = count === 0;

          if (isDisabled) return null;

          return (
            <li key={cat.slug}>
              <button
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-medium transition-all duration-200 flex items-center justify-between group ${
                  isActive
                    ? 'bg-charcoal text-paper font-semibold shadow-sm'
                    : 'text-charcoal/80 hover:bg-paper hover:text-charcoal'
                }`}
              >
                <span className="truncate pr-2">{cat.name}</span>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full transition-colors ${
                    isActive
                      ? 'bg-paper/20 text-paper'
                      : 'bg-sand/40 text-charcoal/60 group-hover:bg-sand/70'
                  }`}
                >
                  {count}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
