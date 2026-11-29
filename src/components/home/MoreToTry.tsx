import React from 'react';
import { Link } from 'react-router-dom';
import { DietMark } from '../menu/DietMark';
import { Reveal, MotionCard } from '../../lib/motion';
import { getDishImage } from '../../data/dishImages';
import { FoodImage } from '../common/FoodImage';
import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react';

interface MoreItem {
  id: string;
  name: string;
  categoryName: string;
  categorySlug: string;
  price: string;
  diet: 'veg' | 'non-veg';
  note?: string;
}

const MORE_ITEMS: MoreItem[] = [
  {
    id: 'golgappa',
    name: 'Golgappa',
    categoryName: 'Street Bites',
    categorySlug: 'street-bites-appetizers',
    price: '$8.99',
    diet: 'veg',
    note: '9 puris',
  },
  {
    id: 'malai-momos',
    name: 'Malai Momos',
    categoryName: 'Momo Bar',
    categorySlug: 'momo-bar',
    price: 'From $14.99',
    diet: 'veg',
  },
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    categoryName: 'Straight Outta Tandoor',
    categorySlug: 'straight-outta-tandoor',
    price: '$16.99',
    diet: 'veg',
  },
  {
    id: 'masala-dosa',
    name: 'Masala Dosa',
    categoryName: 'South Indian Tiffin',
    categorySlug: 'south-indian-tiffin',
    price: '$12.99',
    diet: 'veg',
  },
  {
    id: 'paneer-rumali-wrap',
    name: 'Paneer Rumali Wrap',
    categoryName: 'Street Burgers & Rolls',
    categorySlug: 'street-burgers-rumali-rolls',
    price: '$12.99',
    diet: 'veg',
  },
  {
    id: 'chilli-chicken',
    name: 'Chilli Chicken',
    categoryName: 'Desi Wok & Hakka',
    categorySlug: 'desi-wok-hakka',
    price: '$17.99',
    diet: 'non-veg',
  },
  {
    id: 'dal-makhni',
    name: 'Dal Makhni',
    categoryName: 'Punjabi Dhaba',
    categorySlug: 'punjabi-dhaba-curries-breads',
    price: '$14.99',
    diet: 'veg',
  },
  {
    id: 'ghee-mutton-biryani',
    name: 'Ghee Mutton Biryani',
    categoryName: 'Ambarsari Biryani',
    categorySlug: 'ambarsari-biryani',
    price: '$22.99',
    diet: 'non-veg',
    note: 'With Raita',
  },
];

export const MoreToTry: React.FC = () => {
  return (
    <section aria-labelledby="more-to-try-heading" className="py-16 sm:py-20 bg-paper border-b border-sand/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato mb-2">
              <Sparkles className="w-3.5 h-3.5 text-orange" />
              <span>Explore Across Categories</span>
            </div>
            <h2 id="more-to-try-heading" className="font-serif font-bold text-2xl sm:text-3xl text-charcoal">
              More Dishes to Try
            </h2>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-sans font-semibold text-charcoal hover:text-tomato transition-colors group"
          >
            <span>Explore all categories</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Reveal>

        {/* Horizontal scroll snap row with food photos */}
        <div className="flex gap-5 overflow-x-auto pb-4 pt-1 no-scrollbar scroll-smooth snap-x snap-mandatory">
          {MORE_ITEMS.map((item) => {
            const imgData = getDishImage(item.id, item.categorySlug);

            return (
              <div key={item.id} className="flex-shrink-0 w-64 sm:w-72 snap-start">
                <MotionCard className="bg-cream/70 border border-sand/80 rounded-2xl overflow-hidden shadow-warm-sm hover:shadow-card-hover flex flex-col justify-between hover:bg-cream transition-all group h-full">
                  <div>
                    {/* Food Photo with Floating Diet Pill */}
                    <div className="relative overflow-hidden aspect-[16/10]">
                      <FoodImage
                        src={imgData.url}
                        alt={item.name}
                        diet={item.diet}
                        aspectRatioClass="aspect-[16/10]"
                      />
                      <div className="absolute top-2.5 left-2.5 z-10 bg-paper/95 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-xs border border-sand/60 flex items-center gap-1.5">
                        <DietMark diet={item.diet} />
                      </div>
                      {item.note && (
                        <span className="absolute top-2.5 right-2.5 z-10 text-[10px] font-sans font-medium px-2 py-0.5 rounded-full bg-charcoal/85 backdrop-blur-sm text-paper shadow-xs">
                          {item.note}
                        </span>
                      )}
                    </div>

                    <div className="p-4 sm:p-5">
                      <div className="text-[11px] font-sans text-charcoal/50 uppercase tracking-wider mb-1">
                        {item.categoryName}
                      </div>
                      <h3 className="font-serif font-bold text-base sm:text-lg text-charcoal group-hover:text-tomato transition-colors mb-1">
                        {item.name}
                      </h3>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-sand/60 flex items-center justify-between mt-auto bg-cream/30">
                    <span className="font-serif font-bold text-base text-charcoal">
                      {item.price}
                    </span>
                    <Link
                      to={`/menu#${item.categorySlug}`}
                      className="text-xs font-sans font-semibold text-tomato hover:underline inline-flex items-center gap-1"
                    >
                      <span>View in Menu</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </MotionCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
