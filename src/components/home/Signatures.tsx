import React from 'react';
import { Link } from 'react-router-dom';
import { DietMark } from '../menu/DietMark';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';
import { HOME_CONTENT } from '../../data/content';
import { Reveal, RevealGroup, RevealItem, MotionCard } from '../../lib/motion';
import { FoodImage } from '../common/FoodImage';

export interface SignatureItem {
  id: string;
  name: string;
  categorySlug: string;
  priceDisplay: string;
  diet: 'veg' | 'non-veg';
  description: string;
  image: string;
  craftBadge?: string;
}

const SIGNATURES: SignatureItem[] = [
  {
    id: 'aloo-kulcha',
    name: 'Aloo Kulcha',
    categorySlug: 'ambarsari-kulcha-house',
    priceDisplay: '$14.99',
    diet: 'veg',
    description:
      'Crisp, flaky tandoor-baked Amritsari flatbread stuffed with spiced mashed potatoes, onions, and fresh cilantro, served with chole and chutney.',
    image: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?auto=format&fit=crop&w=900&q=80',
    craftBadge: 'Authentic Clay Oven',
  },
  {
    id: 'paneer-kulcha',
    name: 'Paneer Kulcha',
    categorySlug: 'ambarsari-kulcha-house',
    priceDisplay: '$16.99',
    diet: 'veg',
    description:
      'Golden tandoori kulcha generously stuffed with spiced grated cottage cheese and herbs, served with hearty chole and tangy chutney.',
    image: 'https://images.unsplash.com/photo-1781332146569-9c5093bc2ca5?auto=format&fit=crop&w=800&q=80',
    craftBadge: 'Fresh Cottage Cheese',
  },
  {
    id: 'paneer-tikka-pizza',
    name: 'Paneer Tikka Pizza',
    categorySlug: 'pizza-joint-wings-pasta-fish',
    priceDisplay: 'From $17.99',
    diet: 'veg',
    description:
      'Rich butter sauce base topped with marinated paneer tikka, melted mozzarella, red onions, and aromatic roasted garlic on a stone-baked crust.',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    craftBadge: 'Stone-Baked Fusion',
  },
  {
    id: 'butter-chicken-pizza',
    name: 'Butter Chicken Pizza',
    categorySlug: 'pizza-joint-wings-pasta-fish',
    priceDisplay: 'From $17.99',
    diet: 'non-veg',
    description:
      'Velvety butter chicken sauce base topped with tender marinated chicken, melted mozzarella, crisp green peppers, and sweet onions.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    craftBadge: 'Chef Recommendation',
  },
  {
    id: 'mutton-keema-kulcha',
    name: 'Mutton Keema Kulcha',
    categorySlug: 'ambarsari-kulcha-house',
    priceDisplay: '$19.99',
    diet: 'non-veg',
    description:
      'Crisp, flaky tandoori kulcha stuffed with savory spiced minced mutton and fresh herbs, served with rich gravy and tangy chutney.',
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80',
    craftBadge: 'Clay Tandoor Roast',
  },
  {
    id: 'pepperoni-pizza',
    name: 'Pepperoni Pizza',
    categorySlug: 'pizza-joint-wings-pasta-fish',
    priceDisplay: 'From $13.99',
    diet: 'non-veg',
    description:
      'Zesty Italian marinara sauce generously layered with melted mozzarella cheese and crispy, savory sliced pepperoni.',
    image: 'https://images.unsplash.com/photo-1618213837799-25d5552820d3?auto=format&fit=crop&w=800&q=80',
    craftBadge: 'Stone-Oven Classic',
  },
];

