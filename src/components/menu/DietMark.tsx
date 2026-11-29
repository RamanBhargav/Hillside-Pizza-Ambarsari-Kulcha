import React from 'react';
import { Diet } from '../../types/menu';

export interface DietMarkProps {
  diet: Diet;
  showLabel?: boolean;
  className?: string;
}

export const DietMark: React.FC<DietMarkProps> = ({
  diet,
  showLabel = true,
  className = '',
}) => {
  const isVeg = diet === 'veg';
  const label = isVeg ? 'Vegetarian' : 'Non-Vegetarian';
  const shortLabel = isVeg ? 'VEG' : 'NON-VEG';

  return (
    <div
      className={`inline-flex items-center gap-1.5 ${className}`}
      role="status"
      aria-label={label}
      title={label}
    >
      <span
        className={`w-3.5 h-3.5 border rounded-[3px] flex items-center justify-center p-0.5 flex-shrink-0 ${
          isVeg ? 'border-leaf/90' : 'border-tomato/90'
        }`}
        aria-hidden="true"
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isVeg ? 'bg-leaf' : 'bg-tomato'
          }`}
        />
      </span>
      {showLabel && (
        <span
          className={`text-[10px] tracking-wider uppercase font-bold font-sans ${
            isVeg ? 'text-leaf' : 'text-tomato'
          }`}
        >
          {shortLabel}
        </span>
      )}
    </div>
  );
};
