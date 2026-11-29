import React from 'react';
import { Link } from 'react-router-dom';
import menuData from '../../data/menu.json';
import { MenuCategory } from '../../types/menu';
import { ArrowUpRight } from 'lucide-react';

export const CategoryIndex: React.FC = () => {
  const categories = menuData as MenuCategory[];

  const formatNumber = (num: number) => (num < 10 ? `0${num}` : `${num}`);

  return (
    <section aria-labelledby="category-index-heading" className="py-16 sm:py-24 bg-cream border-b border-sand/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato mb-2">
            <span className="w-6 h-px bg-tomato" />
            <span>Culinary Directory</span>
          </div>
          <h2 id="category-index-heading" className="font-serif font-bold text-3xl sm:text-4xl text-charcoal">
            The Twelve Kitchens
          </h2>
          <p className="font-sans text-sm sm:text-base text-charcoal/70 mt-2">
            From clay-oven kulchas and stone-baked pizzas to sizzled momos and South Indian tiffin.
          </p>
        </div>

        {/* Bold Typographic Index Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {categories.map((cat) => {
            const count = cat.subsections.flatMap((s) => s.items).length;

            return (
              <Link
                key={cat.slug}
                to={`/menu#${cat.slug}`}
                className="group relative bg-paper rounded-2xl p-5 border border-sand/80 shadow-warm-sm hover:border-sand hover:bg-paper/90 hover:shadow-warm transition-all duration-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="font-serif font-bold text-2xl sm:text-3xl text-charcoal/35 group-hover:text-tomato transition-colors select-none"
                  >
                    {formatNumber(cat.number)}
                  </span>
                  <div>
                    <h3 className="font-serif font-bold text-base text-charcoal group-hover:text-tomato transition-colors leading-snug">
                      {cat.name}
                    </h3>
                    <span className="text-xs font-sans text-charcoal/60">
                      {count} {count === 1 ? 'Dish' : 'Dishes'}
                    </span>
                  </div>
                </div>

                <div className="w-8 h-8 rounded-full bg-cream border border-sand/60 flex items-center justify-center text-charcoal/60 group-hover:text-paper group-hover:bg-tomato group-hover:border-tomato transition-all flex-shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
