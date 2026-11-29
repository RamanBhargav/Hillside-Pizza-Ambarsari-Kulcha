import React from 'react';
import { MenuItem } from '../../types/menu';
import { DietMark } from './DietMark';
import { PriceDisplay } from './PriceDisplay';

export interface MenuItemCardProps {
  item: MenuItem;
  highlightQuery?: string;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, highlightQuery }) => {
  // If highlight query is passed, highlight matching text in title and description
  const highlightText = (text: string, query?: string) => {
    if (!query || query.trim() === '') return text;
    const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} className="bg-orange/20 text-charcoal rounded px-0.5">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <article
      id={`item-${item.id}`}
      className="group relative bg-paper rounded-card p-5 sm:p-6 border border-sand/70 transition-all duration-300 hover:border-sand hover:shadow-warm flex flex-col justify-between"
    >
      <div>
        {/* Top Header: Diet Mark & Serving Note */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <DietMark diet={item.diet} />
          {item.servingNote && (
            <span className="text-[11px] font-sans font-medium px-2 py-0.5 rounded-full bg-cream text-charcoal/70 border border-sand/60">
              {item.servingNote}
            </span>
          )}
        </div>

        {/* Item Title */}
        <h3 className="font-serif font-bold text-lg sm:text-xl text-charcoal group-hover:text-tomato transition-colors duration-200 mb-2">
          {highlightText(item.name, highlightQuery)}
        </h3>

        {/* Item Description */}
        <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-charcoal/75 mb-4 text-pretty">
          {highlightText(item.description, highlightQuery)}
        </p>
      </div>

      {/* Pricing Footer */}
      <div className="pt-3 border-t border-sand/40 flex items-center justify-between flex-wrap gap-2 mt-auto">
        <PriceDisplay
          price={item.price}
          variants={item.variants}
          variantKind={item.variantKind}
        />
      </div>
    </article>
  );
};
