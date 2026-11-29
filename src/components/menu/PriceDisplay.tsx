import React from 'react';
import { PriceVariant } from '../../types/menu';
import { formatPrice } from '../../lib/format';

export interface PriceDisplayProps {
  price?: number;
  variants?: PriceVariant[];
  variantKind?: 'diet' | 'portion' | 'size';
  className?: string;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  variants,
  variantKind,
  className = '',
}) => {
  // Single fixed price
  if (price !== undefined && (!variants || variants.length === 0)) {
    return (
      <span className={`font-serif font-bold text-lg sm:text-xl text-charcoal tracking-tight ${className}`}>
        {formatPrice(price)}
      </span>
    );
  }

  // Size variants (Pizzas, Garlic Fingers)
  if (variantKind === 'size' && variants && variants.length > 0) {
    return (
      <div className={`flex items-center gap-1.5 flex-wrap ${className}`} aria-label="Available Sizes and Prices">
        {variants.map((v) => (
          <div
            key={v.label}
            className="flex items-center bg-cream/70 border border-sand/80 px-2 py-1 rounded-md text-xs font-sans"
          >
            <span className="font-semibold text-charcoal/70 mr-1">{v.label}</span>
            <span className="font-bold text-charcoal">{formatPrice(v.price)}</span>
          </div>
        ))}
      </div>
    );
  }

  // Portion or Diet variants (e.g. Half/Whole, Veg/Non-Veg)
  if (variants && variants.length > 0) {
    return (
      <div className={`inline-flex items-center gap-2 flex-wrap text-sm sm:text-base ${className}`}>
        {variants.map((v, idx) => (
          <React.Fragment key={v.label}>
            <span className="font-sans text-xs sm:text-sm font-medium text-charcoal/80">
              <span className="text-charcoal/60 mr-1">{v.label}</span>
              <strong className="font-serif font-bold text-base sm:text-lg text-charcoal">{formatPrice(v.price)}</strong>
            </span>
            {idx < variants.length - 1 && <span className="text-sand text-xs select-none">·</span>}
          </React.Fragment>
        ))}
      </div>
    );
  }

  return null;
};