export const Signatures: React.FC = () => {
  const [featured, ...others] = SIGNATURES;

  return (
    <section aria-labelledby="signatures-heading" className="py-16 sm:py-24 bg-cream border-b border-sand/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato mb-2">
              <Sparkles className="w-3.5 h-3.5 text-orange" />
              <span>{HOME_CONTENT.signaturesTitle}</span>
            </div>
            <h2 id="signatures-heading" className="font-serif font-bold text-3xl sm:text-4xl text-charcoal">
              Signature Highlights
            </h2>
            <p className="font-sans text-sm sm:text-base text-charcoal/70 mt-2 max-w-xl">
              {HOME_CONTENT.signaturesSubtitle}
            </p>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-sans font-semibold text-charcoal hover:text-tomato transition-colors group flex-shrink-0"
          >
            <span>View all 120 items</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Reveal>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Featured Large Card (Item 1: Aloo Kulcha) */}
          <Reveal className="lg:col-span-5 h-full">
            <MotionCard className="bg-paper rounded-3xl border border-sand/80 shadow-warm hover:shadow-card-hover flex flex-col justify-between overflow-hidden group h-full transition-all">
              {/* Featured Card Image */}
              <div className="relative overflow-hidden aspect-[16/11]">
                <FoodImage
                  src={featured.image}
                  alt={featured.name}
                  diet={featured.diet}
                  aspectRatioClass="aspect-[16/11]"
                />
                <div className="absolute top-3 left-3 z-10 bg-paper/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-warm-sm border border-sand/60 flex items-center gap-1.5">
                  <DietMark diet={featured.diet} />
                </div>
                <div className="absolute top-3 right-3 z-10 bg-tomato text-paper text-xs font-sans font-bold px-3 py-1 rounded-full shadow-warm-sm flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  <span>{featured.craftBadge}</span>
                </div>
              </div>

              {/* Featured Card Content */}
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal group-hover:text-tomato transition-colors mb-3">
                    {featured.name}
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-charcoal/80 leading-relaxed mb-6">
                    {featured.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-sand/60 flex items-center justify-between">
                  <div>
                    <span className="font-serif font-bold text-2xl sm:text-3xl text-charcoal">
                      {featured.priceDisplay}
                    </span>
                    <span className="block text-xs font-sans text-charcoal/60">Served with Chole &amp; Chutney</span>
                  </div>
                  <Link
                    to={`/menu#${featured.categorySlug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal text-paper font-sans font-semibold text-xs hover:bg-tomato hover:-translate-y-0.5 transition-all shadow-sm"
                  >
                    <span>Order in Menu</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </MotionCard>
          </Reveal>

          {/* Remaining 5 Cards Grid */}
          <RevealGroup className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {others.map((item) => (
              <RevealItem key={item.name} className="h-full">
                <MotionCard className="bg-paper rounded-2xl border border-sand/70 shadow-warm-sm hover:shadow-card-hover flex flex-col justify-between group h-full overflow-hidden transition-all">
                  {/* Card Image */}
                  <div className="relative overflow-hidden aspect-[16/10]">
                    <FoodImage
                      src={item.image}
                      alt={item.name}
                      diet={item.diet}
                      aspectRatioClass="aspect-[16/10]"
                    />
                    <div className="absolute top-2.5 left-2.5 z-10 bg-paper/95 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-xs border border-sand/60 flex items-center gap-1.5">
                      <DietMark diet={item.diet} />
                    </div>
                    {item.craftBadge && (
                      <div className="absolute top-2.5 right-2.5 z-10 bg-charcoal/85 backdrop-blur-sm text-paper text-[10px] font-sans font-semibold px-2 py-0.5 rounded-full shadow-xs">
                        {item.craftBadge}
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-lg text-charcoal group-hover:text-tomato transition-colors mb-2">
                        {item.name}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-charcoal/70 leading-relaxed mb-4 line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-sand/40 flex items-center justify-between mt-auto">
                      <span className="font-serif font-bold text-base sm:text-lg text-charcoal">
                        {item.priceDisplay}
                      </span>
                      <Link
                        to={`/menu#${item.categorySlug}`}
                        className="text-xs font-sans font-semibold text-tomato hover:text-tomato/80 transition-colors flex items-center gap-1"
                      >
                        <span>View item</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </MotionCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
};
