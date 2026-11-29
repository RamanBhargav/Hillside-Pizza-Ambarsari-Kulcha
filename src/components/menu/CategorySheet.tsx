import React, { useEffect, useRef } from 'react';
import { MenuCategory } from '../../types/menu';
import { X } from 'lucide-react';

export interface CategorySheetProps {
  isOpen: boolean;
  onClose: () => void;
  categories: MenuCategory[];
  activeSlug: string;
  onSelectCategory: (slug: string) => void;
  filteredCounts?: Map<string, number>;
}

export const CategorySheet: React.FC<CategorySheetProps> = ({
  isOpen,
  onClose,
  categories,
  activeSlug,
  onSelectCategory,
  filteredCounts,
}) => {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="All menu categories"
      className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sheet Content */}
      <div
        ref={sheetRef}
        className="relative bg-paper rounded-t-card-lg max-h-[80vh] flex flex-col shadow-warm-lg z-10 border-t border-sand animate-in slide-in-from-bottom duration-300"
      >
        {/* Grab Handle & Header */}
        <div className="p-4 border-b border-sand/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-4 bg-tomato rounded-full" />
            <h3 className="font-serif font-bold text-lg text-charcoal">Menu Categories</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-cream border border-sand/60 flex items-center justify-center text-charcoal/80 hover:text-charcoal"
            aria-label="Close categories sheet"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Categories List */}
        <div className="overflow-y-auto p-4 space-y-1.5 no-scrollbar pb-8">
          {categories.map((cat) => {
            const count = filteredCounts ? filteredCounts.get(cat.slug) ?? 0 : cat.subsections.flatMap(s => s.items).length;
            const isActive = activeSlug === cat.slug;
            if (count === 0) return null;

            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  onSelectCategory(cat.slug);
                  onClose();
                }}
                className={`w-full text-left px-4 py-3 rounded-xl font-sans text-sm font-medium flex items-center justify-between transition-colors ${
                  isActive
                    ? 'bg-charcoal text-paper font-semibold'
                    : 'text-charcoal/80 bg-cream/50 hover:bg-cream'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  isActive ? 'bg-paper/20 text-paper' : 'bg-sand/60 text-charcoal/70'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
