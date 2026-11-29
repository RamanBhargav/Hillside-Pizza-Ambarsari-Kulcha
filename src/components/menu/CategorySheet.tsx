import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuCategory } from '../../types/menu';
import { ease } from '../../lib/motion';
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

  const formatNumber = (num: number) => (num < 10 ? `0${num}` : `${num}`);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="All menu categories"
          className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease }}
            className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Sheet Content */}
          <motion.div
            ref={sheetRef}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.3, ease }}
            className="relative bg-paper rounded-t-card-lg max-h-[80vh] flex flex-col shadow-warm-lg z-10 border-t border-sand"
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

            {/* Category list */}
            <div className="overflow-y-auto p-4 space-y-1.5 flex-1">
              {categories.map((cat) => {
                const count = filteredCounts
                  ? filteredCounts.get(cat.slug) ?? 0
                  : cat.subsections.flatMap((s) => s.items).length;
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
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-colors ${
                      isActive
                        ? 'bg-cream text-tomato font-bold'
                        : 'hover:bg-cream/50 text-charcoal'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs opacity-50">{formatNumber(cat.number)}</span>
                      <span className="font-serif text-base">{cat.name}</span>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-paper border border-sand/70 text-charcoal/70">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
