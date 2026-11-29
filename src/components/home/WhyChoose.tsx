import React from 'react';
import { HOME_CONTENT } from '../../data/content';
import { Reveal, RevealGroup, RevealItem, MotionCard } from '../../lib/motion';
import { Utensils, Check, Leaf, Heart } from 'lucide-react';

export const WhyChoose: React.FC = () => {
  const { title, subtitle, pillars } = HOME_CONTENT.whyChooseUs;

  // The 4 icons matching the screenshot: Fork & Knife, Checkmark, Leaf, Heart
  const icons = [
    <Utensils key="1" className="w-6 h-6 text-orange group-hover:text-paper transition-colors duration-200" strokeWidth={2.2} />,
    <Check key="2" className="w-6 h-6 text-orange group-hover:text-paper transition-colors duration-200" strokeWidth={2.5} />,
    <Leaf key="3" className="w-6 h-6 text-orange group-hover:text-paper transition-colors duration-200" strokeWidth={2.2} />,
    <Heart key="4" className="w-6 h-6 text-orange group-hover:text-paper transition-colors duration-200" strokeWidth={2.2} />,
  ];

  return (
    <section aria-labelledby="why-choose-heading" className="py-16 sm:py-24 bg-paper border-b border-sand/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato mb-2">
            <span className="w-6 h-px bg-tomato" />
            <span>The Hillside Difference</span>
            <span className="w-6 h-px bg-tomato" />
          </div>
          <h2 id="why-choose-heading" className="font-serif font-bold text-3xl sm:text-4xl text-charcoal">
            {title}
          </h2>
          <div className="w-12 h-1 bg-orange rounded-full mx-auto my-3" />
          <p className="font-sans text-sm sm:text-base text-charcoal/70 mt-2">
            {subtitle}
          </p>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {pillars.map((pillar, idx) => (
            <RevealItem key={pillar.title} className="h-full">
              <MotionCard
                className="group p-6 sm:p-7 rounded-2xl bg-cream/70 border border-sand/70 shadow-warm-sm hover:shadow-[0_18px_36px_-6px_rgba(232,137,43,0.32),0_8px_16px_-4px_rgba(200,50,31,0.2)] hover:border-orange/50 hover:bg-cream hover:-translate-y-1.5 flex flex-col justify-between h-full transition-all duration-300"
              >
                <div>
                  {/* Circular Icon Badge matching screenshot with color glow hover */}
                  <div className="w-14 h-14 rounded-full bg-paper border border-orange/25 shadow-sm flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-orange group-hover:border-orange group-hover:shadow-[0_0_22px_rgba(232,137,43,0.55)] transition-all duration-300">
                    {icons[idx]}
                  </div>

                  <h3 className="font-serif font-bold text-xl text-charcoal group-hover:text-tomato transition-colors mb-2">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-sm text-charcoal/75 leading-relaxed text-pretty">
                    {pillar.description}
                  </p>
                </div>
              </MotionCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
};
