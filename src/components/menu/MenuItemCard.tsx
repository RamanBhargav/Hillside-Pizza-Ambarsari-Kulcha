import React from 'react';
import { MenuItem } from '../../types/menu';
import { DietMark } from './DietMark';
import { PriceDisplay } from './PriceDisplay';
import { FoodImage } from '../common/FoodImage';
import { Phone } from 'lucide-react';
import { SITE } from '../../data/site';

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
      className="group relative bg-paper rounded-2xl border border-sand/70 shadow-card hover:shadow-card-hover hover:border-sand hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full overflow-hidden"
    >
      <div>
        {/* Card Header: Food Photography with Floating Badges */}
        <div className="relative overflow-hidden">
          <FoodImage
            src={item.image}
            alt={item.name}
            diet={item.diet}
            aspectRatioClass="aspect-[16/10]"
          />

          {/* Floating Diet Badge */}
          <div className="absolute top-3 left-3 z-10 bg-paper/95 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-warm-sm border border-sand/60 flex items-center gap-1.5">
            <DietMark diet={item.diet} />
          </div>

          {/* Floating Serving Note */}
          {item.servingNote && (
            <div className="absolute top-3 right-3 z-10 bg-charcoal/85 backdrop-blur-sm text-paper text-[11px] font-sans font-medium px-2.5 py-0.5 rounded-full shadow-warm-sm">
              {item.servingNote}
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6">
          {/* Item Title */}
          <h3 className="font-serif font-bold text-lg sm:text-xl text-charcoal group-hover:text-tomato transition-colors duration-200 mb-2">
            {highlightText(item.name, highlightQuery)}
          </h3>

          {/* Item Description */}
          <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-charcoal/75 mb-4 text-pretty">
            {highlightText(item.description, highlightQuery)}
          </p>
        </div>
      </div>

      {/* Pricing & Order Action Footer */}
      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-sand/40 flex items-center justify-between flex-wrap gap-2 mt-auto bg-paper/50">
        <PriceDisplay
          price={item.price}
          variants={item.variants}
          variantKind={item.variantKind}
        />

        <a
          href={SITE.contact.phoneHref}
          className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-charcoal/80 hover:text-tomato bg-cream hover:bg-orange/15 px-3 py-1.5 rounded-full border border-sand/70 transition-all duration-200 active:scale-95 shadow-xs"
          title={`Call ${SITE.contact.phone} to order ${item.name}`}
          aria-label={`Call to order ${item.name}`}
        >
          <Phone className="w-3.5 h-3.5 text-tomato" />
          <span>Call to Order</span>
        </a>
      </div>
    </article>
  );
};
