import React from 'react';
import { HOME_CONTENT } from '../../data/content';
import { Reveal, RevealGroup, RevealItem, MotionCard } from '../../lib/motion';
import { Sparkles, Utensils, ShieldCheck, Heart } from 'lucide-react';

export const WhyChoose: React.FC = () => {
  const { title, subtitle, pillars } = HOME_CONTENT.whyChooseUs;

  const icons = [
    <Sparkles key="1" className="w-6 h-6 text-orange" />,
    <Utensils key="2" className="w-6 h-6 text-tomato" />,
    <ShieldCheck key="3" className="w-6 h-6 text-leaf" />,
    <Heart key="4" className="w-6 h-6 text-orange" />,
  ];

  return (
    <section aria-labelledby="why-choose-heading" className="py-16 sm:py-24 bg-paper border-b border-sand/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato mb-2">
            <span className="w-6 h-px bg-tomato" />
            <span>Our Foundation</span>
            <span className="w-6 h-px bg-tomato" />
          </div>
          <h2 id="why-choose-heading" className="font-serif font-bold text-3xl sm:text-4xl text-charcoal">
            {title}
          </h2>
          <p className="font-sans text-sm sm:text-base text-charcoal/70 mt-2">
            {subtitle}
          </p>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {pillars.map((pillar, idx) => (
            <RevealItem key={pillar.title} className="h-full">
              <MotionCard
                className="p-6 rounded-card bg-cream/70 border border-sand/70 shadow-warm-sm hover:shadow-card-hover hover:border-sand flex flex-col justify-between h-full transition-all"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-paper border border-sand/80 shadow-warm-sm flex items-center justify-center mb-5">
                    {icons[idx]}
                  </div>
                  <h3 className="font-serif font-bold text-xl text-charcoal mb-2">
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
