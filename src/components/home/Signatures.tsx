import React from 'react';
import { Link } from 'react-router-dom';
import { DietMark } from '../menu/DietMark';
import { ArrowRight } from 'lucide-react';
import { HOME_CONTENT } from '../../data/content';

export interface SignatureItem {
  name: string;
  categorySlug: string;
  priceDisplay: string;
  diet: 'veg' | 'non-veg';
  description: string;
}

const SIGNATURES: SignatureItem[] = [
  {
    name: 'Aloo Kulcha',
    categorySlug: 'ambarsari-kulcha-house',
    priceDisplay: '$14.99',
    diet: 'veg',
    description:
      'Crisp, flaky tandoor-baked Amritsari flatbread stuffed with spiced mashed potatoes, onions, and fresh cilantro, served with chole and chutney.',
  },
  {
    name: 'Paneer Kulcha',
    categorySlug: 'ambarsari-kulcha-house',
    priceDisplay: '$16.99',
    diet: 'veg',
    description:
      'Golden tandoori kulcha generously stuffed with spiced grated cottage cheese and herbs, served with hearty chole and tangy chutney.',
  },
  {
    name: 'Paneer Tikka Pizza',
    categorySlug: 'pizza-joint-wings-pasta-fish',
    priceDisplay: 'From $17.99',
    diet: 'veg',
    description:
      'Rich butter sauce base topped with marinated paneer tikka, melted mozzarella, red onions, and aromatic roasted garlic on a stone-baked crust.',
  },
  {
    name: 'Butter Chicken Pizza',
    categorySlug: 'pizza-joint-wings-pasta-fish',
    priceDisplay: 'From $17.99',
    diet: 'non-veg',
    description:
      'Velvety butter chicken sauce base topped with tender marinated chicken, melted mozzarella, crisp green peppers, and sweet onions.',
  },
  {
    name: 'Mutton Keema Kulcha',
    categorySlug: 'ambarsari-kulcha-house',
    priceDisplay: '$19.99',
    diet: 'non-veg',
    description:
      'Crisp, flaky tandoori kulcha stuffed with savory spiced minced mutton and fresh herbs, served with rich gravy and tangy chutney.',
  },
  {
    name: 'Pepperoni Pizza',
    categorySlug: 'pizza-joint-wings-pasta-fish',
    priceDisplay: 'From $13.99',
    diet: 'non-veg',
    description:
      'Zesty Italian marinara sauce generously layered with melted mozzarella cheese and crispy, savory sliced pepperoni.',
  },
];

export const Signatures: React.FC = () => {
  const [featured, ...others] = SIGNATURES;

  return (
    <section aria-labelledby="signatures-heading" className="py-16 sm:py-24 bg-cream border-b border-sand/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato mb-2">
              <span className="w-6 h-px bg-tomato" />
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
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Large Card (Item 1: Aloo Kulcha) */}
          <article className="lg:col-span-5 bg-paper rounded-card-lg p-8 border border-sand/80 shadow-warm flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange/10 rounded-bl-full pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <DietMark diet={featured.diet} />
                <span className="text-xs font-sans font-bold tracking-wider uppercase text-tomato bg-tomato/10 px-3 py-1 rounded-full">
                  Featured Craft
                </span>
              </div>
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal group-hover:text-tomato transition-colors mb-3">
                {featured.name}
              </h3>
              <p className="font-sans text-base text-charcoal/80 leading-relaxed mb-6">
                {featured.description}
              </p>
            </div>

            <div className="pt-6 border-t border-sand/60 flex items-center justify-between">
              <span className="font-serif font-bold text-2xl text-charcoal">
                {featured.priceDisplay}
              </span>
              <Link
                to={`/menu#${featured.categorySlug}`}
                className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-tomato hover:underline"
              >
                <span>Order in Menu</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* Remaining 5 Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {others.map((item) => (
              <article
                key={item.name}
                className="bg-paper rounded-card p-6 border border-sand/70 shadow-warm-sm flex flex-col justify-between hover:border-sand hover:shadow-warm transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <DietMark diet={item.diet} />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-charcoal group-hover:text-tomato transition-colors mb-2">
                    {item.name}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-charcoal/70 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-sand/40 flex items-center justify-between mt-auto">
                  <span className="font-serif font-bold text-base sm:text-lg text-charcoal">
                    {item.priceDisplay}
                  </span>
                  <Link
                    to={`/menu#${item.categorySlug}`}
                    className="text-xs font-sans font-medium text-charcoal/60 hover:text-tomato transition-colors flex items-center gap-1"
                  >
                    <span>View item</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
