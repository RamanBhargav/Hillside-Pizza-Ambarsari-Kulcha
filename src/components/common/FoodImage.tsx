import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

export interface FoodImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectRatioClass?: string;
  diet?: 'veg' | 'non-veg';
  categorySlug?: string;
}

export const FoodImage: React.FC<FoodImageProps> = ({
  src,
  alt,
  className = '',
  aspectRatioClass = 'aspect-[16/10]',
  diet,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // If no source or error occurred, render warm styled culinary fallback
  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-sand/50 via-sand/30 to-cream flex items-center justify-center border-b border-sand/40 ${aspectRatioClass} ${className}`}
        aria-hidden="true"
      >
        <div className="flex flex-col items-center justify-center gap-1.5 text-charcoal/40">
          <Utensils className="w-8 h-8 text-orange/60" />
          <span className="text-[11px] font-sans font-medium uppercase tracking-wider text-charcoal/50">
            Freshly Prepared
          </span>
        </div>
        {diet && (
          <span
            className={`absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full ${
              diet === 'veg' ? 'bg-leaf ring-2 ring-paper' : 'bg-tomato ring-2 ring-paper'
            }`}
          />
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-sand/30 ${aspectRatioClass} ${className}`}>
      {/* Skeleton loader placeholder while loading */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-sand/40 animate-pulse flex items-center justify-center">
          <Utensils className="w-6 h-6 text-charcoal/20" />
        </div>
      )}

      {/* Main image with object-cover and smooth transition */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
