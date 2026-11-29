import React from 'react';
import { Link } from 'react-router-dom';
import menuData from '../../data/menu.json';
import { MenuCategory } from '../../types/menu';
import { Reveal, RevealGroup, RevealItem } from '../../lib/motion';
import { CATEGORY_HERO_IMAGES } from '../../data/dishImages';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export const CategoryIndex: React.FC = () => {
  const categories = menuData as MenuCategory[];

  const formatNumber = (num: number) => (num < 10 ? `0${num}` : `${num}`);

  return (
    <section aria-labelledby="category-index-heading" className="py-16 sm:py-24 bg-cream border-b border-sand/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato mb-2">
            <Sparkles className="w-3.5 h-3.5 text-orange" />
            <span>Culinary Directory</span>
          </div>
          <h2 id="category-index-heading" className="font-serif font-bold text-3xl sm:text-4xl text-charcoal">
            The Twelve Kitchens
          </h2>
          <p className="font-sans text-sm sm:text-base text-charcoal/70 mt-2">
            From clay-oven kulchas and stone-baked pizzas to sizzled momos and South Indian tiffin.
          </p>
        </Reveal>

        {/* Visual Directory Grid with Category Thumbnails */}
        <RevealGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {categories.map((cat) => {
            const count = cat.subsections.flatMap((s) => s.items).length;
            const heroImg = CATEGORY_HERO_IMAGES[cat.slug];

            return (
              <RevealItem key={cat.slug}>
                <Link
                  to={`/menu#${cat.slug}`}
                  className="group relative bg-paper rounded-2xl p-4 sm:p-5 border border-sand/80 shadow-warm-sm hover:border-sand hover:bg-paper/95 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 flex items-center justify-between overflow-hidden"
                >
                  <div className="flex items-center gap-3.5 min-w-0 pr-2">
                    {/* Thumbnail Food Photography */}
                    {heroImg && (
                      <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border border-sand bg-sand/30">
                        <img
                          src={heroImg.url}
                          alt={cat.name}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    )}

                    <div className="min-w-0">
                      <span className="text-[11px] font-sans font-bold text-orange uppercase tracking-wider block">
                        Kitchen {formatNumber(cat.number)}
                      </span>
                      <h3 className="font-serif font-bold text-sm sm:text-base text-charcoal group-hover:text-tomato transition-colors leading-snug truncate">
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
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
};
