import React from 'react';
import { Diet } from '../../types/menu';

export type DietFilterType = 'all' | Diet;

export interface DietFilterProps {
  currentFilter: DietFilterType;
  onChange: (filter: DietFilterType) => void;
}

export const DietFilter: React.FC<DietFilterProps> = ({ currentFilter, onChange }) => {
  const options: { id: DietFilterType; label: string; dot?: 'veg' | 'non-veg' }[] = [
    { id: 'all', label: 'All Dishes' },
    { id: 'veg', label: 'Vegetarian', dot: 'veg' },
    { id: 'non-veg', label: 'Non-Vegetarian', dot: 'non-veg' },
  ];

  return (
    <div
      role="group"
      aria-label="Filter menu by dietary preference"
      className="inline-flex items-center gap-1.5 p-1 bg-paper/80 border border-sand rounded-full shadow-warm-sm"
    >
      {options.map((opt) => {
        const isSelected = currentFilter === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={isSelected}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-sans font-medium transition-all ${
              isSelected
                ? 'bg-charcoal text-paper font-semibold shadow-sm'
                : 'text-charcoal/70 hover:text-charcoal hover:bg-cream/60'
            }`}
          >
            {opt.dot && (
              <span
                className={`w-2 h-2 rounded-full ${
                  opt.dot === 'veg' ? 'bg-leaf' : 'bg-tomato'
                }`}
              />
            )}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};
